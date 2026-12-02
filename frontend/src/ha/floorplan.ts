import { hassStore } from './store'

export const FLOORPLAN_URL = '/api/pinea_dashboard/floorplan'
export const MAX_FLOORPLAN_BYTES = 5 * 1024 * 1024
export const floorplanTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'])
let cached: { version: number; promise: Promise<string | undefined> } | undefined
let objectUrl: string | undefined

export function getFloorplan(version = 0) {
  if (cached?.version === version) return cached.promise
  const entry = { version, promise: Promise.resolve<string | undefined>(undefined) }
  entry.promise = (async () => {
    const response = await hassStore.getHass().fetchWithAuth(`${FLOORPLAN_URL}?v=${version}`)
    if (response.status === 404) return undefined
    if (!response.ok) throw new Error('Could not load the floor plan. Try again.')
    const blob = await response.blob()
    if (cached !== entry) return undefined
    if (objectUrl) URL.revokeObjectURL(objectUrl)
    objectUrl = URL.createObjectURL(blob)
    return objectUrl
  })().catch((error: unknown) => { if (cached === entry) cached = undefined; throw error })
  cached = entry
  return entry.promise
}

export async function uploadFloorplan(file: File) {
  if (!floorplanTypes.has(file.type)) throw new Error('Choose a PNG, JPEG, WebP or SVG image.')
  if (!file.size || file.size > MAX_FLOORPLAN_BYTES) throw new Error('Choose an image up to 5 MB.')
  const response = await hassStore.getHass().fetchWithAuth(FLOORPLAN_URL, { method: 'POST', headers: { 'Content-Type': file.type }, body: file })
  if (!response.ok) throw new Error('Could not upload the floor plan. Check the image and try again.')
  const data: unknown = await response.json()
  if (!data || typeof data !== 'object' || !('version' in data) || typeof data.version !== 'number') throw new Error('Invalid upload response')
  return data.version
}
