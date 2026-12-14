# Playwright QA Framework

A Playwright + TypeScript test-automation framework covering UI and API testing,
built as a public portfolio project.

Targets:
- **UI** — [SauceDemo](https://www.saucedemo.com), a demo e-commerce store
- **API** — [JSONPlaceholder](https://jsonplaceholder.typicode.com), a fake REST API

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

- [ ] Login tests (valid, locked-out, wrong password, empty form)
- [ ] Inventory and checkout tests
- [ ] API CRUD tests with a 404 negative
- [ ] GitHub Actions CI
- [ ] Cross-browser projects (Firefox, WebKit)
- [ ] Visual regression snapshots
- [ ] Accessibility checks with axe
- [ ] Auth state reuse via `storageState`
- [ ] Allure reporting
