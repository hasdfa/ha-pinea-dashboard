import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Pencil, TreePine } from 'lucide-react'
import { hassStore, useHassReady } from '@/ha/store'
import { loadRegistries } from '@/ha/registries'
import type { Registries } from '@/ha/types'
import { resolveLiteMode } from '@/ha/lite'
import { buildDefaultLayout } from '@/layout/default'
import { layoutPersistence } from '@/layout/persistence'
import type { Layout } from '@/layout/types'
import { layoutReducer, type LayoutAction } from '@/layout/reducer'
import { SectionGrid, ViewEditor } from '@/components/LayoutEditor'
import { Header } from '@/components/Header'
import { Settings } from '@/components/Settings'
import { MapView } from '@/components/MapView'
import { Panel } from '@/components/ui/panel'
import { Button } from '@/components/ui/button'
import { Icon } from '@/lib/icons'
import { notify, Notifications } from '@/lib/notifications'

function Message({ children }: { children: ReactNode }) {
  return <main className="loading-screen"><TreePine className="size-10 text-primary" /><Panel>{children}</Panel></main>
}

export function App({ host }: { host: HTMLElement }) {
  const ready = useHassReady()
  const [layout, setLayout] = useState<Layout>()
  const [registries, setRegistries] = useState<Registries>()
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [selected, setSelected] = useState('home')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const settingsSnapshot = useRef<Layout>(undefined)
  const committed = useRef<Layout | undefined>(undefined)
  const previewing = useRef(false)
  const deferredReload = useRef(false)
  const reload = useRef<(() => Promise<void>) | undefined>(undefined)

  useEffect(() => {
    if (!ready) return
    let active = true
    let unsubscribe: (() => void) | undefined
    let revision = 0
    const load = async () => {
      const current = ++revision
      try {
        const [saved, registry] = await Promise.all([layoutPersistence.load(), loadRegistries()])
        if (!active || current !== revision) return
        const next = saved ?? buildDefaultLayout(hassStore.getHass().states, registry)
        if (previewing.current) { deferredReload.current = true; return }
        committed.current = next
        setRegistries(registry)
        setLayout(next)
        setError('')
      } catch (reason) {
        if (active && current === revision) setError(reason instanceof Error ? reason.message : 'Could not load dashboard')
      }
    }
    reload.current = load
    void layoutPersistence.subscribe(() => { void load() }).then(stop => {
      if (active) unsubscribe = stop
      else stop()
    }).catch(() => { if (active) notify('Live layout updates are unavailable. Reload to see changes from other devices.') })
    void load()
    return () => { active = false; unsubscribe?.() }
  }, [ready, attempt])

  useEffect(() => {
    if (!layout) return
    host.setAttribute('data-palette', layout.palette)
    host.setAttribute('data-lite', String(resolveLiteMode(layout.lite)))
  }, [layout, host])

  if (!ready) return <Message><p>Connecting to Home Assistant…</p></Message>
  if (error && !layout) return <Message><p role="alert">{error}</p><Button onClick={() => setAttempt(n => n + 1)}>Try again</Button></Message>
  if (!layout) return <Message><p>Opening your home…</p></Message>
  const view = layout.views.find(v => v.id === selected) ?? layout.views[0]
  const admin = hassStore.getHass().user.is_admin
  const cancel = () => {
    setEditing(false)
    previewing.current = false
    if (committed.current) setLayout(committed.current)
    if (deferredReload.current) { deferredReload.current = false; void reload.current?.() }
  }
  const dispatch = (action: LayoutAction) => {
    previewing.current = true
    setLayout(current => current ? layoutReducer(current, action) : current)
  }
  const save = async () => {
    try {
      await layoutPersistence.save(layout)
      committed.current = layout
      previewing.current = false
      deferredReload.current = false
      setEditing(false)
      void reload.current?.()
      return true
    } catch { notify('Could not save your dashboard. Try again.'); return false }
  }
  const settings = <div className="header-actions" inert={saving}>{admin && !editing && <Button variant="secondary" size="icon" aria-label="Edit dashboard" onClick={() => { previewing.current = true; setEditing(true) }}><Pencil className="size-5" /></Button>}<Settings layout={layout} admin={admin} editing={editing} onBegin={() => { settingsSnapshot.current = layout; previewing.current = true }} onPreview={next => dispatch({ type: 'reset', layout: next })} onCancel={() => {
    if (editing && settingsSnapshot.current) setLayout(settingsSnapshot.current)
    else cancel()
  }} onReset={() => {
    if (registries) dispatch({ type: 'reset', layout: buildDefaultLayout(hassStore.getHass().states, registries) })
  }} onSave={editing ? async () => true : save} /></div>

  return <div className="app-shell">
    <aside className="desktop-navigation"><div className="brand"><TreePine /><span>Pinea</span></div><nav aria-label="Rooms">{layout.views.map(v => <button key={v.id} aria-label={v.title} aria-current={v.id === view?.id ? 'page' : undefined} onClick={() => setSelected(v.id)}><Icon name={v.icon} /><span>{v.title}</span></button>)}</nav></aside>
    <div className="main-column"><Header title={view?.title ?? 'Home'} settings={settings} summary={view?.id === 'home'} />{editing && <div className="edit-bar"><span>Editing dashboard</span><div><Button variant="secondary" disabled={saving} onClick={cancel}>Cancel</Button><Button disabled={saving} onClick={() => { setSaving(true); void save().finally(() => setSaving(false)) }}>{saving ? 'Saving…' : 'Save'}</Button></div></div>}<main inert={saving} id="view-content" aria-label={view?.title ?? 'Dashboard'}>{editing && view && <ViewEditor view={view} views={layout.views} registries={registries} dispatch={dispatch} select={setSelected} />}{error && <p role="alert">{error}</p>}{view?.kind === 'map' && registries && <MapView key={view.id} view={view} version={layout.floorplanVersion} editing={editing} admin={admin} registries={registries} dispatch={dispatch} />}{view?.sections.map((section, index) => registries && (editing || section.widgets.length > 0) && <SectionGrid key={section.id} section={section} view={view.id} editing={editing} registries={registries} dispatch={dispatch} index={index} length={view.sections.length} navigate={areaId => {
      const room = layout.views.find(v => v.areaId === areaId)
      if (room) setSelected(room.id)
    }} />)}{view?.kind !== 'map' && !view?.sections.some(s => s.widgets.length) && <Panel><p>No controls in this room yet.</p></Panel>}</main></div>
    <nav className="mobile-navigation" aria-label="Rooms">{layout.views.map(v => <button key={v.id} aria-controls="view-content" aria-current={v.id === view?.id ? 'page' : undefined} onClick={event => { setSelected(v.id); event.currentTarget.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }) }}><Icon name={v.icon} /><span>{v.title}</span></button>)}</nav>
    <Notifications />
  </div>
}
