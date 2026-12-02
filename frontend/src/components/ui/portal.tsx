import { createContext, useContext, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export const PortalContext = createContext<HTMLElement | undefined>(undefined)
export const usePortalContainer = () => useContext(PortalContext)

export function Portal({ children }: { children: ReactNode }) {
  const container = usePortalContainer()
  return container ? createPortal(children, container) : children
}
