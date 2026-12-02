// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { hassStore } from './store'
import { createMockHass } from '../../dev/mock-hass'
import { FLOORPLAN_URL, getFloorplan, uploadFloorplan } from './floorplan'

afterEach(() => vi.restoreAllMocks())

it('uses authenticated uploads, invalidates the version cache and deduplicates GETs', async () => {
  const mock = createMockHass({ getItem: () => null, setItem: () => {} })
  hassStore.setHass(mock.hass)
  const create = vi.spyOn(URL, 'createObjectURL').mockReturnValueOnce('blob:first').mockReturnValueOnce('blob:mock-upload').mockReturnValueOnce('blob:second')
  const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
  const fetch = vi.spyOn(mock.hass, 'fetchWithAuth')
  const [first, duplicate] = await Promise.all([getFloorplan(801), getFloorplan(801)])
  expect(first).toBe('blob:first')
  expect(duplicate).toBe(first)
  expect(fetch).toHaveBeenCalledTimes(1)
  const file = new File(['<svg xmlns="http://www.w3.org/2000/svg"/>'], 'floor.svg', { type: 'image/svg+xml' })
  const version = await uploadFloorplan(file)
  expect(fetch).toHaveBeenCalledWith(FLOORPLAN_URL, { method: 'POST', headers: { 'Content-Type': 'image/svg+xml' }, body: file })
  expect(await getFloorplan(version)).toBe('blob:second')
  expect(revoke).toHaveBeenCalledWith('blob:first')
  expect(create).toHaveBeenCalledTimes(3)
})

it('rejects unsupported, empty and oversized files, and denies non-admin uploads', async () => {
  const mock = createMockHass({ getItem: () => null, setItem: () => {} })
  hassStore.setHass(mock.hass)
  const fetch = vi.spyOn(mock.hass, 'fetchWithAuth')
  await expect(uploadFloorplan(new File(['x'], 'x.html', { type: 'text/html' }))).rejects.toThrow('PNG')
  await expect(uploadFloorplan(new File([], 'empty.png', { type: 'image/png' }))).rejects.toThrow('5 MB')
  const huge = new File(['x'], 'huge.png', { type: 'image/png' })
  Object.defineProperty(huge, 'size', { value: 5 * 1024 * 1024 + 1 })
  await expect(uploadFloorplan(huge)).rejects.toThrow('5 MB')
  expect(fetch).not.toHaveBeenCalled()
  mock.hass.user.is_admin = false
  await expect(uploadFloorplan(new File(['x'], 'floor.png', { type: 'image/png' }))).rejects.toThrow('Could not upload')
})

it('handles missing images and retries a failed authenticated GET', async () => {
  const mock = createMockHass({ getItem: () => null, setItem: () => {} })
  hassStore.setHass(mock.hass)
  const fetch = vi.spyOn(mock.hass, 'fetchWithAuth').mockResolvedValueOnce(new Response(null, { status: 404 })).mockResolvedValueOnce(new Response(null, { status: 401 })).mockResolvedValueOnce(new Response(null, { status: 404 }))
  expect(await getFloorplan(901)).toBeUndefined()
  await expect(getFloorplan(902)).rejects.toThrow('Could not load')
  expect(await getFloorplan(902)).toBeUndefined()
  expect(fetch).toHaveBeenCalledTimes(3)
})
