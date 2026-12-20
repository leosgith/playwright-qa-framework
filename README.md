# Playwright QA Framework

A Playwright + TypeScript test-automation framework covering UI and API testing,
built as a public portfolio project.

## What's tested

**UI — [SauceDemo](https://www.saucedemo.com)** (demo e-commerce store)
- Login: valid user, locked-out user, wrong password, empty credentials
- Inventory: price sorting (low→high), name sorting (Z→A), cart badge updates
- Checkout: full order flow, required-field validation

**API — [JSONPlaceholder](https://jsonplaceholder.typicode.com)** (fake REST API)
- CRUD on `/posts`: GET one, GET filtered by user, POST (201), PUT, DELETE
- Negative test: unknown ID returns 404
- Response-shape assertions, not just status codes

> Note: JSONPlaceholder simulates writes without persisting them, so API tests
> assert status + echoed payload rather than read-after-write.

## Framework design

- **Page Object Model** — `pages/` holds one class per screen, locators via
  roles/placeholders/`data-test` attributes (no brittle CSS chains)
- **Custom fixtures** — `fixtures/test.ts` injects page objects and a
  `loggedInInventory` fixture so tests start where they need to
- **Test data** — demo users centralized in `data/users.ts`
- **Config** — `playwright.config.ts`: separate `chromium` (UI) and `api`
  projects, traces/screenshots/video on failure, retries in CI
- **CI** — GitHub Actions runs typecheck + full suite on push/PR and uploads
  the HTML report as an artifact

## Run it

```bash
npm install
npx playwright install chromium
npm test            # everything
npm run test:ui     # UI only
npm run test:api    # API only (no browser)
npm run report      # open the HTML report
```

Environment overrides: `BASE_URL` (UI target), `API_URL` (API target).

## Roadmap

- [ ] Cross-browser projects (Firefox, WebKit)
- [ ] Visual regression snapshots
- [ ] Accessibility checks with axe
- [ ] Auth state reuse via `storageState`
- [ ] Allure reporting
