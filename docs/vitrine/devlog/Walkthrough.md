# How it works · 29.12.2026

| Skill | Cel | Efekt |
| --- | --- | --- |
| taste-guardrail i piotrek-frontend-design | Lock i kontrola kadrów | KIERUNEK-v2 jak w Launch.md. Prawdziwy ekran, Archivo i czarny pasek z jednym krokiem. Oceniono każdy z czterech kroków. |
| niwwts-aesthetic | Spójność z ADR-0002 | Neutralne tło i kolor wyłącznie ze zdjęć w Store. |
| design-motion:motion-principles | Kursor i tempo | Płynny najazd na kontrolki, pauza po zmianie zdjęcia i zwolnienie w ostatnich dniach. |
| copywriter-pl | Angielski instruktaż | Wybór, data, suwak, odsłonięcie. |
| a11y-gate | Odtwarzacz | Sterowanie systemowe, opis tekstowy, Escape, jawny powrót fokusu po teście w WebKit. |
| code-reviewer | Testy i typy | Typ HTMLVideoElement przy odczycie czasu. Sprawdzany faktyczny postęp filmu. |
| security-perf-auditor | Ładowanie mediów | Źródła lokalne. Przed otwarciem odtwarzacza test potwierdza brak żądań wideo. |

Źródło stanowią klatki z Chromium na lokalnej stronie i zdjęcia z repo. 1280 × 720, 24 kl./s, 405 klatek. MP4 i WebM, napisy w kadrze, bez audio. Podlinkowany GIF w README. Przebiegi Playwright dla Chromium i WebKit po poprawieniu fokusu i wyniki kontroli poniżej.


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
   Start at  02:20:24
   Duration  241ms (import 39%, transform 35%, tests 19%, worker 7%)
```

### site

```text
pages-site: 96 files, 3092.7 KB → ./_site
```

### retest

```text
[WebServer] (node:20884) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:20885) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:20886) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)
[WebServer] (node:20887) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
[WebServer] (Use `node --trace-warnings ...` to show where the warning was created)

Running 10 tests using 1 worker

(node:20894) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓   1 [chromium] › packages/element/e2e/launch.spec.ts:6:1 › local calendar crosses DST, rejects a past date and stops at release (491ms)
  ✓   2 [chromium] › packages/element/e2e/launch.spec.ts:32:1 › pick, compare and restore a private photo without sending requests (5.0s)
  ✓   3 [chromium] › packages/element/e2e/launch.spec.ts:69:1 › drop a wide image, scrub without WebGL, pause playback and respect reduced motion (480ms)
  ✓   4 [chromium] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow (1.3s)
  ✓   5 [chromium] › packages/element/e2e/launch.spec.ts:120:1 › walkthrough loads only on demand, plays and closes, README opens it paused (1.4s)
(node:20922) Warning: The 'NO_COLOR' env is ignored due to the 'FORCE_COLOR' env being set.
(Use `node --trace-warnings ...` to show where the warning was created)
  ✓   6 [webkit] › packages/element/e2e/launch.spec.ts:6:1 › local calendar crosses DST, rejects a past date and stops at release (983ms)
  ✓   7 [webkit] › packages/element/e2e/launch.spec.ts:32:1 › pick, compare and restore a private photo without sending requests (1.6s)
  ✓   8 [webkit] › packages/element/e2e/launch.spec.ts:69:1 › drop a wide image, scrub without WebGL, pause playback and respect reduced motion (707ms)
  ✓   9 [webkit] › packages/element/e2e/launch.spec.ts:100:1 › keyboard, accessible landmarks and no horizontal overflow (2.0s)
  ✓  10 [webkit] › packages/element/e2e/launch.spec.ts:120:1 › walkthrough loads only on demand, plays and closes, README opens it paused (1.2s)

  10 passed (17.7s)
```
