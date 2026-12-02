// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { hassStore } from './store'
import { createMockHass } from '../../dev/mock-hass'
import { BACKGROUND_URL, cachedBackground, getBackground, removeBackground, tinyBackground, uploadBackground } from './background'

const tiny = 'data:image/jpeg;base64,dGlueQ=='
afterEach(() => { vi.restoreAllMocks(); localStorage.clear() })

function setup() {
  const mock = createMockHass(localStorage)
  hassStore.setHass(mock.hass)
  return vi.spyOn(mock.hass, 'fetchWithAuth')
}

function mockImage() {
  const draw = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage: draw } as unknown as CanvasRenderingContext2D)
  vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(tiny)
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:background')
  const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
  const images: HTMLImageElement[] = []
  vi.spyOn(globalThis, 'Image').mockImplementation(function () {
    const image = document.createElement('img')
    Object.defineProperties(image, { naturalWidth: { value: 1280 }, naturalHeight: { value: 900 } })
    images.push(image)
    queueMicrotask(() => image.dispatchEvent(new Event('load')))
    return image
  })
  return { draw, revoke, images }
}

it('draws once at at most 48px, deduplicates reads and caches the tiny JPEG by version', async () => {
  const fetch = setup()
  const { draw, revoke } = mockImage()
  const [first, duplicate] = await Promise.all([getBackground(101), getBackground(101)])
  expect(first).toBe(tiny)
  expect(duplicate).toBe(first)
  expect(fetch).toHaveBeenCalledExactlyOnceWith(`${BACKGROUND_URL}?v=101`)
  expect(draw).toHaveBeenCalledTimes(1)
  expect(draw.mock.calls[0].slice(1)).toEqual([0, 0, 48, 34])
  expect(revoke).toHaveBeenCalledWith('blob:background')
  expect(cachedBackground(101)).toBe(tiny)
  await getBackground(102)
  expect(draw).toHaveBeenCalledTimes(2)
  expect(cachedBackground(101)).toBeUndefined()
  expect(cachedBackground(102)).toBe(tiny)
})

it('uses a persisted thumbnail instantly without fetching, loading an image or drawing', async () => {
  const fetch = setup()
  const create = vi.spyOn(URL, 'createObjectURL')
  localStorage.setItem('pinea-dashboard.background.201', tiny)
  expect(cachedBackground(201)).toBe(tiny)
  expect(await getBackground(201)).toBe(tiny)
  expect(await getBackground()).toBeUndefined()
  expect(fetch).not.toHaveBeenCalled()
  expect(create).not.toHaveBeenCalled()
})

it('still returns a thumbnail if localStorage is disabled and releases the source URL on decode failure', async () => {
  setup()
  const { revoke, images } = mockImage()
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Quota') })
  expect(await getBackground(301)).toBe(tiny)
  vi.mocked(globalThis.Image).mockImplementation(function () {
    const image = document.createElement('img')
    queueMicrotask(() => image.dispatchEvent(new Event('error')))
    return image
  })
  await expect(tinyBackground(new Blob(['bad']))).rejects.toThrow('Could not read')
  expect(images).toHaveLength(1)
  expect(revoke).toHaveBeenCalledTimes(2)
})

it('handles missing images, retries failed reads and authenticates upload/remove in the harness', async () => {
  const fetch = setup()
  fetch.mockResolvedValueOnce(new Response(null, { status: 401 }))
  await expect(getBackground(401)).rejects.toThrow('Could not load')
  fetch.mockResolvedValueOnce(new Response(null, { status: 404 }))
  expect(await getBackground(401)).toBeUndefined()
  const file = new File(['<svg xmlns="http://www.w3.org/2000/svg"/>'], 'photo.svg', { type: 'image/svg+xml' })
  expect(await uploadBackground(file)).toBeGreaterThan(0)
  expect(fetch).toHaveBeenCalledWith(BACKGROUND_URL, { method: 'POST', headers: { 'Content-Type': file.type }, body: file })
  localStorage.setItem('pinea-dashboard.background.401', tiny)
  await removeBackground()
  expect(fetch).toHaveBeenCalledWith(BACKGROUND_URL, { method: 'DELETE' })
  expect(cachedBackground(401)).toBeUndefined()
  expect(await getBackground(402)).toBeUndefined()
  hassStore.getHass().user.is_admin = false
  await expect(uploadBackground(file)).rejects.toThrow('Could not upload')
  await expect(removeBackground()).rejects.toThrow('Could not remove')
})

it('rejects invalid files without uploading', async () => {
  const fetch = setup()
  await expect(uploadBackground(new File(['x'], 'x.html', { type: 'text/html' }))).rejects.toThrow('PNG')
  await expect(uploadBackground(new File([], 'empty.png', { type: 'image/png' }))).rejects.toThrow('5 MB')
  const huge = new File(['x'], 'huge.png', { type: 'image/png' })
  Object.defineProperty(huge, 'size', { value: 5 * 1024 * 1024 + 1 })
  await expect(uploadBackground(huge)).rejects.toThrow('5 MB')
  expect(fetch).not.toHaveBeenCalled()
})
