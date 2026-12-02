import { expect, it, vi } from 'vitest'
import { getHistory, HISTORY_CACHE_MS } from './history'
import { callWS } from './client'

vi.mock('./client', () => ({ callWS: vi.fn() }))

it('deduplicates history requests for five minutes and retries failures', async () => {
  vi.useFakeTimers()
  try {
    const send = vi.mocked(callWS)
    send.mockResolvedValue({ 'sensor.power': [{ s: '12', lu: 1 }] })
    const first = getHistory('sensor.power')
    expect(getHistory('sensor.power')).toBe(first)
    expect(await first).toEqual([{ s: '12', lu: 1 }])
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ type: 'history/history_during_period', minimal_response: true, no_attributes: true, entity_ids: ['sensor.power'] }))
    vi.advanceTimersByTime(HISTORY_CACHE_MS)
    await getHistory('sensor.power')
    expect(send).toHaveBeenCalledTimes(2)
    send.mockRejectedValueOnce(new Error('Offline'))
    await expect(getHistory('sensor.failed')).rejects.toThrow('Offline')
    await getHistory('sensor.failed')
    expect(send).toHaveBeenCalledTimes(4)
  } finally { vi.useRealTimers() }
})
