import { hassStore } from './store'
import type { WSMessage } from './types'

export function callService(domain: string, service: string, data: Record<string, unknown> = {}, target?: Record<string, unknown>) {
  return hassStore.getHass().callService(domain, service, data, target)
}

export function callWS<T>(message: WSMessage): Promise<T> {
  return hassStore.getHass().callWS<T>(message)
}

export function subscribeMessage<T>(callback: (message: T) => void, message: WSMessage) {
  return hassStore.getHass().connection.subscribeMessage(callback, message)
}
