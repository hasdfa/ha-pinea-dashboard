import { createRoot, type Root } from 'react-dom/client'
import { App } from './App'
import { hassStore } from './ha/store'
import type { Hass } from './ha/types'
import css from './styles.css?inline'
import { PortalContext } from './components/ui/portal'

export function installStyles(shadow: ShadowRoot) {
  try {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync(css)
    shadow.adoptedStyleSheets = [sheet]
  } catch {
    const style = document.createElement('style')
    style.textContent = css
    shadow.append(style)
  }
}

export class PineaDashboardPanel extends HTMLElement {
  private root?: Root
  private mount = document.createElement('div')
  private portals = document.createElement('div')
  narrow = false
  route?: { path: string; prefix: string }
  panel?: Record<string, unknown>

  constructor() {
    super()
    const shadow = this.attachShadow({ mode: 'open' })
    installStyles(shadow)
    this.mount.id = 'pinea-root'
    this.portals.id = 'pinea-portals'
    shadow.append(this.mount, this.portals)
  }

  set hass(value: Hass) { hassStore.setHass(value) }
  get hass(): Hass { return hassStore.getHass() }

  connectedCallback() {
    this.root ??= createRoot(this.mount)
    this.root.render(<PortalContext value={this.portals}><App host={this} /></PortalContext>)
  }

  disconnectedCallback() {
    this.root?.unmount()
    this.root = undefined
  }
}

if (!customElements.get('pinea-dashboard-panel')) customElements.define('pinea-dashboard-panel', PineaDashboardPanel)
