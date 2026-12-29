# Contributing to VITRINE

Fork the repository and open a pull request against `main`. Keep changes focused. For a visual change, show the result on a phone and a desktop using the sample catalogue. Keep private photos, store data and credentials out of issues, tests and screenshots.

Use the Node version from [the checks workflow](.github/workflows/checks.yml) and the pnpm version pinned in package.json.

```sh
pnpm install --frozen-lockfile && pnpm build && pnpm typecheck && pnpm lint && pnpm test && node scripts/pages-site.mjs
```

For changes to the release preview, run the browser tests with the matching Playwright browsers installed.

```sh
pnpm exec playwright test launch.spec.ts wishlist.spec.ts --project=chromium --project=webkit
```

Describe what changed, how to reproduce it and which checks you ran. Keep the existing Paper Shaders credits, licence and notice. Changes to the library API should include a test and an example.

The maintainer reviews changes before merging. The required GitHub Actions check runs on pull requests, including documentation changes. If you push new commits, wait for the checks to run again.
