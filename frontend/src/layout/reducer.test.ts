import { describe, expect, it } from 'vitest'
import { buildDefaultLayout } from './default'
import { layoutReducer, type LayoutAction } from './reducer'
import { isLayout } from './persistence'
import states from '../../dev/fixtures/states.json'
import { fixtureRegistries } from '../../dev/mock-hass'

describe('layout edits', () => {
  const original = buildDefaultLayout(states, fixtureRegistries)
  const view = 'home', section = 'climate', id = original.views[0].sections[0].widgets[0].id
  it('updates, moves, adds and removes widgets without mutating saved state or other views', () => {
    const before = JSON.stringify(original)
    let draft = layoutReducer(original, { type: 'widget/update', view, section, id, patch: { size: 'l', accent: 'red' } })
    expect(draft.views[1]).toBe(original.views[1])
    draft = layoutReducer(draft, { type: 'widget/move', view, section, id, to: 99 })
    expect(draft.views[0].sections[0].widgets.at(-1)).toMatchObject({ id, size: 'l', accent: 'red' })
    draft = layoutReducer(draft, { type: 'widget/add', view, section, widget: { id: 'new', type: 'sensor', size: 's', accent: 'auto' } })
    draft = layoutReducer(draft, { type: 'widget/remove', view, section, id })
    expect(draft.views[0].sections[0].widgets.some(w => w.id === id)).toBe(false)
    expect(draft.views[0].sections[0].widgets.at(-1)?.id).toBe('new')
    expect(JSON.stringify(original)).toBe(before)
    expect(isLayout(draft)).toBe(true)
  })
  it('handles view and section CRUD, reordering and settings', () => {
    const actions: LayoutAction[] = [
      { type: 'view/add', view: { id: 'new-view', title: 'New', sections: [] } },
      { type: 'view/rename', id: 'new-view', title: ' Garden ' },
      { type: 'view/move', id: 'new-view', to: 0 },
      { type: 'section/add', view: 'new-view', section: { id: 'new-section', title: 'New', widgets: [] } },
      { type: 'section/rename', view: 'new-view', id: 'new-section', title: ' Lights ' },
      { type: 'settings', patch: { palette: 'sand', lite: 'on' } },
    ]
    let draft = actions.reduce(layoutReducer, original)
    expect(draft.views[0]).toMatchObject({ title: 'Garden', sections: [{ title: 'Lights' }] })
    expect(draft).toMatchObject({ palette: 'sand', lite: 'on' })
    draft = layoutReducer(draft, { type: 'section/remove', view: 'new-view', id: 'new-section' })
    expect(draft.views[0].sections).toEqual([])
    draft = layoutReducer(draft, { type: 'view/remove', id: 'new-view' })
    expect(draft.views).toEqual(original.views)
    expect(layoutReducer(draft, { type: 'reset', layout: original })).toBe(original)
  })
  it('protects the last view and ignores invalid moves, empty names and duplicate additions', () => {
    const single = { ...original, views: [original.views[0]] }
    expect(layoutReducer(single, { type: 'view/remove', id: 'home' })).toBe(single)
    expect(layoutReducer(original, { type: 'view/add', view: original.views[0] })).toBe(original)
    expect(layoutReducer(original, { type: 'widget/move', view, section, id: 'missing', to: 1 })).toEqual(original)
    expect(layoutReducer(original, { type: 'view/rename', id: 'home', title: ' ' })).toEqual(original)
    expect(layoutReducer(original, { type: 'widget/move', view, section, id, to: -20 }).views[0].sections[0].widgets[0].id).toBe(id)
  })
})
