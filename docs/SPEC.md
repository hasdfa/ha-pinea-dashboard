# Pinea Home — Home Assistant dashboard

A sidebar panel for Home Assistant in the visual language of the Pinea UI kit
(`.ref/pinea-ui-kit`, read `KIT_GUIDE.md` there first). Installed through HACS as a
custom integration from the public repo `hasdfa/ha-pinea-dashboard`.

Target devices: phones and an **old tablet** in the HA Companion app. Performance is the
top non-functional requirement.

## Architecture

```
custom_components/pinea_dashboard/   HA integration (Python)
  manifest.json, __init__.py, config_flow.py (single instance, no options), const.py,
  websocket.py, strings.json, translations/en.json
  frontend/pinea-dashboard.js          built bundle (committed, produced by `bun run build`)
frontend/                             Vite + React 19 + TypeScript + Tailwind v4 source
hacs.json, README.md, LICENSE (MIT)
```

### Integration

- `async_setup_entry`: register the static path `/pinea_dashboard_static` → `frontend/`
  (`hass.http.async_register_static_paths` with `StaticPathConfig`, cache headers on),
  then `panel_custom.async_register_panel(frontend_url_path="pinea", webcomponent_name="pinea-dashboard-panel", module_url=".../pinea-dashboard.js?v=<version>", sidebar_title="Pinea", sidebar_icon="mdi:pine-tree", embed_iframe=False, require_admin=False)`.
  An open shadow root isolates our CSS from HA. All overlays stay in its portal
  container. Unload removes the panel.
- Layout config is stored server-side with `homeassistant.helpers.storage.Store`
  (key `pinea_dashboard.layout`, version 1) so every device sees the same dashboard.
  Websocket commands: `pinea_dashboard/layout/get` → `{layout: object | null}`,
  `pinea_dashboard/layout/set` with `{layout: object}` (admin only, validated as dict,
  size-capped ~256 KB). Fire event `pinea_dashboard_layout_updated` on save so other open
  panels reload.
- Version string comes from `manifest.json`; the module URL carries it for cache busting.

### Frontend runtime

- Entry defines custom element `pinea-dashboard-panel`. HA sets properties `hass`,
  `narrow`, `route`, `panel`. Mount React once into an open shadow root. Import compiled
  CSS as a string, install it with `adoptedStyleSheets` (a `<style>` fallback), and declare
  Tailwind v4 `--tw-*` initial values on `:host`. Palette/lite attributes belong on the
  host. Sheet portals and toast portals target a sibling container within the root;
  Select uses the native control and has no portal. Future Popover/Tooltip/Base UI Select
  wrappers must use `usePortalContainer()` for every Portal.
- The host and app root fill the panel with `var(--background)`. Content respects all four
  safe-area insets. The phone nav sits above the bottom inset; content reserves its
  height plus the inset and gap so the last controls remain reachable.
- **State store** (`src/ha/store.ts`): the `hass` setter writes into an external store.
  Components read one entity via `useEntity(entityId)` built on `useSyncExternalStore`
  with a per-entity selector. HA keeps object identity for unchanged state objects, so
  the selector returns `hass.states[id]` and only tiles whose entity changed re-render.
  Coalesce notifications to one per animation frame. Never pass `hass` through props or
  context that re-renders the tree.
- `callService(domain, service, data, target)` and `callWS` wrappers over `hass`.
- **Optimistic controls**: toggles flip locally immediately and reconcile on the next
  state; temperature +/- and dial drags keep local value, send after 500 ms idle;
  revert and show a toast on error.
- History (`history/history_during_period`, `minimal_response`, `no_attributes`) only for
  sparkline sensors, fetched once on mount and refreshed every 5 minutes, not per state.
- Registry data (areas, entity→area, device→area) from `config/area_registry/list`,
  `config/entity_registry/list_for_display` (or `config/entity_registry/list`),
  `config/device_registry/list`, fetched once.

### Performance budget (must hold)

- JS ≤ 180 KB gzip, CSS ≤ 30 KB gzip for the whole panel. Check with a size report in
  `bun run build`. No recharts, no framer-motion, no icon fonts: tree-shaken `lucide-react`
  plus a small map from `mdi:*` names we use to lucide icons, fallback to a generic icon.
- No `backdrop-filter` by default. "Lite mode" (auto on when
  `navigator.hardwareConcurrency <= 4` or `deviceMemory <= 2`, user can override) also
  disables shadows with large blur and count-up animations.
- Animate only `transform` and `opacity`; respect `prefers-reduced-motion`.
- Long lists use `content-visibility: auto` with `contain-intrinsic-size`.
- Every widget component is `memo`'d and subscribes only to the entities it shows.
- Initial render of the default layout under 100 ms on desktop with 6× CPU throttle
  target ~400 ms; a single entity change re-renders only its tile (verify with React
  Profiler or a render counter in dev).

## Visual language

Use the kit's tokens and components; copy them into `frontend/src/components/ui/` (they
import `@/lib/utils` etc.; keep the same API). Do not invent new colors: palettes come
from `.ref/pinea-ui-kit/lib/palettes.ts`; generate `palettes.css` the same way the kit
does (`[data-palette="frost"]` etc.).

- Palette switcher: `frost` (blue), `fairway` (green), `canopy` (lime), `ember` (amber,
  night), `sand` (light). Default `frost`.
- Per-widget accent override: `auto | blue | green | yellow | amber | red`. Implement by
  setting `--primary`, `--primary-deep`, `--primary-soft`, `--primary-foreground` inline on
  the widget root from a small accent table derived from the palettes (blue = frost
  primary, green = fairway, yellow = canopy, amber = ember, red = destructive).
- Big numbers `font-light tabular-nums`, units smaller and muted. Pills for buttons and
  chips; `rounded-3xl` panels, `rounded-2xl` tiles. Status by text + fill, not color only.
- Touch targets ≥ 44 px. Everything usable with one thumb on a phone.

## Layout model (`src/layout/types.ts`)

```ts
type Accent = "auto" | "blue" | "green" | "yellow" | "amber" | "red"
type Size = "s" | "m" | "l"              // grid spans: s=1, m=2, l=full row on phone
type Widget = { id: string; type: WidgetType; entity?: string; entities?: string[];
                title?: string; size: Size; accent: Accent; options?: Record<string, unknown> }
type Section = { id: string; title: string; icon?: string; areaId?: string; widgets: Widget[] }
type MapPin = { id: string; entity: string; x: number; y: number } // percentages
type View = { kind?: "map"; pins?: MapPin[]; id: string; title: string; icon?: string; areaId?: string; sections: Section[] }
type Layout = { version: 1; revision?: 3; floorplanVersion?: number; palette: PaletteName; lite: "auto" | "on" | "off"; views: View[] }
```

Grid: CSS grid, 2 columns on phone, 4 on tablet (≥ 768 px), 6 on desktop (≥ 1280 px).

### Default layout (generated when storage returns `null`)

Built from the registry so it works on any HA, but must look great on this home:

1. **Home** view
   - One large, light Home title; compact weather at top right, humanized conditions,
     edit/settings icon buttons. Small time appears in the weather cluster on tablet.
   - A scrollable summary-chip row: Climate (active count), Energy (live W), Holiday
     (on/off), Presence (home/away). Each opens a sheet of related controls.
   - One populated section per area. Tapping the area title opens its room view.
     Primary controls use small pills; power controls deduplicate light/switch siblings.
     Actions contains script/scene pills. Automations is collapsed at the bottom.
2. One view per populated area with the same primary pills and larger climate/power
   detail cards below. Hidden/config/diagnostic/disabled entries are excluded.
3. One **Map** view by default, backed by an uploaded floor plan and percentage pins.

Small light/switch/toggle/power/climate/sensor/script/scene widgets are 68 px pills with
a 44 px icon circle, 15 px truncated name and 13 px state. Climate circles display
target temperature (current temperature while off). Tap toggles controls or opens
climate/sensor details; long press opens details. Medium/large widgets retain richer
controls and charts without fixed minimum card heights. Press feedback uses scale(.97).

Version-1 saved layouts remain valid. Migration records revision 3 and adds Map once.
Recognizable generated Climate/Power sections are regrouped using existing room views;
widget IDs, sizes, accents, custom titles, and custom sections are retained. Renamed
legacy sections remain intact. Reset to defaults generates the new compact room layout.

Navigation: bottom pill tab bar on phone (`glass-tabs` style, without blur in lite mode),
left `nav-rail` on tablet/desktop. View titles with area icons.

## Widgets (`src/widgets/*`)

| type | entity | UI |
| --- | --- | --- |
| `climate` | `climate.*` | Tile: name, current temp big, target temp, hvac mode chip. Tap opens a sheet: arc dial (drag + ±0.5 buttons, min/max/step from attrs), mode pills (only `hvac_modes`), fan mode select, swing select, related switches from the same device (Jet mode, Display light) as toggles, power sensor `*_ac_energy_current` if present. Off state is dimmed with a big power button. |
| `light` / `switch` / `toggle` | light, switch, input_boolean, automation | Tile: icon, name, state text, whole tile toggles. Brightness slider only when supported. Long-press opens detail sheet. |
| `power` | light/switch + power sensor | Toggle tile showing live W, today kWh, 24 h sparkline of power. |
| `energy-summary` | list of energy sensors | Today / this month totals, per-device bars (capsule bars, kit style). |
| `weather` | `weather.*` | Condition, temp, humidity, wind; forecast via `weather/subscribe_forecast` (daily) only when size l. |
| `sensor` | any sensor | Big value + unit; optional sparkline (option). |
| `script` / `scene` | script, scene | Pill button, runs with feedback (spinner → check). |
| `holiday` | input_boolean + 3 input_datetime | Toggle + date range, edit dates with native date inputs (`input_datetime.set_datetime`). |
| `presence` | person / device_tracker | Avatar chips home/away. |

Unavailable entities render a muted "Unavailable" state, never crash. Unknown entity ids
in a layout render a small placeholder with the id.

## Edit mode

- Pencil button in the header (admins only; `hass.user.is_admin`).
- In edit mode each widget shows a handle and a small toolbar: size S/M/L, accent swatches,
  move up/down (and pointer-drag reorder within a section with pointer events, no library),
  remove. Section header: rename, add widget, delete section. View: add, rename, reorder,
  delete. Sections also have move-up/down controls. "Add room section" selects an
  area and uses the same primary-entity builder as the default layout.
- "Add widget" sheet: search entities (friendly name / entity id, grouped by area),
  type auto-picked by domain, can be changed.
- Settings sheet: palette (5 swatches with live preview), lite mode auto/on/off,
  "Reset to default layout".
- Save writes through `pinea_dashboard/layout/set`; Cancel restores. Changes from another
  device (event) reload when not editing.

## Tablet layout and background photo (phase D)

- At ≥768 px, replace the left rail with a centered, sticky floating pill navigation bar below the top safe area. A leading icon disclosure contains Map, Settings and administrator Edit; text view pills scroll horizontally without wrapping. Phones retain bottom navigation and header actions.
- At ≥768 px, show the large view title left and weather right, with temperature aligned to the title baseline and condition below. Header action buttons live in the navigation menu.
- At ≥1024 px, room sections use `repeat(auto-fill, minmax(340px, 1fr))` columns, each retaining a two-column pill grid. Summary chips remain above this grid. Non-room sections, including Actions, Automations and Map, span the full width.
- Administrators upload/remove a background in Settings. POST/GET/DELETE `/api/pinea_dashboard/background` use the floor-plan storage/validation pattern; writes require an administrator, reads require authentication. Store files under `hass.config.path("pinea_dashboard/")`; persist optional `backgroundVersion` in layout version 1.
- Fetch with HA authentication, downsample once on image load to a canvas ≤48 px wide, and export a tiny JPEG data URL. Cache it in localStorage by image version and render only the thumbnail as a fixed full-bleed layer with `image-rendering: auto`. Use a dark scrim, or a light scrim for sand, and semi-opaque token surfaces. No blur or backdrop filters and no new runtime dependencies.
- Dev mocks include all three background endpoints and an original abstract SVG fixture. Tests cover responsive navigation through matchMedia, section grid classes, versioned thumbnail caching and settings upload/remove.

## Floor plan

- `POST /api/pinea_dashboard/floorplan`: authenticated, administrator only, raw PNG,
  JPEG, WebP or SVG body up to 5 MiB. Check MIME and file signature/SVG root; reject
  oversized streamed bodies and SVG DTD/entity declarations. Validation and atomic file
  replacement run through HA's executor. Store `pinea_dashboard/floorplan.<ext>` in the
  HA config directory; remove the previous extension on replacement.
- Authenticated `GET` reads through the executor and returns bytes with no-store/nosniff.
  Frontend uses `hass.fetchWithAuth`, caches object URLs by `floorplanVersion`, and revokes
  old URLs on replacement. No token appears in image URLs.
- In edit mode, upload an image and use the shared entity search to add a centered pin.
  Pointer capture moves pins with a transform; drop commits clamped percentages.
  Arrow keys also move pins. Pins can be removed. Save shares positions and image version;
  the uploaded image itself replaces the shared file immediately.
- In view mode, pins toggle supported controls, open climate controls, or show details.
  Live W/temperature labels and static accent rings use Pinea tokens. Lite mode uses
  a plain outline. CSS scale plus a scrollable extent provides zoom and pan.
- Without an image, show an upload action in edit mode for admins, or an explanatory hint.

## Dev harness

- `frontend/dev/` Vite dev page that mounts the panel with a **mock hass**: states fixture
  from this home (`dev/fixtures/states.json`), registry fixtures, `callService` mutating the
  mock state (toggle, set_temperature, set_hvac_mode…), fake history, fake WS for layout
  get/set using localStorage. Authenticated floor-plan GET/POST are mocked in memory,
  initially using `dev/fixtures/floorplan.svg`. A `?ticks=1` query param randomly updates power sensors every
  second to exercise re-render scoping.
- Scripts: `bun run dev`, `bun run build` (outputs to
  `custom_components/pinea_dashboard/frontend/pinea-dashboard.js`, single file, CSS inlined),
  `bun run typecheck`, `bun run lint`, `bun run test` (vitest for store, default-layout
  builder, layout reducers).

## Release

- `hacs.json`: `{ "name": "Pinea Dashboard", "render_readme": true, "homeassistant": "2026.1.0" }`.
- GitHub Actions: `validate.yml` (hassfest + HACS action), `build.yml` (bun install,
  typecheck, lint, test, build, fail if committed bundle differs).
- README: what it is, screenshots placeholder, install via HACS custom repository, dev
  instructions.
