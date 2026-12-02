# Pinea Dashboard

A fast Home Assistant sidebar dashboard in the Pinea UI kit’s visual language, designed for phones and older tablets. Five palettes, room navigation, live entity state, and a shared layout stored in Home Assistant.

Home groups compact pill controls by room, with summary chips for climate, energy, holidays and presence. Room views add climate and power detail cards; Map places live entity pins on an uploaded floor plan. The dashboard also includes daily forecasts, sensors, script/scene actions and collapsed automation controls. Administrators can edit views, sections, widget sizes and accents, and reorder tiles with touch or mouse. Save shares the layout across devices; Cancel restores it.

The panel fills its Home Assistant surface, keeps the Pinea palettes, and respects phone safe areas.

Phones keep bottom navigation and header actions. At 768 px and wider, a sticky floating tab bar replaces the rail; its leading menu opens Map, Settings and administrator editing. At 1024 px and wider, room sections flow into columns of at least 340 px, with two pills per row. Actions, Automations and Map keep the full width.

## Install

Requires Home Assistant 2026.1 or later and HACS.

1. In HACS, open **Custom repositories**, add `https://github.com/hasdfa/ha-pinea-dashboard` as an **Integration**, and download Pinea Dashboard.
2. Restart Home Assistant.
3. In **Settings → Devices & services → Add integration**, choose **Pinea Dashboard**.
4. Open **Pinea** in the sidebar. The initial layout is generated from your states and registries; no YAML is needed.

Manual installation: copy `custom_components/pinea_dashboard` into your HA configuration’s `custom_components` directory, then restart and add the integration.

Settings preview palette and lite mode live. Administrators can save for every device or reset to the generated layout; closing without saving restores the saved version. Other devices reload saved layouts through `pinea_dashboard_layout_updated`. Lite mode defaults on for ≤4 logical processors or ≤2 GB device memory and disables shadows. No backdrop blur is enabled in either mode.

## Development

Install Bun 1.3.14, then from `frontend/`:

```sh
bun install
bun run dev
```

Vite serves `index.html` with a mock Home Assistant. Fixtures are derived from [docs/fixture-source.md](docs/fixture-source.md); missing attributes are plausible examples. Open `/?ticks=1` for random power updates every second. Mock services update immutable entity snapshots; the mock implements registries, 24-hour history and layout WS commands. Layout is stored under `pinea-dashboard.layout.v1` in localStorage. Browser tabs also reload layouts on storage events.

```sh
bun run typecheck
bun run lint
bun run test
bun run build
```

The build produces exactly one ES module, `custom_components/pinea_dashboard/frontend/pinea-dashboard.js`, including React and inline CSS. Its gzip budget is 180 KiB including CSS; compiled CSS is also checked against 30 KiB. Commit the rebuilt bundle with source changes. The workflow rejects bundle or generated palette drift. No reference checkout is needed to install, build or test.

Compile the integration with Python from the repository root:

```sh
python3 -m py_compile custom_components/pinea_dashboard/*.py
```

## Frontend architecture

- `src/widgets/registry.ts`: `widgetRegistry` maps every `WidgetType` synchronously to a component with `{ widget: Widget }`. Every mapping uses a statically imported, memoized widget component. `getWidgetComponent` falls back to `EntityTile` for unrecognized types; adding a new persisted type also requires updating `widgetTypes` in `layout/types.ts`.
- `src/ha/store.ts`: `useEntity(entityId)` returns the original HA entity object through `useSyncExternalStore`. Subscribe separately to every entity displayed; do not pass `hass` through props or context. Notifications are coalesced per animation frame and scoped by entity ID.
- `src/ha/client.ts`: `callService(domain, service, data, target)` and typed `callWS<T>(message)`. `useOptimisticToggle` handles immediate on/off previews, next-state reconciliation and error toasts; use `notify` for failures. Climate controls debounce temperature sends for 500 ms and use pointer capture for the dial.
- `src/ha/registries.ts`: `loadRegistries()` caches area/entity/device data and normalizes HA’s compact display format, with the full registry as fallback. Registry failure stays visible and retryable rather than generating a misleading layout.
- `src/ha/history.ts`: `getHistory(entityId)` deduplicates requests for five minutes. `useHistory(entityId)` fetches on mount and every five minutes, never on live state changes. Only widgets that actually show a sparkline should call it.
- `src/layout/default.ts`: `buildDefaultLayout(states, registries)` is a deterministic pure function. Room power controls are deduplicated by device, preferring light entities. `buildRoomSection` also powers Add room section. Migration preserves widget settings and custom sections, regroups recognizable legacy generated sections and adds Map once. Area overrides precede device areas, and config/diagnostic/hidden/disabled registry entries are excluded.
- `src/layout/persistence.ts`: `layoutPersistence.load/save/subscribe` wraps the HA WS contract and validates the version-1 layout. Invalid stored data is surfaced, never silently replaced. The shell defers remote reloads during settings previews and layout editing. `src/layout/reducer.ts` implements immutable view, section and widget edits.
- `src/lib/accents.ts`: apply `accentStyles[widget.accent]` to the widget root. Color values come from the copied kit palettes. `scripts/generate.ts` generates `src/palettes.css` without the reference checkout.
- `src/ha/lite.ts`: `resolveLiteMode(layout.lite)` resolves the override. The shadow host carries `data-lite` and `data-palette` so all content and overlay portals inherit settings. Respect reduced motion and animate only transform/opacity; do not introduce icon fonts or chart/motion dependencies that violate the bundle budget.

In development, `window.pineaDev.renderCounts` counts widget renders and `window.pineaDev.mock.update(id, state)` changes one entity. Compare counts after an isolated update to verify scoping. The counter is removed from the production path. Desktop CPU-throttled timing and real Companion-app performance still need measurement on target devices.

The panel uses `embed_iframe=False`, mounts React once per connection in an open shadow root, and installs the compiled stylesheet through `adoptedStyleSheets` with a `<style>` fallback. Explicit `--tw-*` defaults on `:host` support Tailwind v4 in shadow DOM. Sheet and toast portals use an internal container; native Select needs no portal. The panel never changes HA’s document palette. Server storage uses `pinea_dashboard.layout`, version 1. Authenticated users can read it; writes require an administrator and a JSON object no larger than 256 KiB. Saves fire the update event only after durable storage succeeds.

See [docs/SPEC.md](docs/SPEC.md) for the full widget and edit-mode requirements. HA panel/static-path and compact-registry signatures were checked against the HA 2026.11.2 source; the schema-library compatibility branch was checked against 2026.1.0. Vitest covers the panel and dev harness, settings and edit transactions, layout reducers, pointer reorder, dial capture and debounce, forecast cleanup, action feedback, holiday service payloads, and repeated power-sensor render isolation, as well as store, persistence and history behavior. Live HA execution, browser visual checks, CPU-throttled timing and hosted HACS/hassfest results remain separate verification steps.

## Floor plan

Open **Map → Edit dashboard → Upload floor plan**, choose PNG/JPEG/WebP/SVG up to 5 MiB, then **Add pin** and search for an entity. Drag the pin (or use arrow keys), then Save. In view mode, pins toggle supported entities or open climate/details sheets. Use +/− to zoom and scroll to pan.

The authenticated GET endpoint is `/api/pinea_dashboard/floorplan`; POST requires an administrator and checks MIME, signature and size. Files live under the HA config directory at `pinea_dashboard/floorplan.<ext>`, outside the public static route. Upload replaces the shared image immediately; Save persists the image version and pin positions in the layout. Clients fetch with HA authentication and cache a local object URL, never an access token in the image source.

The dev harness mocks these endpoints in memory and starts with a simple SVG floor plan. Reload resets the demo image; saved pin layouts remain in localStorage. No map library, canvas or new runtime dependency is used.

## Background photo

Administrators can choose or remove a **Background photo** in Settings. Close discards a pending file selection; Save uploads/removes the image and persists `backgroundVersion` with the layout. During dashboard editing, Apply settings replaces the shared image immediately, like floor-plan upload; Save dashboard shares its version. Image file changes cannot be undone by Cancel after applying them.

`/api/pinea_dashboard/background` supports authenticated GET and administrator-only POST/DELETE. It reuses floor-plan MIME/signature checks, the 5 MiB limit, executor I/O and atomic replacement, storing `pinea_dashboard/background.<ext>` under the HA config directory.

The frontend fetches with HA authentication and draws the source once to a canvas no larger than 48 × 48 px, preserving its aspect ratio. Only that tiny JPEG is displayed, enlarged behind a palette-aware scrim without blur filters. The thumbnail is cached in localStorage by image version, with in-memory fallback when storage is disabled. A new version replaces the old cache. The dev harness mocks all three endpoints and includes an original abstract landscape SVG in `frontend/dev/fixtures/background.svg`; upload it through Settings to try the backdrop. Reload restores the harness sample image.

## License

MIT © 2026 hasdfa. Copied Pinea UI components and palette definitions are also MIT © 2026 hasdfa.
