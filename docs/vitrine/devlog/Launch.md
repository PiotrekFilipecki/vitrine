# Landing i podgląd premiery · 29.12.2026

[ADR-0005](../../adr/0005-launch-preview.md) · Pomiar z lokalnego worktree. Chromium i WebKit. Bez fizycznego telefonu, czytnika ekranu i Firefoksa.

| Skill | Cel | Efekt |
| --- | --- | --- |
| taste-guardrail | Lock i Exit Check według KIERUNEK-v2 | Aesop i katalog Ramsa, Archivo, papier i tusz, asymetryczny podział i jedna ruchoma szyba. 6/6/3 jak w Store. Kontrola obrazu desktop i mobile po poprawieniu odstępów. |
| piotrek-frontend-design | Próba przed lekturą | Własne zdjęcie, kalendarz i oś czasu od razu na stronie głównej. |
| niwwts-aesthetic | Weryfikacja historycznego kierunku | ADR-0002 zachowuje neutralną witrynę. Zostaje geometria znaku, bez dawnego rastra. |
| design-motion:motion-principles | Odtwarzanie | Przerwanie suwakiem, zatrzymanie i natychmiastowy finał przy reduced motion. |
| copywriter-pl | UI i README | Oddzielono podgląd od uruchamiania sprzedaży i skierowano zapytania do autora. |
| a11y-gate | Kontrast, klawiatura, fokus, semantyka, etykiety, obrazy, ruch i status | Test klawiatury oraz axe przy 320, 390 i 1440 px, brak naruszeń w testowanych widokach. |
| code-reviewer | Review zmian | Wyodrębnienie wspólnych warstw szkła i przypadki graniczne daty, wycofanie zmian pomiarów niezwiązanych z premierą. |
| security-perf-auditor | Dane i wydajność | CSP, ponowne kodowanie, zwalnianie URL, kontrola żądań. Brak trwałego zapisu zdjęcia. Limit pliku nie gwarantuje niskiego zużycia RAM przy bardzo dużej liczbie pikseli. |

Przy pierwszym uruchomieniu WebKit na macOS zwykły Tab ominął linki i przyciski. Sprawdziłem osobno, że Option+Tab przechodzi przez link pomijania i wybór zdjęcia. Test odtwarza tę sekwencję na macOS. Osiem przypadków landingu z powtórki uzupełnia 46 zielonych testów Store, Next i wishlisty. Zestaw testów czasu używa Vitest, dodatkowe wywołanie przez node --test zakończyło się błędem niewłaściwego runnera i zostało zastąpione uruchomieniem przez Vitest.

## Logi

Kolory terminala i ścieżka robocza usunięte z logów.

### build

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
packages/element build: ESM dist/chunks/mesh-QNAUV3PT.js         6.54 KB
packages/element build: ESM dist/chunks/paper-3WAV4HC4.js        20.32 KB
packages/element build: ESM dist/chunks/glass-H5RBARCK.js        18.20 KB
packages/element build: ESM dist/chunks/chunk-ZQSWOEDY.js        23.76 KB
packages/element build: ESM dist/index.js                        41.07 KB
packages/element build: ESM dist/chunks/chunk-6L3FZBDS.js        3.34 KB
packages/element build: ESM dist/chunks/dither-5C4FWFI7.js       9.44 KB
packages/element build: ESM dist/chunks/chunk-EL2L3VMQ.js        2.03 KB
packages/element build: ESM dist/chunks/lens-HDOHQL3O.js         11.54 KB
packages/element build: ESM dist/chunks/chunk-UXE2JB6R.js        2.69 KB
packages/element build: ESM dist/chunks/halftone-G5ZIZXYY.js     13.69 KB
packages/element build: ESM dist/chunks/chunk-VOMB4WIG.js        2.91 KB
packages/element build: ESM dist/chunks/motion-G7S5XQJT.js       18.98 KB
packages/element build: ESM dist/chunks/chunk-2OE2I2Z3.js        29.01 KB
packages/element build: ESM dist/chunks/mesh-QNAUV3PT.js.map     11.60 KB
packages/element build: ESM dist/chunks/paper-3WAV4HC4.js.map    29.81 KB
packages/element build: ESM dist/chunks/chunk-ZQSWOEDY.js.map    24.44 KB
packages/element build: ESM dist/chunks/glass-H5RBARCK.js.map    29.97 KB
packages/element build: ESM dist/chunks/chunk-6L3FZBDS.js.map    7.17 KB
packages/element build: ESM dist/index.js.map                    90.77 KB
packages/element build: ESM dist/chunks/lens-HDOHQL3O.js.map     20.07 KB
packages/element build: ESM dist/chunks/dither-5C4FWFI7.js.map   17.03 KB
packages/element build: ESM dist/chunks/chunk-UXE2JB6R.js.map    5.59 KB
packages/element build: ESM dist/chunks/chunk-EL2L3VMQ.js.map    6.87 KB
packages/element build: ESM dist/chunks/chunk-VOMB4WIG.js.map    5.66 KB
packages/element build: ESM dist/chunks/halftone-G5ZIZXYY.js.map 22.29 KB
packages/element build: ESM dist/chunks/chunk-2OE2I2Z3.js.map    54.08 KB
packages/element build: ESM dist/chunks/motion-G7S5XQJT.js.map   40.68 KB
packages/element build: ESM ⚡️ Build success in 32ms
packages/element build: DTS Build start
packages/element build: DTS ⚡️ Build success in 291ms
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
packages/react build: ESM ⚡️ Build success in 13ms
packages/react build: DTS Build start
packages/react build: DTS ⚡️ Build success in 319ms
packages/react build: DTS dist/index.d.ts 6.26 KB
packages/react build: Done
assemble-react: index.d.ts, index.js, index.js.map → packages/element/dist/react/
$ node scripts/sync-fixtures.mjs
sync-fixtures: 13 files → public/fixtures/
$ next build
▲ Next.js 16.4.3 (Turbopack)
✓ Running next.config.ts took 106ms

  Creating an optimized production build ...
✓ Compiled successfully in 469ms
  Running TypeScript ...
  Finished TypeScript in 964ms ...
  Collecting page data using 5 workers ...
  Generating static pages using 5 workers (0/3) ...
✓ Generating static pages using 5 workers (3/3) in 244ms
  Finalizing page optimization ...

Route (app)
┌ ƒ /
├ ○ /_not-found
└ ƒ /products/[handle]


○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

### types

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

### lint

```text
$ eslint . && prettier --check .
Checking formatting...
All matched files use Prettier code style!
```

### tests

```text
$ vitest run

 RUN  v5.0.5 .


 Test Files  10 passed (10)
      Tests  85 passed (85)
   Start at  02:09:19
   Duration  264ms (transform 42%, import 34%, tests 16%, worker 7%)
```

### time

```text
RUN  v5.0.5 .


 Test Files  1 passed (1)
      Tests  3 passed (3)
   Start at  02:09:20
   Duration  88ms (import 43%, transform 26%, tests 16%, worker 15%, environment 1%)
```

### site

```text
pages-site: 94 files, 1904.2 KB → ./_site
```

### e2e

```text
[WebServer] (node:15260) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:15261) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:15262) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:15263) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)

Running 54 tests using 1 worker

(node:15270) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓   1 [chromium] › examples/next-headless/e2e/next.spec.ts:39:3 › Q1 · next-headless Store (production build) › server HTML: plain images inside glass / pre-order / loupe elements, nothing without alt, width, height (59ms)
  ✓   2 [chromium] › examples/next-headless/e2e/next.spec.ts:61:3 › Q1 · next-headless Store (production build) › home: 17 baked + 1 clear, 0 live contexts at rest, no console errors (hydration included) (6.4s)
  ✓   3 [chromium] › examples/next-headless/e2e/next.spec.ts:99:3 › Q1 · next-headless Store (production build) › keyboard: Tab onto a card opens its glass, Tab away closes it (2.6s)
  ✓   4 [chromium] › examples/next-headless/e2e/next.spec.ts:117:3 › Q1 · next-headless Store (production build) › product page: the loupe under the pointer, no context at rest, 404 for an unknown handle (791ms)
  ✓   5 [chromium] › examples/next-headless/e2e/next.spec.ts:133:3 › Q1 · next-headless Store (production build) › ?vitrine=off: no element, no element chunk (1.7s)
  ✓   6 [chromium] › packages/element/e2e/demo.spec.ts:39:3 › Q1 · Store demo › home: 18 elements ready (17 baked + 1 clear), 0 live contexts after load, no console errors (7.0s)
  ✓   7 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 390 px: columns of different heights, no horizontal overflow (134ms)
  ✓   8 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 768 px: columns of different heights, no horizontal overflow (124ms)
  ✓   9 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1024 px: columns of different heights, no horizontal overflow (125ms)
  ✓  10 [chromium] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1440 px: columns of different heights, no horizontal overflow (201ms)
  ✓  11 [chromium] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest (8.8s)
  ✓  12 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 390 px has no WCAG 2.2 A/AA violations (2.5s)
  ✓  13 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 1440 px has no WCAG 2.2 A/AA violations (5.2s)
  ✓  14 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 390 px has no WCAG 2.2 A/AA violations (651ms)
  ✓  15 [chromium] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 1440 px has no WCAG 2.2 A/AA violations (580ms)
  ✓  16 [chromium] › packages/element/e2e/launch.spec.ts:6:1 › local calendar crosses DST, rejects a past date and stops at release (271ms)
  ✓  17 [chromium] › packages/element/e2e/launch.spec.ts:32:1 › pick, compare and restore a private photo without sending requests (5.6s)
  ✓  18 [chromium] › packages/element/e2e/launch.spec.ts:69:1 › drop a wide image, scrub without WebGL, pause playback and respect reduced motion (399ms)
  ✓  19 [chromium] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow (1.3s)
  ✓  20 [chromium] › packages/element/e2e/wishlist.spec.ts:14:5 › static wishlist › save, scrub, return after a week, launch and remove (7.1s)
  ✓  21 [chromium] › packages/element/e2e/wishlist.spec.ts:72:5 › static wishlist › sample timeline, keyboard, reduced motion and a real second product (1.8s)
  ✓  22 [chromium] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove (6.7s)
  ✓  23 [chromium] › packages/element/e2e/wishlist.spec.ts:72:5 › Next wishlist › sample timeline, keyboard, reduced motion and a real second product (1.4s)
  ✓  24 [chromium] › packages/element/e2e/wishlist.spec.ts:111:1 › static wishlist glass bakes, slider interrupts playback, axe and no overflow (8.9s)
  ✓  25 [chromium] › packages/element/e2e/wishlist.spec.ts:131:1 › two tabs sync without saving preview dates or losing items (562ms)
  ✓  26 [chromium] › packages/element/e2e/wishlist.spec.ts:146:1 › blocked storage keeps page controls usable and explains the limitation (704ms)
  ✓  27 [chromium] › packages/element/e2e/wishlist.spec.ts:162:1 › Next client navigation keeps the product and wishlist in sync (526ms)
(node:15739) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  28 [webkit] › examples/next-headless/e2e/next.spec.ts:39:3 › Q1 · next-headless Store (production build) › server HTML: plain images inside glass / pre-order / loupe elements, nothing without alt, width, height (62ms)
  ✓  29 [webkit] › examples/next-headless/e2e/next.spec.ts:61:3 › Q1 · next-headless Store (production build) › home: 17 baked + 1 clear, 0 live contexts at rest, no console errors (hydration included) (4.4s)
  ✓  30 [webkit] › examples/next-headless/e2e/next.spec.ts:99:3 › Q1 · next-headless Store (production build) › keyboard: Tab onto a card opens its glass, Tab away closes it (1.5s)
  ✓  31 [webkit] › examples/next-headless/e2e/next.spec.ts:117:3 › Q1 · next-headless Store (production build) › product page: the loupe under the pointer, no context at rest, 404 for an unknown handle (804ms)
  ✓  32 [webkit] › examples/next-headless/e2e/next.spec.ts:133:3 › Q1 · next-headless Store (production build) › ?vitrine=off: no element, no element chunk (1.9s)
  ✓  33 [webkit] › packages/element/e2e/demo.spec.ts:39:3 › Q1 · Store demo › home: 18 elements ready (17 baked + 1 clear), 0 live contexts after load, no console errors (3.9s)
  ✓  34 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 390 px: columns of different heights, no horizontal overflow (390ms)
  ✓  35 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 768 px: columns of different heights, no horizontal overflow (316ms)
  ✓  36 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1024 px: columns of different heights, no horizontal overflow (289ms)
  ✓  37 [webkit] › packages/element/e2e/demo.spec.ts:56:5 › Q1 · Store demo › catalogue at 1440 px: columns of different heights, no horizontal overflow (293ms)
  ✓  38 [webkit] › packages/element/e2e/demo.spec.ts:90:3 › Q1 · Store demo › hero: the doors peek on hover on one context and open on focus; product page: the loupe, no context at rest (5.3s)
  ✓  39 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 390 px has no WCAG 2.2 A/AA violations (2.2s)
  ✓  40 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: home at 1440 px has no WCAG 2.2 A/AA violations (2.6s)
  ✓  41 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 390 px has no WCAG 2.2 A/AA violations (1.1s)
  ✓  42 [webkit] › packages/element/e2e/demo.spec.ts:122:7 › Q1 · Store demo › axe: product at 1440 px has no WCAG 2.2 A/AA violations (943ms)
  ✓  43 [webkit] › packages/element/e2e/launch.spec.ts:6:1 › local calendar crosses DST, rejects a past date and stops at release (498ms)
  ✓  44 [webkit] › packages/element/e2e/launch.spec.ts:32:1 › pick, compare and restore a private photo without sending requests (1.5s)
  ✓  45 [webkit] › packages/element/e2e/launch.spec.ts:69:1 › drop a wide image, scrub without WebGL, pause playback and respect reduced motion (664ms)
  ✘  46 [webkit] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow (5.5s)
(node:16002) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  47 [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › static wishlist › save, scrub, return after a week, launch and remove (5.9s)
  ✓  48 [webkit] › packages/element/e2e/wishlist.spec.ts:72:5 › static wishlist › sample timeline, keyboard, reduced motion and a real second product (3.0s)
  ✓  49 [webkit] › packages/element/e2e/wishlist.spec.ts:14:5 › Next wishlist › save, scrub, return after a week, launch and remove (5.4s)
  ✓  50 [webkit] › packages/element/e2e/wishlist.spec.ts:72:5 › Next wishlist › sample timeline, keyboard, reduced motion and a real second product (3.0s)
  ✓  51 [webkit] › packages/element/e2e/wishlist.spec.ts:111:1 › static wishlist glass bakes, slider interrupts playback, axe and no overflow (2.7s)
  ✓  52 [webkit] › packages/element/e2e/wishlist.spec.ts:131:1 › two tabs sync without saving preview dates or losing items (933ms)
  ✓  53 [webkit] › packages/element/e2e/wishlist.spec.ts:146:1 › blocked storage keeps page controls usable and explains the limitation (501ms)
  ✓  54 [webkit] › packages/element/e2e/wishlist.spec.ts:162:1 › Next client navigation keeps the product and wishlist in sync (552ms)


  1) [webkit] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow

    Error: expect(locator).toBeFocused() failed

    Locator:  locator('.skip')
    Expected: focused
    Received: inactive
    Timeout:  5000ms

    Call log:
      - Expect "toBeFocused" locator('.skip') with timeout 5000ms
      - waiting for locator('.skip')
        14 × locator resolved to <a class="skip" href="#preview">Skip to preview</a>
           - unexpected value "inactive"


      101 |   await page.goto('/');
      102 |   await page.keyboard.press('Tab');
    > 103 |   await expect(page.locator('.skip')).toBeFocused();
          |                                       ^
      104 |   await page.keyboard.press('Enter');
      105 |   await page.keyboard.press('Tab');
      106 |   await expect(page.locator('#choose')).toBeFocused();
        at ./packages/element/e2e/launch.spec.ts:103:39

    Error Context: test-results/packages-element-e2e-launc-34eb8--and-no-horizontal-overflow-webkit/error-context.md

    attachment #2: trace (application/zip) ─────────────────────────────────────────────────────────
    test-results/packages-element-e2e-launc-34eb8--and-no-horizontal-overflow-webkit/trace.zip
    Usage:

        pnpm exec playwright show-trace test-results/packages-element-e2e-launc-34eb8--and-no-horizontal-overflow-webkit/trace.zip

    ────────────────────────────────────────────────────────────────────────────────────────────────

  1 failed
    [webkit] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow
  53 passed (2.2m)
```

### retest

```text
[WebServer] (node:16431) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:16432) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:16433) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:16434) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)

Running 8 tests using 1 worker

(node:16444) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  1 [chromium] › packages/element/e2e/launch.spec.ts:6:1 › local calendar crosses DST, rejects a past date and stops at release (541ms)
  ✓  2 [chromium] › packages/element/e2e/launch.spec.ts:32:1 › pick, compare and restore a private photo without sending requests (6.0s)
  ✓  3 [chromium] › packages/element/e2e/launch.spec.ts:69:1 › drop a wide image, scrub without WebGL, pause playback and respect reduced motion (392ms)
  ✓  4 [chromium] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow (1.4s)
(node:16492) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓  5 [webkit] › packages/element/e2e/launch.spec.ts:6:1 › local calendar crosses DST, rejects a past date and stops at release (927ms)
  ✓  6 [webkit] › packages/element/e2e/launch.spec.ts:32:1 › pick, compare and restore a private photo without sending requests (1.6s)
  ✓  7 [webkit] › packages/element/e2e/launch.spec.ts:69:1 › drop a wide image, scrub without WebGL, pause playback and respect reduced motion (650ms)
  ✓  8 [webkit] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow (1.9s)

  8 passed (16.2s)
```
