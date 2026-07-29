# Playwright Mastery

A single repo you grow through six levels. Each level has exit criteria. You do not move on until you can pass them without looking anything up.

**App under test:** start against https://demo.playwright.dev/todomvc and https://restful-booker.herokuapp.com (API). At Level 4 you swap in your own FastAPI + React app and run it inside CI with docker-compose. Testing your own app in CI is the difference between a tutorial repo and a portfolio piece.

---

## Level 1 — Foundations done properly (week 1)

You already know most of this. The goal is to do it *cleanly*, because levels 2-6 build on it.

- [ ] `playwright.config.ts`: projects for chromium/firefox/webkit, baseURL from env, trace `on-first-retry`
- [ ] User-facing locators only: `getByRole`, `getByLabel`, `getByText`. Zero CSS/XPath selectors in specs
- [ ] Web-first assertions (`toHaveText`, `toBeVisible`) — no `waitForTimeout` anywhere, ever
- [ ] `test.step()` for readable trace/report output
- [ ] Tagging (`@smoke`, `@regression`) and running by tag with `--grep`

**Exit criteria:** explain out loud why `expect(locator).toHaveText()` auto-retries but `expect(await locator.textContent()).toBe()` does not. If you can't, you don't understand Playwright's core model yet.

## Level 2 — Architecture (weeks 2-3)

This is where "5 years of experience" separates from "senior."

- [ ] Page Object Model with locators as `readonly` fields initialized in the constructor — see `src/pages/`
- [ ] Custom fixtures (`src/fixtures/test-fixtures.ts`) that inject page objects, so specs never call `new LoginPage(page)`
- [ ] Authentication via `storageState` + a `setup` project — login once, reuse everywhere
- [ ] Worker-scoped fixtures for expensive resources (one API token per worker, not per test)
- [ ] A conscious decision, written in a `docs/adr-001-pom-vs-fixtures.md`, on where POM ends and fixtures begin

**Exit criteria:** a new test file needs zero imports beyond your fixture file, and adding a new page object takes under 10 minutes.

## Level 3 — Network, API, and hybrid testing (weeks 3-4)

- [ ] Pure API tests with `request` fixture against restful-booker: CRUD, auth token handling, schema validation with zod
- [ ] `page.route()` to mock API responses: test error states (500s, empty lists, slow responses) the UI can't easily reach
- [ ] Hybrid tests: seed data via API, assert via UI. This is how seniors keep suites fast
- [ ] HAR recording and replay for hermetic tests
- [ ] Intercept and assert on outgoing requests (analytics events, payload shape)

**Exit criteria:** your UI suite runs with the real backend fully mocked and passes offline.

## Level 4 — CI/CD ownership (weeks 5-6) — the highest-leverage level

Most QA engineers *use* CI. Seniors *design* it. Workflows are in `.github/workflows/`.

- [ ] `pr-checks.yml`: lint + typecheck + smoke tests, under 5 minutes, blocking merge
- [ ] `full-suite.yml`: sharded across 4 runners, blob reports merged into one HTML report, uploaded as artifact
- [ ] `nightly.yml`: scheduled full run against all 3 browsers, failure opens a GitHub issue automatically
- [ ] Swap the app under test to your own FastAPI + React app, booted in CI via docker-compose with a healthcheck gate before tests start
- [ ] Cache `node_modules` and Playwright browsers correctly (cache key on lockfile + Playwright version)
- [ ] Publish the HTML report to GitHub Pages so failures are one click from the PR

**Exit criteria:** you can explain your pipeline's cost (runner-minutes per PR) and defend every design choice in an interview.

## Level 5 — Flakiness, scale, and observability (weeks 7-8)

This is what interviewers actually probe at senior level.

- [ ] A written flakiness policy: retries are quarantine, not a fix. `retries: 1` in CI, 0 locally
- [ ] Detect flaky tests from CI history (script that parses report JSON across runs)
- [ ] Trace viewer fluency: given a red CI run, diagnose from the trace alone without rerunning locally
- [ ] Parallelism tuning: measure suite time at 1/2/4/8 workers, know where it stops helping and why
- [ ] Test data strategy: isolated data per worker, no shared mutable state, cleanup via API in fixtures

**Exit criteria:** take a deliberately flaky test (write one: race on network idle), diagnose the root cause from a trace, fix it properly.

## Level 6 — The senior differentiators (ongoing)

- [ ] Visual regression with `toHaveScreenshot()`: mask dynamic regions, per-platform snapshots, update workflow in CI
- [ ] Accessibility scans with `@axe-core/playwright` as a CI gate (ties directly to your Fable/HumanWare-adjacent interest)
- [ ] Component testing (`@playwright/experimental-ct-react`) against your React app
- [ ] A custom reporter (start small: Slack/console summary reporter)
- [ ] Contract testing between your React frontend and FastAPI backend

---

## The Pytest phase (after Level 4, can overlap)

Do not duplicate this repo in Python. Instead: your FastAPI app gets its own test suite in Pytest — unit + integration + API tests — and both suites run in the same CI pipeline. That mirrors how real teams split responsibilities and gives you one portfolio repo showing both stacks. Topics to cover there: fixtures/conftest hierarchy, parametrize, markers, pytest-xdist, httpx test client, factory-boy, coverage gates in CI.

## Rules

1. No AI-generated test code pasted in. You write it, you break it, you fix it. (Your own stated rule — it's the right one.)
2. Every level produces at least one commit-worthy artifact you can show in an interview.
3. When something fails in CI, diagnose from artifacts (trace, report) before rerunning. Rerunning to green is how flaky suites are born.
