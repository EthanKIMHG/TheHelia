// Run after pnpm build. Only the loopback Redis stand-in is used, never a deployed database.
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:https'
import { createServer as createSocket } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const dir = mkdtempSync(join(tmpdir(), 'helia-cache-'))
const host = '127.0.0.1'
const token = randomUUID()
const password = randomUUID()
let record = null
let reads = 0
let offline = false
let app, redis

async function listen(server) {
  server.listen(0, host)
  await once(server, 'listening')
  return server.address().port
}

try {
  const cert = join(dir, 'cert.pem')
  const key = join(dir, 'key.pem')
  const config = join(dir, 'openssl.cnf')
  writeFileSync(config, '[req]\ndistinguished_name=dn\nx509_extensions=ext\n[dn]\n[ext]\nsubjectAltName=IP:127.0.0.1\n')
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1',
    '-config', config, '-subj', '/CN=localhost', '-keyout', key, '-out', cert], { stdio:'pipe' })
  redis = createServer({ cert:readFileSync(cert), key:readFileSync(key) }, async (req, res) => {
    let body = ''
    for await (const chunk of req) body += chunk
    const [command, script, , , version, next] = JSON.parse(body)
    if (command === 'GET') reads++
    if (offline || req.headers.authorization !== 'Bearer ' + token) return res.writeHead(503).end()
    let result
    if (command === 'GET') result = record
    else if (command === 'EVAL' && script.includes('INCR')) result = 1
    else if (command === 'EVAL' && script.includes('SET')) {
      result = (record ? JSON.parse(record).version : '') === version ? 1 : 0
      if (result) record = next
    } else return res.writeHead(400).end()
    res.end(JSON.stringify({ result }))
  })
  const redisPort = await listen(redis)
  const socket = createSocket()
  const port = await listen(socket)
  socket.close()
  const origin = 'http://' + host + ':' + port
  app = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', host, '-p', String(port)], {
    env: {
      ...process.env, NODE_ENV:'production', NODE_EXTRA_CA_CERTS:cert, NO_PROXY:host,
      HELIA_ADMIN_PASSWORD:password, HELIA_REDIS_REST_TOKEN:token,
      HELIA_REDIS_REST_URL:'https://' + host + ':' + redisPort,
    }, stdio:'inherit',
  })
  for (let i=0; i<100; i++) {
    if (app.exitCode !== null) throw Error('Next.js failed to start')
    if (await fetch(origin + '/admin').catch(() => null)) break
    await delay(100)
  }

  let cookie = ''
  async function admin(method, body, status = 200) {
    const res = await fetch(origin + '/api/admin', {
      method, headers:{ origin, cookie, 'Content-Type':'application/json' }, body:JSON.stringify(body),
    })
    assert.equal(res.status, status, method + ' /api/admin')
    if (method === 'POST') cookie = res.headers.get('set-cookie').split(';')[0]
    return res.json()
  }
  async function visit(path, text) {
    const res = await fetch(origin + path)
    assert.equal(res.status, 200, path)
    const html = await res.text()
    assert.ok(html.includes(text), path + ' expected ' + text)
    assert.ok(!html.includes('unpublished-marker'))
  }

  offline = true
  await visit('/en', 'A peaceful start for you and your baby')
  assert.equal(reads, 1)
  offline = false
  const first = await admin('POST', { password })
  first.data.ko.hero = 'cache-first-ko'
  first.data.en.hero = 'cache-first-en'
  const legacy = structuredClone(first)
  for (const copy of [legacy.data.ko, legacy.data.en]) {
    const { id, ...notice } = copy.notices[0]
    copy.notice = notice
    delete copy.notices
  }
  Object.assign(legacy.data.ko.notice, { enabled:true, title:'legacy-title', body:'legacy-body' })
  record = JSON.stringify(legacy)
  const migrated = await admin('GET')
  assert.equal(migrated.data.ko.notices[0].title, 'legacy-title')
  const baseline = reads
  await visit('/ko', 'cache-first-ko')
  await visit('/en', 'cache-first-en')
  await visit('/ko/stories/faq', 'cache-first-ko')
  await visit('/ko', 'cache-first-ko')
  assert.equal(reads - baseline, 1, 'A single snapshot should serve all visitor routes')
  const next = structuredClone(migrated)
  const original = next.data.ko.notices[0]
  next.data.ko.notices.push(
    { ...original, id:'second', title:'second-title' },
    { ...original, id:'future', start:'2099-01-01', body:'unpublished-marker' },
    { ...original, id:'off', enabled:false, body:'unpublished-marker' },
  )
  next.data.en.notices = []
  const invalid = structuredClone(next)
  invalid.data.ko.notices[1].id = original.id
  await admin('PUT', invalid, 400)
  invalid.data.ko.notices[1] = { ...original, id:'other', title:'' }
  await admin('PUT', invalid, 400)
  next.data.ko.hero = 'cache-new-ko'
  next.data.en.hero = 'cache-new-en'
  await admin('PUT', next)
  await visit('/en', 'cache-new-en')
  await visit('/ko', 'cache-new-ko')
  await visit('/ko', 'legacy-title')
  await visit('/ko', 'second-title')
  assert.equal(reads - baseline, 2, 'Publish must invalidate both languages')
  await admin('PUT', first, 409)
  await visit('/ko', 'cache-new-ko')
  assert.equal(reads - baseline, 2, 'A conflict must not evict the cache')
  offline = true
  await visit('/en', 'cache-new-en')
  await admin('GET', undefined, 503)
  await admin('PUT', next, 503)
  assert.equal(reads - baseline, 3, 'Only admin should go directly to Redis')
  console.log('PASS: cold fallback, recovery, shared cache, publication, conflict, warm outage, admin isolation')
} finally {
  if (app && app.exitCode === null) {
    app.kill()
    await once(app, 'exit')
  }
  redis?.close()
  rmSync(dir, { recursive:true, force:true })
}
