import 'server-only'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile, unlink } from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'
import { connection } from 'next/server'
import { defaults, publicContent, type Content, type Snapshot } from './content'
import { validate } from './validate'
import type { Locale } from '@/components/header/types'

const endpoint = process.env.HELIA_REDIS_REST_URL
const token = process.env.HELIA_REDIS_REST_TOKEN
const key = 'helia:' + (process.env.VERCEL_ENV || 'local') + ':content:v1'
const directory = path.join(process.cwd(), '.helia')
const file = path.join(directory, 'site.json')
const empty = { version: '', data: defaults }
export const remote = !!endpoint && !!token
export const storageReady = remote || (!process.env.VERCEL && !endpoint && !token)

async function redis(...command: (string | number)[]) {
  if (!endpoint?.startsWith('https://') || !token) throw new Error('Storage unavailable')
  const response = await fetch(endpoint, {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(command), cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(4500),
  })
  if (!response.ok) throw new Error('Storage unavailable')
  const reply = await response.json()
  if (reply.error || !Object.hasOwn(reply,'result')) throw new Error('Storage command failed')
  return reply.result
}

export async function readContent(): Promise<Snapshot> {
  if (!storageReady) throw new Error('Storage not configured')
  const raw = remote ? await redis('GET', key) : await readFile(file, 'utf8').catch(error => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (raw === null) return empty
  const result: Snapshot = JSON.parse(raw)
  // Upgrade records saved before scheduling and notice attachments were introduced.
  if (result.data?.contact && !Object.hasOwn(result.data.contact,'lunch')) {
    result.data.contact.lunch = ''
    const hours = /^(?:점심시간|Lunch) (\d\d:\d\d - \d\d:\d\d) /
    const lunch = result.data.ko.weekdayNote.match(hours)?.[1]
    if (lunch && lunch===result.data.en.weekdayNote.match(hours)?.[1]) {
      result.data.contact.lunch = lunch
      for (const lang of ['ko','en'] as const) result.data[lang].weekdayNote=result.data[lang].weekdayNote.replace(hours,'')
    }
  }
  for (const lang of ['ko','en'] as const) {
    const copy = result.data[lang]
    if (copy?.notice) copy.notice = {...defaults[lang].notice, ...copy.notice}
  }
  if (typeof result.version !== 'string' || validate(result.data)) throw new Error('Invalid site content')
  return result
}

export const siteContent = cache(async (locale: Locale) => {
  if (!storageReady) return publicContent(defaults, locale)
  await connection()
  const { data } = await readContent()
  return publicContent(data, locale)
})

// Compare and write in one operation so a stale editor cannot overwrite a newer publication.
export async function publish(version: string, data: Content) {
  const next = { version: new Date().toISOString(), data }
  const raw = JSON.stringify(next)
  if (remote) {
    const result = await redis('EVAL', `
      local old = redis.call("GET",KEYS[1])
      local version = old and cjson.decode(old).version or ""
      if version ~= ARGV[1] then return 0 end
      redis.call("SET",KEYS[1],ARGV[2])
      return 1`, 1, key, version, raw)
    return result === 1 ? next : null
  }
  if (!storageReady) throw new Error('Storage not configured')
  await mkdir(directory, { recursive: true })
  const lock = file + '.lock'
  const temp = file + '.' + randomUUID()
  await writeFile(lock, '', { flag:'wx' })
  try {
    if ((await readContent()).version !== version) return null
    await writeFile(temp, raw, { mode: 0o600 })
    await rename(temp, file)
    return next
  } finally {
    await unlink(lock)
  }
}

let attempts = 0
let reset = 0
export async function withinLoginLimit() {
  if (remote) {
    const count = await redis('EVAL', `
      local n = redis.call("INCR",KEYS[1])
      if n == 1 then redis.call("EXPIRE",KEYS[1],60) end
      return n`, 1, key + ':login')
    return count <= 12
  }
  if (Date.now() >= reset) { reset = Date.now() + 60000; attempts = 0 }
  return ++attempts <= 12
}
