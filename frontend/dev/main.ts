import '@/entry'
import type { PineaDashboardPanel } from '@/entry'
import { createMockHass, DEV_LAYOUT_KEY } from './mock-hass'
import { renderCounts } from '@/widgets/EntityTile'

const panel = document.querySelector<PineaDashboardPanel>('pinea-dashboard-panel')!
const mock = createMockHass(localStorage, hass => { panel.hass = hass })
panel.hass = mock.hass

const onStorage = (event: StorageEvent) => { if (event.key === DEV_LAYOUT_KEY) mock.reloadLayout() }
window.addEventListener('storage', onStorage)
import.meta.hot?.dispose(() => window.removeEventListener('storage', onStorage))

Object.assign(window, { pineaDev: { mock, renderCounts } })

if (new URLSearchParams(location.search).get('ticks') === '1') {
  const ids = Object.keys(mock.hass.states).filter(id => id.startsWith('sensor.') && mock.hass.states[id].attributes.device_class === 'power')
  const timer = setInterval(() => {
    const id = ids[Math.floor(Math.random() * ids.length)]
    if (id) mock.update(id, (Math.random() * 600).toFixed(1))
  }, 1000)
  window.addEventListener('pagehide', () => clearInterval(timer), { once: true })
  import.meta.hot?.dispose(() => clearInterval(timer))
}
