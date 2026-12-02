import { useEffect, useState } from 'react'
import { callWS } from './client'

export interface HistoryPoint { s: string; lu: number; lc?: number }
export const HISTORY_CACHE_MS = 5 * 60 * 1000
const cache = new Map<string, { expires: number; promise: Promise<HistoryPoint[]> }>()

export function getHistory(entityId: string): Promise<HistoryPoint[]> {
  const current = cache.get(entityId)
  if (current && current.expires > Date.now()) return current.promise
  const promise = callWS<Record<string, HistoryPoint[]>>({
    type: 'history/history_during_period',
    start_time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    end_time: new Date().toISOString(),
    entity_ids: [entityId],
    minimal_response: true,
    no_attributes: true,
  }).then(result => result[entityId] ?? []).catch((error: unknown) => {
    cache.delete(entityId)
    throw error
  })
  cache.set(entityId, { expires: Date.now() + HISTORY_CACHE_MS, promise })
  return promise
}

export function useHistory(entityId: string) {
  const [result, setResult] = useState<{ entityId: string; points: HistoryPoint[]; error?: string }>()
  useEffect(() => {
    let active = true
    const refresh = () => {
      void getHistory(entityId).then(points => {
        if (active) setResult({ entityId, points })
      }).catch(() => {
        if (active) setResult({ entityId, points: [], error: 'History is unavailable' })
      })
    }
    refresh()
    const timer = setInterval(refresh, HISTORY_CACHE_MS)
    return () => { active = false; clearInterval(timer) }
  }, [entityId])
  return result?.entityId === entityId ? result : undefined
}
