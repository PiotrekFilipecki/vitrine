# Wishlista · 29.12.2026

| Skill                       | Zastosowanie                    | Wynik                                                                                                                                                                                             |
| --------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| taste-guardrail             | Lock i Exit Check z KIERUNEK-v2 | Papier, tusz i zdjęcia z repo. Jedyny efekt to szkło.                                                                                                                                             |
| piotrek-frontend-design     | Układ                           | Pojedynczy but obok dużej daty, na telefonie zdjęcie pod suwakiem.                                                                                                                                |
| copywriter-pl               | Angielskie akcje                | Osobne opisy dla podglądu i zapisanych produktów.                                                                                                                                                 |
| design-motion:motion-design | Powrót                          | Łagodne przejście między ujęciami. Suwak przerywa ruch, reduced motion pomija animację.                                                                                                           |
| a11y-gate                   | Osiem bramek                    | Kontrast 15,62 i 6,51 do 1. Klawiatura, fokus, semantyka, etykiety, obrazy, reduced motion i komunikaty sprawdzone w kodzie i testach. axe bez naruszeń przy 320, 390 i 1440 px w oknie podglądu. |
| code-reviewer               | Kontrola kodu i testów          | Wspólny moduł, osobne funkcje dla czasu. Test Tab sprawdza dodatkowy przystanek na przycisku zapisu.                                                                                              |
| security-perf-auditor       | Zapis i obciążenie              | Identyfikatory sprawdzane z katalogiem, tekst przez textContent. Pomiar po ustaniu ruchu wykazał zero aktywnych kontekstów.                                                                       |

Szczegóły w RAPORT.md oraz ADR-0004. W logach pomijam kolory terminala, a ścieżkę worktree zastępuję kropką.
Pierwszy przebieg e2e dał 44/46. Dwa wyjątki opisane w raporcie mają poniżej osobne przebiegi kontrolne.

## pnpm build

```text
$ pnpm -r --filter "./packages/*" run build && node scripts/assemble-react.mjs && pnpm --filter next-headless run build
Scope: 2 of 4 workspace projects
packages/element build$ tsup
packages/element build: CLI Building entry: {"index":"src/index.ts"}
packages/element build: CLI Using tsconfig: tsconfig.json
packages/element build: CLI tsup v9.0.0
packages/element build: CLI Using tsup config: ./packages/element/tsup.config.ts
packages/element build: CLI Target: es2022
packages/element build: CLI Cleaning output folder
packages/element build: ESM Build start
packages/element build: ESM dist/chunks/halftone-G5ZIZXYY.js     13.69 KB
packages/element build: ESM dist/chunks/mesh-QNAUV3PT.js         6.54 KB
packages/element build: ESM dist/chunks/chunk-ZQSWOEDY.js        23.76 KB
packages/element build: ESM dist/chunks/glass-H5RBARCK.js        18.20 KB
packages/element build: ESM dist/index.js                        41.07 KB
packages/element build: ESM dist/chunks/dither-5C4FWFI7.js       9.44 KB
packages/element build: ESM dist/chunks/paper-3WAV4HC4.js        20.32 KB
packages/element build: ESM dist/chunks/chunk-EL2L3VMQ.js        2.03 KB
packages/element build: ESM dist/chunks/chunk-6L3FZBDS.js        3.34 KB
packages/element build: ESM dist/chunks/chunk-UXE2JB6R.js        2.69 KB
packages/element build: ESM dist/chunks/chunk-VOMB4WIG.js        2.91 KB
packages/element build: ESM dist/chunks/lens-HDOHQL3O.js         11.54 KB
packages/element build: ESM dist/chunks/motion-G7S5XQJT.js       18.98 KB
packages/element build: ESM dist/chunks/chunk-2OE2I2Z3.js        29.01 KB
packages/element build: ESM dist/chunks/chunk-ZQSWOEDY.js.map    24.44 KB
packages/element build: ESM dist/index.js.map                    90.77 KB
packages/element build: ESM dist/chunks/halftone-G5ZIZXYY.js.map 22.29 KB
packages/element build: ESM dist/chunks/glass-H5RBARCK.js.map    29.97 KB
packages/element build: ESM dist/chunks/mesh-QNAUV3PT.js.map     11.60 KB
packages/element build: ESM dist/chunks/chunk-EL2L3VMQ.js.map    6.87 KB
packages/element build: ESM dist/chunks/paper-3WAV4HC4.js.map    29.81 KB
packages/element build: ESM dist/chunks/chunk-6L3FZBDS.js.map    7.17 KB
packages/element build: ESM dist/chunks/dither-5C4FWFI7.js.map   17.03 KB
packages/element build: ESM dist/chunks/chunk-UXE2JB6R.js.map    5.59 KB
packages/element build: ESM dist/chunks/motion-G7S5XQJT.js.map   40.68 KB
packages/element build: ESM dist/chunks/lens-HDOHQL3O.js.map     20.07 KB
packages/element build: ESM dist/chunks/chunk-VOMB4WIG.js.map    5.66 KB
packages/element build: ESM dist/chunks/chunk-2OE2I2Z3.js.map    54.08 KB
packages/element build: ESM ⚡️ Build success in 72ms
packages/element build: DTS Build start
packages/element build: DTS ⚡️ Build success in 951ms
packages/element build: DTS dist/index.d.ts 8.19 KB
packages/element build: Done
packages/react build$ tsup
packages/react build: CLI Building entry: {"index":"src/index.ts"}
packages/react build: CLI Using tsconfig: tsconfig.json
packages/react build: CLI tsup v9.0.0
packages/react build: CLI Using tsup config: ./packages/react/tsup.config.ts
packages/react build: CLI Target: es2022
packages/react build: CLI Cleaning output folder
packages/react build: ESM Build start
packages/react build:  WARN  ▲ [WARNING] Ignoring this import because "src/jsx.ts" was marked as having no side effects [ignored-bare-import]
packages/react build:     src/index.ts:6:7:
packages/react build:       6 │ import './jsx.js';
packages/react build:         ╵        ~~~~~~~~~~
packages/react build:   "sideEffects" is false in the enclosing "package.json" file:
packages/react build:     package.json:17:2:
packages/react build:       17 │   "sideEffects": false,
packages/react build:          ╵   ~~~~~~~~~~~~~
packages/react build: ESM dist/index.js     3.37 KB
packages/react build: ESM dist/index.js.map 8.17 KB
packages/react build: ESM ⚡️ Build success in 36ms
packages/react build: DTS Build start
packages/react build: DTS ⚡️ Build success in 648ms
packages/react build: DTS dist/index.d.ts 6.26 KB
packages/react build: Done
assemble-react: index.d.ts, index.js, index.js.map → packages/element/dist/react/
$ node scripts/sync-fixtures.mjs
sync-fixtures: 13 files → public/fixtures/
$ next build
▲ Next.js 16.4.3 (Turbopack)
✓ Running next.config.ts took 95ms

  Creating an optimized production build ...
✓ Compiled successfully in 471ms
  Running TypeScript ...
  Finished TypeScript in 2.2s ...
  Collecting page data using 5 workers ...
  Generating static pages using 5 workers (0/3) ...
✓ Generating static pages using 5 workers (3/3) in 482ms
  Finalizing page optimization ...

Route (app)
┌ ƒ /
├ ○ /_not-found
└ ƒ /products/[handle]


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

```

## pnpm typecheck

```text
$ tsc -p tsconfig.json --noEmit && pnpm -r --filter "./packages/*" run typecheck && pnpm --filter next-headless run typecheck
Scope: 2 of 4 workspace projects
packages/element typecheck$ tsc -p tsconfig.json --noEmit
packages/element typecheck: Done
packages/react typecheck$ tsc -p tsconfig.json --noEmit
packages/react typecheck: Done
$ node scripts/sync-fixtures.mjs && next typegen && tsc --noEmit
sync-fixtures: 13 files → public/fixtures/
Generating route types...
✓ Types generated successfully
```

## pnpm lint

```text
$ eslint . && prettier --check .
Checking formatting...
All matched files use Prettier code style!
```

## pnpm test

```text
$ vitest run

 RUN  v5.0.5 .


 Test Files  10 passed (10)
      Tests  85 passed (85)
   Start at  01:31:02
   Duration  524ms (transform 55%, import 31%, tests 9%, worker 4%)

```

## pnpm exec playwright test wishlist.spec.ts packages/element/e2e/demo.spec.ts examples/next-headless/e2e/next.spec.ts --project=chromium --project=webkit

```text
[WebServer] (node:3846) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:3848) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:3860) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)

Running 46 tests using 1 worker

(node:3882) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓   1 [chromium] › examples/next-headless/e2e/next.spec.ts:39:3 › Q1 · next-headless Store (production build) › server HTML: plain images inside glass / pre-order / loupe elements, nothing without alt, width, height (262ms)
  ✓   2 [chromium] › examples/next-headless/e2e/next.spec.ts:61:3 › Q1 · next-headless Store (production build) › home: 17 baked + 1 clear, 0 live contexts at rest, no console errors (hydration included) (11.7s)
  ✓   3 [chromium] › examples/next-headless/e2e/next.spec.ts:99:3 › Q1 · next-headless Store (production build) › keyboard: Tab onto a card opens its glass, Tab away closes it (5.3s)
  ✓   4 [chromium] › examples/next-headless/e2e/next.spec.ts:117:3 › Q1 · next-headless Store (production build) › product page: the loupe under the pointer, no context at rest, 404 for an unknown handle (2.4s)
  ✓   5 [chromium] › examples/next-headless/e2e/next.spec.ts:133:3 › Q1 · next-headless Store (production build) › ?vitrine=off: no element, no element chunk (1.8s)
  ✓   6 [chromium] › packages/element/e2e/demo.spec.ts:39:3 › Q1 · Store demo › home: 18 elements ready (17 baked + 1 clear), 0 live contexts after load, no console errors (12.3s)
  ✓   7 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 390 px: columns of different heights, no horizontal overflow (217ms)
  ✓   8 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 768 px: columns of different heights, no horizontal overflow (187ms)
  ✓   9 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1024 px: columns of different heights, no horizontal overflow (223ms)
  ✓  10 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1440 px: columns of different heights, no horizontal overflow (184ms)
  ✘  11 [chromium] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest (1.0m)
(node:4407) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  12 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 390 px has no WCAG 2.2 A/AA violations (5.4s)
  ✓  13 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 1440 px has no WCAG 2.2 A/AA violations (16.0s)
  ✓  14 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 390 px has no WCAG 2.2 A/AA violations (775ms)
  ✓  15 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 1440 px has no WCAG 2.2 A/AA violations (658ms)
  ✓  16 [chromium] › packages/element/e2e/wishlist.spec.ts:14:5 › static wishlist › save, scrub, return after a week, launch and remove (5.7s)
  ✓  17 [chromium] › packages/element/e2e/wishlist.spec.ts:67:5 › static wishlist › sample timeline, keyboard, reduced motion and a real second product (1.4s)
  ✓  18 [chromium] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove (5.7s)
  ✓  19 [chromium] › packages/element/e2e/wishlist.spec.ts:67:5 › Next wishlist › sample timeline, keyboard, reduced motion and a real second product (1.4s)
  ✓  20 [chromium] › packages/element/e2e/wishlist.spec.ts:105:1 › static wishlist glass bakes, slider interrupts playback, axe and no overflow (20.4s)
  ✓  21 [chromium] › packages/element/e2e/wishlist.spec.ts:125:1 › two tabs sync without saving preview dates or losing items (1.3s)
  ✓  22 [chromium] › packages/element/e2e/wishlist.spec.ts:140:1 › blocked storage keeps page controls usable and explains the limitation (773ms)
  ✓  23 [chromium] › packages/element/e2e/wishlist.spec.ts:156:1 › Next client navigation keeps the product and wishlist in sync (1.4s)
(node:4892) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  24 [webkit] › examples/next-headless/e2e/next.spec.ts:39:3 › Q1 · next-headless Store (production build) › server HTML: plain images inside glass / pre-order / loupe elements, nothing without alt, width, height (114ms)
  ✓  25 [webkit] › examples/next-headless/e2e/next.spec.ts:61:3 › Q1 · next-headless Store (production build) › home: 17 baked + 1 clear, 0 live contexts at rest, no console errors (hydration included) (5.3s)
  ✓  26 [webkit] › examples/next-headless/e2e/next.spec.ts:99:3 › Q1 · next-headless Store (production build) › keyboard: Tab onto a card opens its glass, Tab away closes it (1.7s)
  ✓  27 [webkit] › examples/next-headless/e2e/next.spec.ts:117:3 › Q1 · next-headless Store (production build) › product page: the loupe under the pointer, no context at rest, 404 for an unknown handle (834ms)
  ✓  28 [webkit] › examples/next-headless/e2e/next.spec.ts:133:3 › Q1 · next-headless Store (production build) › ?vitrine=off: no element, no element chunk (1.9s)
  ✓  29 [webkit] › packages/element/e2e/demo.spec.ts:39:3 › Q1 · Store demo › home: 18 elements ready (17 baked + 1 clear), 0 live contexts after load, no console errors (4.5s)
  ✓  30 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 390 px: columns of different heights, no horizontal overflow (461ms)
  ✓  31 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 768 px: columns of different heights, no horizontal overflow (379ms)
  ✓  32 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1024 px: columns of different heights, no horizontal overflow (686ms)
  ✓  33 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1440 px: columns of different heights, no horizontal overflow (393ms)
  ✓  34 [webkit] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest (5.7s)
  ✓  35 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 390 px has no WCAG 2.2 A/AA violations (2.1s)
  ✓  36 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 1440 px has no WCAG 2.2 A/AA violations (2.6s)
  ✓  37 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 390 px has no WCAG 2.2 A/AA violations (1.1s)
  ✓  38 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 1440 px has no WCAG 2.2 A/AA violations (979ms)
  ✓  39 [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › static wishlist › save, scrub, return after a week, launch and remove (4.3s)
  ✓  40 [webkit] › packages/element/e2e/wishlist.spec.ts:67:5 › static wishlist › sample timeline, keyboard, reduced motion and a real second product (2.5s)
  ✘  41 [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove (4.6s)
(node:5309) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  42 [webkit] › packages/element/e2e/wishlist.spec.ts:67:5 › Next wishlist › sample timeline, keyboard, reduced motion and a real second product (2.2s)
  ✓  43 [webkit] › packages/element/e2e/wishlist.spec.ts:105:1 › static wishlist glass bakes, slider interrupts playback, axe and no overflow (4.4s)
  ✓  44 [webkit] › packages/element/e2e/wishlist.spec.ts:125:1 › two tabs sync without saving preview dates or losing items (1.2s)
  ✓  45 [webkit] › packages/element/e2e/wishlist.spec.ts:140:1 › blocked storage keeps page controls usable and explains the limitation (653ms)
  ✓  46 [webkit] › packages/element/e2e/wishlist.spec.ts:156:1 › Next client navigation keeps the product and wishlist in sync (761ms)


  1) [chromium] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest

    TimeoutError: page.waitForFunction: Timeout 60000ms exceeded.

      19 |     window.scrollTo(0, 0);
      20 |   });
    > 21 |   await page.waitForFunction(
         |              ^
      22 |     () => {
      23 |       const v = (window as unknown as { __vitrine?: Probe }).__vitrine;
      24 |       return v && v.elements > 0 && v.readyCount >= v.elements;
        at loadAll (./packages/element/e2e/demo.spec.ts:21:14)
        at ./packages/element/e2e/demo.spec.ts:94:5

    Error Context: test-results/packages-element-e2e-demo--53b7e-he-loupe-no-context-at-rest-chromium/error-context.md

    attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
    test-results/packages-element-e2e-demo--53b7e-he-loupe-no-context-at-rest-chromium/trace.zip
    Usage:

        pnpm exec playwright show-trace test-results/packages-element-e2e-demo--53b7e-he-loupe-no-context-at-rest-chromium/trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  2) [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove

    Error: expect(received).toEqual(expected) // deep equality

    - Expected  - 1
    + Received  + 3

    - Array []
    + Array [
    +   "/localhost:4175/?_rsc=s2ahvOD2YSsesxJa due to access control checks.",
    + ]

      62 |       await page.keyboard.press('Escape');
      63 |       await expect(open).toHaveText('Wishlist (0)');
    > 64 |       expect(errors).toEqual([]);
         |                      ^
      65 |     });
      66 |
      67 |     test('sample timeline, keyboard, reduced motion and a real second product', async ({ page }) => {
        at ./packages/element/e2e/wishlist.spec.ts:64:22

    Error Context: test-results/packages-element-e2e-wishl-a7c19-er-a-week-launch-and-remove-webkit/error-context.md

    attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
    test-results/packages-element-e2e-wishl-a7c19-er-a-week-launch-and-remove-webkit/trace.zip
    Usage:

        pnpm exec playwright show-trace test-results/packages-element-e2e-wishl-a7c19-er-a-week-launch-and-remove-webkit/trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  2 failed
    [chromium] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest
    [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove
  44 passed (3.6m)
```

## pnpm exec playwright test packages/element/e2e/demo.spec.ts --project=chromium --grep "hero: the doors" --output ../retry

```text

Running 1 test using 1 worker

(node:5039) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  1 [chromium] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest (15.7s)

  1 passed (17.0s)
```

## pnpm exec playwright test wishlist.spec.ts --project=chromium --project=webkit --output ../final-pw

```text
[WebServer] (node:5512) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:5513) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:5514) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)

Running 16 tests using 1 worker

(node:5527) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓   1 [chromium] › packages/element/e2e/wishlist.spec.ts:14:5 › static wishlist › save, scrub, return after a week, launch and remove (7.5s)
  ✓   2 [chromium] › packages/element/e2e/wishlist.spec.ts:72:5 › static wishlist › sample timeline, keyboard, reduced motion and a real second product (1.4s)
  ✓   3 [chromium] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove (7.4s)
  ✓   4 [chromium] › packages/element/e2e/wishlist.spec.ts:72:5 › Next wishlist › sample timeline, keyboard, reduced motion and a real second product (2.9s)
  ✓   5 [chromium] › packages/element/e2e/wishlist.spec.ts:111:1 › static wishlist glass bakes, slider interrupts playback, axe and no overflow (15.5s)
  ✓   6 [chromium] › packages/element/e2e/wishlist.spec.ts:131:1 › two tabs sync without saving preview dates or losing items (568ms)
  ✓   7 [chromium] › packages/element/e2e/wishlist.spec.ts:146:1 › blocked storage keeps page controls usable and explains the limitation (787ms)
  ✓   8 [chromium] › packages/element/e2e/wishlist.spec.ts:162:1 › Next client navigation keeps the product and wishlist in sync (396ms)
(node:5849) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓   9 [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › static wishlist › save, scrub, return after a week, launch and remove (6.0s)
  ✓  10 [webkit] › packages/element/e2e/wishlist.spec.ts:72:5 › static wishlist › sample timeline, keyboard, reduced motion and a real second product (3.3s)
  ✓  11 [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove (5.5s)
  ✓  12 [webkit] › packages/element/e2e/wishlist.spec.ts:72:5 › Next wishlist › sample timeline, keyboard, reduced motion and a real second product (3.2s)
  ✓  13 [webkit] › packages/element/e2e/wishlist.spec.ts:111:1 › static wishlist glass bakes, slider interrupts playback, axe and no overflow (3.6s)
  ✓  14 [webkit] › packages/element/e2e/wishlist.spec.ts:131:1 › two tabs sync without saving preview dates or losing items (980ms)
  ✓  15 [webkit] › packages/element/e2e/wishlist.spec.ts:146:1 › blocked storage keeps page controls usable and explains the limitation (496ms)
  ✓  16 [webkit] › packages/element/e2e/wishlist.spec.ts:162:1 › Next client navigation keeps the product and wishlist in sync (544ms)

  16 passed (1.1m)
```

## Pomiar statycznego buildu po zmianie czasu i rozmiaru okna

```text
Trzy-premiery [
  'Ships 7 Jan · 2 days left',
  'Available now',
  'Ships 14 Jan · 9 days left'
]
Dzisiaj [ 'Ships 7 Jan · 9 days left' ]
Za-tydzien [ 'Ships 7 Jan · 2 days left' ]
Premiera [ 'Available now' ]
{
  info: {
    liveMounts: 0,
    bakerContexts: 0,
    bakedCached: 49,
    interactionMounts: 0
  },
  problems: []
}
```

## Próba dotykowa w mobilnym WebKit

```text
WebKit 390x844 | #wishlist → tap week → save → launch → reload | 1 saved, 0 errors
```
