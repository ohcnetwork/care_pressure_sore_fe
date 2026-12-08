# CARE pressure sore plugin

An encounter/patient questionnaire group with the original CARE front and back body maps. Select a location, add a sore, and record dimensions, exudate, tissue type and notes. Multiple sores in a region remain independent rows. The same renderer displays stored answers and prints a text summary alongside the diagrams.

## CARE compatibility

| Branch     | CARE versions |
| ---------- | ------------- |
| `care-3.1` | 3.1 and later |

This plugin follows CARE's [compatibility-branch model](https://openhealthcarenetwork.atlassian.net/wiki/spaces/CareEngineering/pages/19038441/Care+Versioning#Care-Plugin-Versioning). A `care-X.Y` branch names the lowest CARE version it supports, and stays current until a CARE release changes the plugin interface and a new `care-X.Z` branch starts. Releases within a branch use semantic versioning and immutable tags. Deploy the newest branch that does not exceed your CARE version.

## Saved data

See [SCHEMA.md](SCHEMA.md) for fields, validation, empty/zero behavior, and a submitted result. The authoritative definition is `src/lib/group.ts`. The plugin uses CARE's ordinary questionnaire answers; it adds no backend endpoint.

## Local development

Keep this directory at `care_fe/apps/care_pressure_sore_fe`, run `npm ci` here, and start the host with `portless` (or `npm run dev` if unavailable). CARE discovers the manifest automatically. In the questionnaire builder, choose **Group → Pressure sore chart**. The builder can require at least one sore.

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run guard
```

This directory is a standalone local Git repository, like Dental. The host ignores `apps/`; publish the plugin from this directory when ready.

## Styling

The plugin uses CARE's own UI components and design tokens, so it matches the surrounding page and follows CARE's theme (dark mode, colour-vision and high-contrast modes, and any deployment palette).

- `src/components/ui/` holds copies of the CareUI components shipped in `care_fe/src/components/ui/`, made with care_fe's `npm run clone-component -- @/components/ui/<name> care_pressure_sore_fe`. Do not edit them, except where marked as a plugin adaptation: portalled popups mount in the plug root (`src/lib/plug-root.ts`) so the scoped stylesheet still reaches them. Re-clone with `--force` to pick up CARE updates.
- `src/style/careui.css` maps Tailwind utilities to CARE's tokens as a reference only (`bg-primary` → `var(--primary)`); it declares no token of its own. Copy its blocks again from `care_fe/src/style/careui.css` when CARE's theme changes.
- The production stylesheet is scoped to `.care-pressure-sore-fe` so its utilities cannot restyle CARE. `npm run guard` checks the build: every rule is scoped, no CareUI token is redeclared, and no chunk calls hooks on a bundled React.

## Remote build

Build output is `dist/assets/remoteEntry.js`, alongside the chunks, stylesheet, locale, and original SVGs. `npm run preview` serves it at port 4179. Production configuration must use slug `care_pressure_sore_fe` and the deployed remote entry URL. Local discovery is development-only.

Plugin-owned integration tests (run from the `care_fe` root using its installed Playwright runner):

```sh
CARE_PRESSURE_SORE_E2E=1 npx playwright test --config apps/care_pressure_sore_fe/playwright.config.ts
```

The suite and browser helper live in this plugin's `tests/` directory. They reuse CARE's generic test helpers and require the local backend, existing test fixtures, `tests/.auth/user.json` in the host, and a running host loading the plugin. This configuration does not start servers or reset the database.

The readback checks also need a Vite dev host. Set `CARE_GROUP_VALIDATION_URL` to its URL; to exercise the federated build, set `CARE_PRESSURE_SORE_REMOTE_URL=http://127.0.0.1:4179/assets/remoteEntry.js` while the preview server runs. The browser helper resolves React through Vite so it shares the host singleton.

## Original artwork

Recovered from `ohcnetwork/care_fe` commit `f066a3659beb2ba899a226a465b06922b2207d69` (2023-12-30):

- `public/images/pressure-sore-anterior.svg`: 21 regions.
- `public/images/pressure-sore-posterior.svg`: 19 regions.

Paths and transforms come from `src/Components/CriticalCareRecording/types/CriticalCare__PressureSore.res`, arrays `anteriorParts` and `posteriorParts`. The viewBox (`0 0 344.7 932.661`) comes from `CriticalCare__PressureSoreEditor.res` in the adjacent `PressureSore/` directory. Path IDs preserve the old persisted region codes.

`npm run generate` extracts the checked-in SVG geometry into `src/lib/bodyPaths.json` for React rendering. It also runs before builds. Edit the SVGs first; the generated JSON is not an independent source.
