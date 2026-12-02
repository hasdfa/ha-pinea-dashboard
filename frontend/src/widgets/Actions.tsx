import { Pill } from './Pill'
import { memo, useEffect, useRef, useState, type FormEvent } from 'react'
import { CalendarDays, Check, LoaderCircle, Pencil, Play } from 'lucide-react'
import { useEntities, useEntity } from '@/ha/store'
import { callService } from '@/ha/client'
import { useOptimisticToggle } from '@/ha/use-optimistic-toggle'
import type { Widget } from '@/layout/types'
import { notify } from '@/lib/notifications'
import { accentStyles } from '@/lib/accents'
import { Button } from '@/components/ui/button'
import { UserChip } from '@/components/ui/user-chip'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { countRender, MissingEntity, entityName, humanize, Tile, unavailable } from './shared'

export const Action = memo(function Action({ widget }: { widget: Widget }) {
  const entity = useEntity(widget.entity ?? '')
  const [status, setStatus] = useState<'idle' | 'running' | 'done'>('idle')
  const active = useRef(true)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const running = useRef(false)
  useEffect(() => { active.current = true; return () => { active.current = false; clearTimeout(timer.current) } }, [])
  countRender(widget.id)
  const name = entityName(entity, widget)
  const run = async () => {
    if (running.current || unavailable(entity)) return
    running.current = true
    setStatus('running')
    try {
      await callService(widget.entity!.split('.')[0], 'turn_on', {}, { entity_id: widget.entity })
      if (active.current) {
        setStatus('done')
        timer.current = setTimeout(() => { setStatus('idle'); running.current = false }, 1500)
      }
    } catch { if (active.current) setStatus('idle'); running.current = false; notify(`Could not run ${name}. Try again.`) }
  }
  const Component = status === 'running' ? LoaderCircle : status === 'done' ? Check : Play
  if (!entity) return <MissingEntity widget={widget} />
  if (widget.size === 's') return <Pill widget={widget} className="action-tile" icon={<Component className="size-5" />} name={name} state={status === 'idle' ? 'Tap to run' : status === 'running' ? 'Running…' : 'Done'} missing={unavailable(entity)} pending={status === 'running'} disabled={unavailable(entity) || status !== 'idle'} onClick={() => { void run() }} />
  return <Tile widget={widget} detail className={`action-tile ${unavailable(entity) ? 'is-unavailable' : ''}`}><button className="action-pill" disabled={unavailable(entity) || status !== 'idle'} aria-busy={status === 'running'} onClick={() => { void run() }}><span className="action-icon"><Component className={`size-5 ${status === 'running' ? 'spinner' : ''}`} /></span><span className="min-w-0"><span className="block truncate" title={name}>{name}</span><small className="block text-muted-foreground" role={status === 'idle' ? undefined : 'status'}>{unavailable(entity) ? 'Unavailable' : status === 'idle' ? 'Tap to run' : status === 'running' ? 'Running…' : 'Done'}</small></span></button>{widget.size === 'l' && <p className="text-xs text-muted-foreground mt-3">{humanize(widget.type)} · {widget.entity}</p>}</Tile>
})

export const PersonChip = memo(function PersonChip({ id }: { id: string }) {
  const entity = useEntity(id)
  return <UserChip name={entity?.attributes.friendly_name ?? id} src={typeof entity?.attributes.entity_picture === 'string' ? entity.attributes.entity_picture : undefined} role={unavailable(entity) ? 'Unavailable' : entity?.state === 'home' ? 'Home' : entity?.state === 'not_home' ? 'Away' : humanize(entity!.state)} className={entity?.state === 'home' ? 'is-home' : ''} />
})

export const Presence = memo(function Presence({ widget }: { widget: Widget }) {
  countRender(widget.id)
  const ids = [...new Set([...(widget.entity ? [widget.entity] : []), ...(widget.entities ?? [])])]
  return <Tile widget={widget} className="presence-tile">{widget.size !== 's' && <h3 className="text-sm text-muted-foreground mb-4">{widget.title ?? 'At home'}</h3>}<div className="presence-list">{ids.map(id => <PersonChip key={id} id={id} />)}</div>{!ids.length && <p className="text-muted-foreground">Unavailable</p>}{widget.size === 'l' && <p className="text-xs text-muted-foreground mt-4">Home and away status, updated live.</p>}</Tile>
})

function dateLabel(state?: string, time = false) {
  if (!state || ['unknown', 'unavailable'].includes(state)) return 'Unavailable'
  const date = new Date(state.replace(' ', 'T'))
  if (!Number.isFinite(date.getTime())) return 'Unavailable'
  const label = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return time ? `${label} ${state.slice(11, 16)}` : label
}

function HolidayDates({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const entities = useEntities(ids)
  const [saving, setSaving] = useState(false)
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSaving(true)
    try {
      await Promise.all(ids.map((id, i) => {
        const value = String(form.get(id))
        const data = i === 2 || entities[i]?.attributes.has_time ? { datetime: `${value.replace('T', ' ')}${value.length === 10 ? ' 00:00:00' : ':00'}` } : { date: value }
        return callService('input_datetime', 'set_datetime', data, { entity_id: id })
      }))
      onClose()
    } catch { notify('Could not save all holiday dates. Check the dates and try again.') }
    finally { setSaving(false) }
  }
  return <form className="settings-body" onSubmit={event => { void submit(event) }}>{ids.map((id, i) => <label className="input-label" key={id}><span>{['Start date', 'End date', 'Back home'][i] ?? id}</span><input name={id} type={i === 2 ? 'datetime-local' : 'date'} required disabled={saving || unavailable(entities[i])} defaultValue={entities[i]?.state.slice(0, i === 2 ? 16 : 10).replace(' ', 'T')} /><small className="text-muted-foreground">{unavailable(entities[i]) ? 'Unavailable' : ''}</small></label>)}<Button type="submit" disabled={saving || entities.some(unavailable)}>{saving ? 'Saving…' : 'Save dates'}</Button></form>
}

export const Holiday = memo(function Holiday({ widget }: { widget: Widget }) {
  const { entity, on, pending, canToggle, toggle } = useOptimisticToggle(widget.entity ?? '')
  const ids = widget.entities ?? ['input_datetime.holiday_start', 'input_datetime.holiday_end', 'input_datetime.holiday_return']
  const dates = useEntities(ids)
  const [open, setOpen] = useState(false)
  countRender(widget.id)
  const name = entityName(entity, widget)
  if (!entity) return <MissingEntity widget={widget} />
  return <><Tile widget={widget} className={`holiday-tile ${on ? 'is-on' : ''} ${unavailable(entity) ? 'is-unavailable' : ''}`}><button className="tile-action" disabled={!canToggle || pending} aria-pressed={on} aria-label={`${name}: ${on ? 'on' : 'off'}`} onClick={() => { void toggle() }}><div className="tile-top"><span className="tile-icon"><CalendarDays className="size-5" /></span><span className="state-pill">{unavailable(entity) ? 'Unavailable' : pending ? 'Updating…' : on ? 'On holiday' : 'At home'}</span></div><h3 className="tile-name truncate">{name}</h3>{widget.size !== 's' && <p className="holiday-range">{dateLabel(dates[0]?.state)} → {dateLabel(dates[1]?.state)}<span> · back {dateLabel(dates[2]?.state, true)}</span></p>}{widget.size === 'l' && <p className="text-sm text-muted-foreground mt-3">{on ? 'Your holiday automations are active.' : 'Enable when you leave home.'}</p>}</button><Button className="holiday-edit" variant="secondary" size="icon" aria-label="Edit holiday dates" onClick={() => setOpen(true)}><Pencil className="size-4" /></Button></Tile><Sheet open={open} onOpenChange={setOpen}><SheetContent side="bottom" className="settings-sheet" style={accentStyles[widget.accent]}><SheetHeader><SheetTitle>Holiday dates</SheetTitle><SheetDescription>Plan your time away and when you’ll be back.</SheetDescription></SheetHeader>{open && <HolidayDates ids={ids} onClose={() => setOpen(false)} />}</SheetContent></Sheet></>
})
