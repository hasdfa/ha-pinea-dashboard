import { createRoot, type Root } from 'react-dom/client'
import { App } from './App'
import { hassStore } from './ha/store'
import type { Hass } from './ha/types'
import css from './styles.css?inline'

const styleId = 'pinea-dashboard-styles'
if (!document.getElementById(styleId)) {
  const style = document.createElement('style')
  style.id = styleId
  style.textContent = css
  document.head.append(style)
}

export class PineaDashboardPanel extends HTMLElement {
  private root?: Root
  narrow = false
  route?: { path: string; prefix: string }
  panel?: Record<string, unknown>

  set hass(value: Hass) { hassStore.setHass(value) }
  get hass(): Hass { return hassStore.getHass() }

  connectedCallback() {
    this.root ??= createRoot(this)
    this.root.render(<App />)
  }

  disconnectedCallback() {
    this.root?.unmount()
    this.root = undefined
  }
}

if (!customElements.get('pinea-dashboard-panel')) customElements.define('pinea-dashboard-panel', PineaDashboardPanel)
