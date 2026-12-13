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
  delete legacy.data.facilities
  for (const copy of [legacy.data.ko, legacy.data.en]) {
    delete copy.faqTitles
    copy.faq = copy.faq.filter(item => Number(item.id) < 11)
    const { id, ...notice } = copy.notices[0]
    copy.notice = notice
    delete copy.notices
  }
  Object.assign(legacy.data.ko.faq.find(item => item.id === '1'), {
    question:'보호자 출입 가능 시간은?',
    answer:'∙ 보호자 지문 등록 이후 24시간 자유롭게 입출입이 가능합니다.',
  })
  legacy.data.en.faq.find(item => item.id === '1').answer = 'Custom access policy'
  legacy.data.ko.arrival = '5층 안내 데스크에서 먼저 접수해 주세요. 담당자가 6층 상담실로 안내해 드립니다.'
  legacy.data.en.arrival = 'Custom directions'
  legacy.data.ko.features[2] = '보호자 식사 (주말 3끼, 총 12회)\n의전 서비스 (입실·퇴실 선택)\n기타 혜택'
  Object.assign(legacy.data.ko.notice, { enabled:true, title:'legacy-title', body:'legacy-body' })
  record = JSON.stringify(legacy)
  const migrated = await admin('GET')
  assert.equal(migrated.data.ko.notices[0].title, 'legacy-title')
  assert.deepEqual(migrated.data.facilities, first.data.facilities)
  assert.deepEqual(migrated.data.ko.faqTitles, first.data.ko.faqTitles)
  assert.deepEqual(migrated.data.en.faqTitles, first.data.en.faqTitles)
  assert.match(migrated.data.ko.faq.find(item => item.id === '1').answer, /출차할 때마다/)
  assert.equal(migrated.data.en.faq.find(item => item.id === '1').answer, 'Custom access policy')
  assert.equal(migrated.data.ko.faq.length, 21)
  assert.equal(migrated.data.ko.arrival, first.data.ko.arrival)
  assert.equal(migrated.data.en.arrival, 'Custom directions')
  assert.equal(migrated.data.ko.features[2], '보호자 식사 12회 (입실 당일 점심 1회 + a)\n의전 서비스 1회 (조리원 -> 집)\n기타 혜택')
  const baseline = reads
  await visit('/ko', 'cache-first-ko')
  await visit('/en', 'cache-first-en')
  await visit('/ko/stories/faq', 'cache-first-ko')
  await visit('/ko/room-suites/prestige', '보호자 식사 12회')
  await visit('/en/room-suites/vvip', '2 partner meals')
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
  const invalidRoom = structuredClone(next)
  invalidRoom.data.facilities.en.vvip[1].items = '  '
  await admin('PUT', invalidRoom, 400)
  const invalidTitles = structuredClone(next)
  invalidTitles.data.ko.faqTitles.care = '  '
  await admin('PUT', invalidTitles, 400)
  invalidTitles.data.ko.faqTitles.care = 'a'.repeat(81)
  await admin('PUT', invalidTitles, 400)
  next.data.ko.faqTitles.care = '입실과 면회 안내'
  next.data.en.faqTitles.baby = 'Feeding and nursery care'
  next.data.facilities.ko.vip[0] = { title:'VIP 전용', items:'첫째 줄\n둘째 줄' }
  next.data.facilities.en.prestige[3].title = 'Prestige extras'
  next.data.ko.faq = next.data.ko.faq.filter(item => item.id !== '11')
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
  await visit('/ko/room-suites/vip', '<li>첫째 줄</li><li>둘째 줄</li>')
  await visit('/en/room-suites/prestige', 'Prestige extras')
  await visit('/ko/stories/faq', '입실과 면회 안내')
  await visit('/en/stories/faq', 'Feeding and nursery care')
  assert.equal(reads - baseline, 2, 'Publish must invalidate both languages')
  await admin('PUT', first, 409)
  await visit('/ko', 'cache-new-ko')
  assert.equal(reads - baseline, 2, 'A conflict must not evict the cache')
  offline = true
  await visit('/en', 'cache-new-en')
  await admin('GET', undefined, 503)
  await admin('PUT', next, 503)
  assert.equal(reads - baseline, 3, 'Only admin should go directly to Redis')
  offline = false
  const saved = await admin('GET')
  assert.deepEqual(saved.data.facilities, next.data.facilities)
  assert.deepEqual(saved.data.ko.faq, next.data.ko.faq)
  assert.deepEqual(saved.data.ko.faqTitles, next.data.ko.faqTitles)
  assert.deepEqual(saved.data.en.faqTitles, next.data.en.faqTitles)
  console.log('PASS: cold fallback, recovery, shared cache, publication, conflict, warm outage, admin isolation')
} finally {
  if (app && app.exitCode === null) {
    app.kill()
    await once(app, 'exit')
  }
  redis?.close()
  rmSync(dir, { recursive:true, force:true })
}
