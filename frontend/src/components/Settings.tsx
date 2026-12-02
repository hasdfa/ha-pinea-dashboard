import { useState } from 'react'
import { Settings2 } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from './ui/sheet'
import { Button } from './ui/button'
import type { Layout, PaletteName } from '@/layout/types'
import { palettes } from '@/lib/palettes'
import { resolveLiteMode } from '@/ha/lite'

export function Settings({ layout, admin, onPreview, onSave, onCancel, onReset, onBegin, editing }: {
  layout: Layout
  admin: boolean
  editing: boolean
  onPreview: (layout: Layout) => void
  onSave: () => Promise<boolean>
  onCancel: () => void
  onReset: () => void
  onBegin: () => void
}) {
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  return <Sheet open={open} onOpenChange={next => { if (!saving) { if (!next) onCancel(); else onBegin(); setOpen(next) } }}>
    <SheetTrigger render={<Button variant="secondary" size="icon" aria-label="Settings" />}><Settings2 className="size-5" /></SheetTrigger>
    <SheetContent side="bottom" className="settings-sheet">
      <SheetHeader><SheetTitle>Make yourself at home</SheetTitle><SheetDescription>Choose your palette and keep things light.</SheetDescription></SheetHeader>
      <div className="settings-body">
        <fieldset disabled={saving}><legend>Palette</legend><div className="palette-options">{palettes.map(p => <button key={p.name} type="button" className="palette-choice" aria-pressed={layout.palette === p.name} onClick={() => onPreview({ ...layout, palette: p.name as PaletteName })}><span style={{ background: p.vars.primary, borderColor: p.vars.background }} />{p.label}</button>)}</div></fieldset>
        <fieldset disabled={saving}><legend>Lite mode</legend><div className="lite-options">{(['auto', 'on', 'off'] as const).map(mode => <Button key={mode} variant={layout.lite === mode ? 'default' : 'secondary'} aria-pressed={layout.lite === mode} onClick={() => onPreview({ ...layout, lite: mode })}>{mode === 'auto' ? 'Automatic' : mode === 'on' ? 'On' : 'Off'}</Button>)}</div><p className="settings-note">{resolveLiteMode(layout.lite) ? 'Lite mode is active. Soft shadows and count-up effects are disabled.' : 'Standard mode is active.'}</p></fieldset>
        {!admin && <p className="settings-note">Preview your preferences here. An administrator can save them for all devices.</p>}
        {admin && <Button variant="outline" disabled={saving} onClick={onReset}>Reset to default layout</Button>}
        <div className="settings-actions"><Button variant="secondary" disabled={saving} onClick={() => { onCancel(); setOpen(false) }}>Close</Button>{admin && <Button disabled={saving} onClick={() => { setSaving(true); void onSave().then(ok => { if (ok) setOpen(false) }).finally(() => setSaving(false)) }}>{saving ? 'Saving…' : editing ? 'Apply settings' : 'Save for all devices'}</Button>}</div>
      </div>
    </SheetContent>
  </Sheet>
}
