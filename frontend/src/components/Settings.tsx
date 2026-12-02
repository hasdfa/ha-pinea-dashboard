import { useState } from 'react'
import { Settings2 } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from './ui/sheet'
import { Button } from './ui/button'
import type { Layout, PaletteName } from '@/layout/types'
import { palettes } from '@/lib/palettes'
import { resolveLiteMode } from '@/ha/lite'
import { removeBackground, uploadBackground } from '@/ha/background'
import { notify } from '@/lib/notifications'

export function Settings({ layout, admin, onPreview, onSave, onCancel, onReset, onBegin, editing, open, setOpen, showTrigger }: {
  layout: Layout
  admin: boolean
  editing: boolean
  onPreview: (layout: Layout) => void
  onSave: (layout: Layout) => Promise<boolean>
  onCancel: () => void
  onReset: () => void
  onBegin: () => void
  open: boolean
  setOpen: (open: boolean) => void
  showTrigger: boolean
}) {
  const [saving, setSaving] = useState(false)
  const [photo, setPhoto] = useState<File | 'remove'>()
  const close = () => { onCancel(); setPhoto(undefined); setOpen(false) }
  const save = async () => {
    setSaving(true)
    try {
      let next = layout
      if (photo) {
        if (photo === 'remove') { await removeBackground(); next = { ...layout, backgroundVersion: undefined } }
        else next = { ...layout, backgroundVersion: await uploadBackground(photo) }
        onPreview(next)
        setPhoto(undefined)
      }
      if (await onSave(next)) setOpen(false)
    } catch (reason) { notify(reason instanceof Error ? reason.message : 'Could not save your settings.') }
    finally { setSaving(false) }
  }
  return <Sheet open={open} onOpenChange={next => { if (!saving) { if (!next) close(); else { onBegin(); setOpen(true) } } }}>
    {showTrigger && <SheetTrigger render={<Button variant="secondary" size="icon" aria-label="Settings" />}><Settings2 className="size-5" /></SheetTrigger>}
    <SheetContent side="bottom" className="settings-sheet">
      <SheetHeader><SheetTitle>Make yourself at home</SheetTitle><SheetDescription>Choose your palette and keep things light.</SheetDescription></SheetHeader>
      <div className="settings-body">
        <fieldset disabled={saving}><legend>Palette</legend><div className="palette-options">{palettes.map(p => <button key={p.name} type="button" className="palette-choice" aria-pressed={layout.palette === p.name} onClick={() => onPreview({ ...layout, palette: p.name as PaletteName })}><span style={{ background: p.vars.primary, borderColor: p.vars.background }} />{p.label}</button>)}</div></fieldset>
        <fieldset disabled={saving}><legend>Lite mode</legend><div className="lite-options">{(['auto', 'on', 'off'] as const).map(mode => <Button key={mode} variant={layout.lite === mode ? 'default' : 'secondary'} aria-pressed={layout.lite === mode} onClick={() => onPreview({ ...layout, lite: mode })}>{mode === 'auto' ? 'Automatic' : mode === 'on' ? 'On' : 'Off'}</Button>)}</div><p className="settings-note">{resolveLiteMode(layout.lite) ? 'Lite mode is active. Soft shadows and count-up effects are disabled.' : 'Standard mode is active.'}</p></fieldset>
        {!admin && <p className="settings-note">Preview your preferences here. An administrator can save them for all devices.</p>}
        {admin && <fieldset disabled={saving}><legend>Background photo</legend><label className="input-label"><span>Upload photo</span><input key={open ? 'open' : 'closed'} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" aria-label="Background photo" onChange={event => { const file = event.target.files?.[0]; if (file) setPhoto(file) }} /></label><p className="settings-note">{photo === 'remove' ? 'Photo will be removed when you save.' : photo ? `${photo.name} · ready to save` : 'PNG, JPEG, WebP or SVG, up to 5 MB. Softened for a calm backdrop.'}</p>{(layout.backgroundVersion !== undefined || photo instanceof File) && <Button variant="secondary" disabled={saving} onClick={() => setPhoto('remove')}>Remove photo</Button>}</fieldset>}
        {admin && <Button variant="outline" disabled={saving} onClick={onReset}>Reset to default layout</Button>}
        <div className="settings-actions"><Button variant="secondary" disabled={saving} onClick={close}>Close</Button>{admin && <Button disabled={saving} onClick={() => { void save() }}>{saving ? 'Saving…' : editing ? 'Apply settings' : 'Save for all devices'}</Button>}</div>
      </div>
    </SheetContent>
  </Sheet>
}
