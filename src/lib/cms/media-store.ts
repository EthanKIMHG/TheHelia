import 'server-only'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { get, put, head, BlobNotFoundError } from '@vercel/blob'
import sharp from 'sharp'
import { fileId, fileTypes, imageId, imageTypes, maxUpload } from './attachments'
import { noticeActive, type Content } from './content'
import { readContent } from './store'

const directory = path.join(process.cwd(), '.helia', 'notice')
const token = process.env.HELIA_BLOB_READ_WRITE_TOKEN
const prefix = 'helia-notices/' + (process.env.VERCEL_ENV || 'local') + '/'
const options = { access: 'private' as const, token }
const unavailable = () => new Response(null, { status:404, headers:{'Cache-Control':'no-store'} })
const mime = { webp:'image/webp', pdf:'application/pdf', txt:'text/plain' }

export async function upload(request:Request) {
  const invalid = (message:string,status=400)=>Response.json({message},{status})
  if (process.env.VERCEL && !token) return invalid('공지 전용 비공개 Blob 저장소를 연결해 주세요.',503)
  const length = Number(request.headers.get('content-length'))
  if (!length || length > maxUpload) return invalid('파일 하나당 최대 4MB까지 올릴 수 있습니다.',413)
  const type = request.headers.get('content-type') || ''
  if (![...imageTypes,...fileTypes].includes(type)) return invalid('JPG, PNG, WebP, PDF, TXT 파일을 선택해 주세요.')
  let bytes:Buffer = Buffer.from(await request.arrayBuffer())
  if (bytes.length!==length) return invalid('파일 크기를 확인해 주세요.')
  let extension: keyof typeof mime
  if (imageTypes.includes(type)) {
    try {
      const source = sharp(bytes,{limitInputPixels:32_000_000})
      const meta = await source.metadata()
      if (type !== 'image/'+meta.format || (meta.pages ?? 1)>1) return invalid('정지 이미지를 선택해 주세요.')
      bytes = await source.rotate().resize({width:1800,height:2400,fit:'inside',withoutEnlargement:true}).webp({quality:88}).toBuffer()
      extension = 'webp'
    } catch { return invalid('이미지를 읽지 못했습니다. 3,200만 화소 이하의 사진을 선택해 주세요.') }
  } else if (type === 'application/pdf') {
    if (bytes.subarray(0,5).toString()!=='%PDF-' || !bytes.subarray(-1024).includes('%%EOF')) return invalid('올바른 PDF 파일을 선택해 주세요.')
    extension='pdf'
  } else {
    try { new TextDecoder('utf-8',{fatal:true}).decode(bytes) } catch { return invalid('UTF-8 텍스트 파일을 선택해 주세요.') }
    if (bytes.includes(0)) return invalid('텍스트 파일을 확인해 주세요.')
    extension='txt'
  }
  if(bytes.length>maxUpload) return invalid('변환 후 이미지가 4MB를 초과합니다. 작은 사진을 사용해 주세요.',413)
  const id = createHash('sha256').update(bytes).digest('hex')+'.'+extension
  if (token) {
    await put(prefix+id,bytes,{...options,contentType:mime[extension],addRandomSuffix:false,allowOverwrite:true})
  } else {
    await mkdir(directory,{recursive:true})
    await writeFile(path.join(directory,id),bytes,{mode:0o600,flag:'wx'}).catch(e=>{
      if (e.code!=='EEXIST') throw e
    })
  }
  return Response.json({id},{headers:{'Cache-Control':'no-store'}})
}

export async function filesExist(data:Content) {
  const checked = new Set<string>()
  for (const notice of [...data.ko.notices, ...data.en.notices]) {
    for (const id of [notice.image,notice.file]) {
      if (!id || checked.has(id)) continue
      checked.add(id)
      if (!imageId.test(id) && !fileId.test(id)) return false
      try {
        if (token) await head(prefix+id,{ token })
        else if (process.env.VERCEL) return false
        else await readFile(path.join(directory,id))
      } catch (e) {
        if (e instanceof BlobNotFoundError || (e as NodeJS.ErrnoException).code==='ENOENT') return false
        throw e
      }
    }
  }
  return true
}

export async function download(id:string, admin:boolean) {
  if (!imageId.test(id) && !fileId.test(id)) return unavailable()
  const {data}=await readContent()
  const n = [...data.ko.notices, ...data.en.notices].find(item =>
    (item.image===id || item.file===id) && (admin || noticeActive(item)))
  if (!n) return unavailable()
  const headers = {
    'Content-Type': mime[id.split('.')[1] as keyof typeof mime],
    'Cache-Control':'private, no-store',
    'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; sandbox",
    'Content-Disposition':id===n.image ? 'inline' : "attachment; filename*=UTF-8''"+encodeURIComponent(n.fileName).replace(/'/g,'%27'),
  }
  if (token) {
    const blob = await get(prefix+id,options)
    return blob?.stream ? new Response(blob.stream,{headers}) : unavailable()
  }
  if (process.env.VERCEL) return unavailable()
  const buffer = await readFile(path.join(directory,id))
  return new Response(new Uint8Array(buffer),{headers})
}
