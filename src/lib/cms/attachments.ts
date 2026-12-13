export const maxUpload = 4_000_000
export const imageTypes = ['image/jpeg','image/png','image/webp']
export const fileTypes = ['application/pdf','text/plain']
export const imageId = /^[a-f0-9]{64}\.webp$/
export const fileId = /^[a-f0-9]{64}\.(pdf|txt)$/
export const assetURL = (id: string) => id.startsWith('blob:') ? id : '/api/admin?asset=' + encodeURIComponent(id)
