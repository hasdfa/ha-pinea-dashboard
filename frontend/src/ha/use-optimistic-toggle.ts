import { useState } from 'react'
import { callService } from './client'
import { useEntity } from './store'
import { notify } from '@/lib/notifications'

export const toggleableDomains = new Set(['light', 'switch', 'input_boolean', 'automation', 'fan'])

export function useOptimisticToggle(entityId: string) {
  const entity = useEntity(entityId)
  const [pending, setPending] = useState<{ source: typeof entity; on: boolean }>()
  const optimistic = pending && pending.source === entity
  const on = optimistic ? pending.on : entity?.state === 'on'
  const domain = entityId.split('.')[0]
  const canToggle = toggleableDomains.has(domain) && !!entity && !['unavailable', 'unknown'].includes(entity.state)

  async function toggle() {
    if (!canToggle || optimistic) return
    setPending({ source: entity, on: !on })
    try {
      await callService(domain, on ? 'turn_off' : 'turn_on', {}, { entity_id: entityId })
    } catch {
      setPending(undefined)
      notify(`Could not update ${entity.attributes.friendly_name ?? entityId}. Try again.`)
    }
  }

  return { entity, on, pending: !!optimistic, canToggle, toggle }
}
