import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { publish, readContent, storageReady, withinLoginLimit } from '@/lib/cms/store'
import { download, filesExist, upload } from '@/lib/cms/media-store'
import { guideReview } from '@/lib/cms/guide'
import { validate } from '@/lib/cms/validate'

const password = process.env.HELIA_ADMIN_PASSWORD
const cookie = 'helia-session'
const ttl = 8 * 3600
const digest = (s: string) => createHash('sha256').update(s).digest()
const sign = (s: string) => createHmac('sha256', password!).update(s).digest('hex')
const reply = (body: object, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control':'private, no-store' } })
const error = (message:string, status:number) => reply({message},status)

function authorized(req:NextRequest) {
  const [time, nonce, signature] = req.cookies.get(cookie)?.value.split('.') ?? []
  return Number(time) > Date.now() && !!nonce && !!signature && timingSafeEqual(digest(signature),digest(sign(time+'.'+nonce)))
}

async function handle(req:NextRequest) {
  const asset = req.nextUrl.searchParams.get('asset')
  if (req.method === 'GET' && asset && storageReady) {
    return download(asset, !!password && password.length >= 16 && authorized(req))
  }
  if (!password || password.length < 16 || !storageReady) return error('관리자 비밀번호 또는 저장소 설정이 필요합니다.',503)
  const host = req.headers.get('host')
  const local = !process.env.VERCEL && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host || '')
  if (req.method !== 'GET') {
    const origin = req.headers.get('origin')
    if (!origin || (origin !== 'https://' + host && !(local && origin === 'http://' + host)) ||
      (req.method !== 'PATCH' && req.headers.get('content-type') !== 'application/json')) return error('요청 출처를 확인해 주세요.',403)
  }
  const options = { httpOnly:true, sameSite:'strict' as const, secure:!local, path:'/api/admin' }
  if (req.method === 'DELETE') {
    const response = reply({})
    response.cookies.set(cookie, '', {...options, maxAge:0})
    return response
  }
  if (req.method !== 'POST' && !authorized(req)) return error('로그인이 필요합니다.',401)
  if (req.method === 'PATCH') return upload(req)
  if (req.method === 'GET') return reply(await readContent())
  const limit = req.method === 'POST' ? 2048 : 250000
  if (Number(req.headers.get('content-length')) > limit) return error('입력 용량을 초과했습니다.',413)
  const body = await req.text()
  if (Buffer.byteLength(body) > limit) return error('입력 용량을 초과했습니다.',413)
  let input
  try { input = JSON.parse(body) } catch { return error('잘못된 요청입니다.',400) }
  if (req.method === 'POST') {
    if (!await withinLoginLimit()) return error('로그인 시도가 많습니다. 1분 후 다시 시도해 주세요.',429)
    if (typeof input?.password !== 'string' || !timingSafeEqual(digest(password),digest(input.password)))
      return error('비밀번호를 확인해 주세요.',401)
    const session = (Date.now() + ttl * 1000) + '.' + randomBytes(24).toString('hex')
    const response = reply(await readContent())
    response.cookies.set(cookie, session+'.'+sign(session), {...options, maxAge:ttl})
    return response
  }
  const message = validate(input?.data)
  if (message || typeof input.version !== 'string') return error(message || '잘못된 버전입니다.',400)
  if (input.guideReviewed !== true) {
    const current = await readContent()
    if (current.version === input.version && guideReview(current.data.guide, input.data.guide).length) {
      return error('안내 기준과 공개 범위를 검토한 뒤 저장해 주세요.',400)
    }
  }
  if (!await filesExist(input.data)) return error('첨부 파일을 찾을 수 없습니다. 다시 선택해 주세요.',400)
  const result = await publish(input.version, input.data)
  return result ? reply(result) : error('다른 창에서 먼저 수정했습니다. 변경 내용을 복사한 후 새로고침해 주세요.',409)
}

async function handler(req: NextRequest) {
  try { return await handle(req) } catch { return error('저장소에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.',503) }
}
export { handler as GET, handler as POST, handler as PUT, handler as PATCH, handler as DELETE }
