# Roadmap

Tracefix is trying to earn trust before it grows sideways.

## Phase 1: Playwright Diagnosis

- parse real Playwright trace and test-result metadata
- classify timeout, strict mode, visibility, navigation, and assertion failures
- extract failed action context and nearby selectors
- compare failed locators against DOM snapshots
- produce useful terminal, JSON, and Markdown reports

## Phase 2: Repair Suggestions

- suggest better Playwright locators
- generate patch-style suggestions for `.spec.ts` files
- detect brittle CSS/XPath selectors
- identify likely timing bugs versus selector bugs
- produce GitHub Actions Markdown comments

## Phase 3: Community Fixture Library

- accept sanitized trace fixtures from real projects
- maintain expected diagnosis snapshots
- document known unsupported failure modes
- publish recipes for CI systems

## Phase 4: Ecosystem

- reporter plugin API
- adapter interface documentation
- Cypress adapter spike
- Puppeteer adapter spike
- editor and CI integrations

## Non-Goals For Now

- replacing Playwright Trace Viewer
- generic browser automation recording
- cloud trace uploading
- AI-only diagnosis without deterministic evidence
