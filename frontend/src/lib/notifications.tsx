import { useSyncExternalStore } from 'react'
import { GlassToast } from '@/components/ui/glass-toast'
import { CircleAlert } from 'lucide-react'
import { Portal } from '@/components/ui/portal'

let message = ''
let timer: ReturnType<typeof setTimeout> | undefined
const listeners = new Set<() => void>()

export function notify(next: string) {
  message = next
  listeners.forEach(listener => listener())
  clearTimeout(timer)
  timer = setTimeout(() => { message = ''; listeners.forEach(listener => listener()) }, 6000)
}

export function Notifications() {
  const text = useSyncExternalStore(listener => {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  }, () => message)
  return <Portal><div role="status" aria-live="polite" className={text ? 'toast' : 'sr-only'}>{text && <GlassToast icon={<CircleAlert className="size-5" />}>{text}</GlassToast>}</div></Portal>
}
