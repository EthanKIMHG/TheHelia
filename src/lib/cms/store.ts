import 'server-only'
import { createHash, randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile, unlink } from 'node:fs/promises'
import path from 'node:path'
import { cache } from 'react'
import { revalidateTag, unstable_cache } from 'next/cache'
import { connection } from 'next/server'
import { defaults, newNotice, publicContent, roomTypes, type Copy, type Content, type Notice, type Snapshot } from './content'
import { vvipMeals, vvipSize, type SuiteId } from './facilities'
import { upgradeRoomContent } from './upgrade-room-content'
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

async function redis(command: (string | number)[], timeout = 4500) {
  if (!endpoint?.startsWith('https://') || !token) throw new Error('Storage unavailable')
  const response = await fetch(endpoint, {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify(command), cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(timeout),
  })
  if (!response.ok) throw new Error('Storage unavailable')
  const reply = await response.json()
  if (reply.error || !Object.hasOwn(reply,'result')) throw new Error('Storage command failed')
  return reply.result
}

export async function readContent(timeout?: number): Promise<Snapshot> {
  if (!storageReady) throw new Error('Storage not configured')
  const raw = remote ? await redis(['GET', key], timeout) : await readFile(file, 'utf8').catch(error => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (raw === null) return empty
  const result: Snapshot & { revision?: number } = JSON.parse(raw)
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
    const copy: Copy & { notice?: Partial<Notice> } = result.data[lang]
    if (copy && !Object.hasOwn(copy, 'faqTitles')) copy.faqTitles = defaults[lang].faqTitles
    if (copy?.notice && !Object.hasOwn(copy, 'notices')) {
      copy.notices = [{ ...newNotice('original'), ...copy.notice }]
      delete copy.notice
    }
  }
  if (!Object.hasOwn(result.data, 'guide')) result.data.guide = defaults.guide
  const legacy = !Object.hasOwn(result.data, 'facilities')
  if (legacy) result.data.facilities = defaults.facilities
  if (typeof result.version !== 'string' || validate(result.data)) throw new Error('Invalid site content')
  if (legacy) upgradeRoomContent(result.data)
  // Update only the former default meal line in previously saved VVIP plans.
  const previousMeal = { ko: '보호자 식사 (토요일 점심 1회 특식)', en: 'Partner Meal (Sat. Special Lunch)' }
  const vvip = roomTypes.indexOf('VVIP')
  for (const lang of ['ko', 'en'] as const) {
    const { features } = result.data[lang]
    features[vvip] = features[vvip].split('\n')
      .map(line => line.trim() === previousMeal[lang] ? vvipMeals[lang] : line)
      .join('\n')
  }
  // Only upgrade older snapshots. A later admin edit may intentionally restore these hours.
  if (!result.revision) {
    const { contact, facilities } = result.data
    const oldDefaults = contact.phoneWeekday === '09:00 - 18:00' && contact.phoneWeekend === '10:00 - 16:00'
    for (const field of ['phoneWeekday', 'phoneWeekend'] as const) {
      if (oldDefaults || contact[field] === '10:00 - 19:00') contact[field] = defaults.contact[field]
    }
    for (const lang of ['ko', 'en'] as const) {
      const oldSize = lang === 'ko' ? '10.5평형 원룸 구조 (34㎡)' : '10.5 Pyeong Studio (34㎡)'
      for (const group of facilities[lang].vvip) {
        group.items = group.items.split('\n').map(line => line.trim() === oldSize ? vvipSize[lang] : line).join('\n')
      }
    }
  }
  return result
}

// Scope the server cache to the backing database and environment, never to a credential.
const contentTag = key + ':' + createHash('sha256').update(endpoint ?? '').digest('hex').slice(0, 16)
const visitorSnapshot = unstable_cache(
  async () => (await readContent(1800)).data,
  [contentTag, 'guide-v1-rooms-phone-v2'],
  { tags: [contentTag], revalidate: 300 },
)

const visitorData = cache(async () => {
  if (!storageReady) return defaults
  await connection()
  try {
    return remote ? await visitorSnapshot() : (await readContent()).data
  } catch {
    // Keep errors outside unstable_cache so defaults never replace the last good entry.
    console.warn('[cms] No visitor snapshot available. Serving built-in content.')
    return defaults
  }
})

// Both the layout and room page share one read. Only send the selected room's details.
export async function roomFacilities(locale: Locale, suite: SuiteId) {
  return (await visitorData()).facilities[locale][suite]
}

export async function guideContent() {
  return (await visitorData()).guide
}

export const siteContent = cache(async (locale: Locale) => publicContent(await visitorData(), locale))

// Compare and write in one operation so a stale editor cannot overwrite a newer publication.
export async function publish(version: string, data: Content) {
  const next = { version: new Date().toISOString(), data }
  const raw = JSON.stringify({ ...next, revision: 2 })
  if (remote) {
    const result = await redis(['EVAL', `
      local old = redis.call("GET",KEYS[1])
      local version = old and cjson.decode(old).version or ""
      if version ~= ARGV[1] then return 0 end
      redis.call("SET",KEYS[1],ARGV[2])
      return 1`, 1, key, version, raw])
    if (result !== 1) return null
    revalidateTag(contentTag)
    return next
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
    const count = await redis(['EVAL', `
      local n = redis.call("INCR",KEYS[1])
      if n == 1 then redis.call("EXPIRE",KEYS[1],60) end
      return n`, 1, key + ':login'])
    return count <= 12
  }
  if (Date.now() >= reset) { reset = Date.now() + 60000; attempts = 0 }
  return ++attempts <= 12
}
