import { hassStore } from './store'
import { floorplanTypes, MAX_FLOORPLAN_BYTES } from './floorplan'

export const BACKGROUND_URL = '/api/pinea_dashboard/background'
const CACHE_PREFIX = 'pinea-dashboard.background.'
let cached: { version: number; promise: Promise<string | undefined> } | undefined

export function cachedBackground(version?: number): string | undefined {
  if (version === undefined) return undefined
  try {
    const value = localStorage.getItem(`${CACHE_PREFIX}${version}`)
    return value?.startsWith('data:image/jpeg;base64,') ? value : undefined
  } catch { return undefined }
}

export function tinyBackground(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob)
    const image = new Image()
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        const scale = Math.min(1, 48 / image.naturalWidth, 48 / image.naturalHeight)
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
        const context = canvas.getContext('2d')
        if (!context) throw new Error('Image processing is unavailable.')
        context.drawImage(image, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      } catch (reason) { reject(reason) }
      finally { URL.revokeObjectURL(url) }
    }
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read the background image.')) }
    image.src = url
  })
}

export function getBackground(version?: number): Promise<string | undefined> {
  if (version === undefined) return Promise.resolve(undefined)
  const saved = cachedBackground(version)
  if (saved) return Promise.resolve(saved)
  if (cached?.version === version) return cached.promise
  const entry = { version, promise: Promise.resolve<string | undefined>(undefined) }
  entry.promise = (async () => {
    const response = await hassStore.getHass().fetchWithAuth(`${BACKGROUND_URL}?v=${version}`)
    if (response.status === 404) return undefined
    if (!response.ok) throw new Error('Could not load the background photo.')
    const tiny = await tinyBackground(await response.blob())
    if (cached !== entry) return undefined
    try {
      for (const key of Object.keys(localStorage)) if (key.startsWith(CACHE_PREFIX)) localStorage.removeItem(key)
      localStorage.setItem(`${CACHE_PREFIX}${version}`, tiny)
    } catch { /* The in-memory image still works when storage is full or disabled. */ }
    return tiny
  })().catch((reason: unknown) => { if (cached === entry) cached = undefined; throw reason })
  cached = entry
  return entry.promise
}

export async function uploadBackground(file: File): Promise<number> {
  if (!floorplanTypes.has(file.type)) throw new Error('Choose a PNG, JPEG, WebP or SVG image.')
  if (!file.size || file.size > MAX_FLOORPLAN_BYTES) throw new Error('Choose an image up to 5 MB.')
  const response = await hassStore.getHass().fetchWithAuth(BACKGROUND_URL, { method: 'POST', headers: { 'Content-Type': file.type }, body: file })
  if (!response.ok) throw new Error('Could not upload the background photo. Try again.')
  const data: unknown = await response.json()
  if (!data || typeof data !== 'object' || !('version' in data) || typeof data.version !== 'number' || !Number.isFinite(data.version) || data.version < 0) throw new Error('Invalid upload response')
  return data.version
}

export async function removeBackground() {
  const response = await hassStore.getHass().fetchWithAuth(BACKGROUND_URL, { method: 'DELETE' })
  if (!response.ok) throw new Error('Could not remove the background photo. Try again.')
  cached = undefined
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith(CACHE_PREFIX)) localStorage.removeItem(key)
  } catch { /* Storage can be disabled. */ }
}
