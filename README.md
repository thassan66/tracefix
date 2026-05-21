# Tracefix

Diagnose broken E2E tests from traces, screenshots, and DOM snapshots. Starting with Playwright.

```bash
npx tracefix trace.zip
npx tracefix test-results/
npx tracefix playwright-report/
```

Tracefix is an early local-first CLI for turning Playwright trace artifacts into a repair-oriented report:

- classifies common failures such as timeouts and strict locator matches
- extracts the last recorded actions from trace records
- suggests Playwright locator and waiting fixes
- prints text, Markdown, HTML, or JSON for CI and pull requests

## Why This Exists

E2E failures are expensive because the useful evidence is scattered across trace viewers, screenshots, logs, CI output, and test code. Tracefix aims to become the local-first repair layer for test artifacts: explain the failure, point at the brittle selector or wait, and produce a report a team can act on.

## Install

```bash
npm install -D tracefix
```

## Usage

```bash
npx tracefix path/to/trace.zip
npx tracefix test-results/
npx tracefix playwright-report/
npx tracefix path/to/trace.zip --markdown --output tracefix-report.md
npx tracefix path/to/trace.zip --html --output tracefix-report.html
npx tracefix path/to/trace.zip --json
npx tracefix test-results/ --reporter github-comment --output tracefix-comment.md
npx tracefix doctor test-results/
```

## GitHub Actions

```yaml
- name: Diagnose Playwright failures
  if: failure()
  run: npx tracefix test-results --reporter github-comment --output tracefix-report.md

- name: Upload Tracefix report
  if: failure()
  uses: actions/upload-artifact@v4
  with:
    name: tracefix-report
    path: tracefix-report.md
```

## Ecosystem

Tracefix is designed as a small core with adapters and reporters around it:

- `tracefix`: CLI and diagnosis engine
- adapters: Playwright first, then Cypress/Puppeteer only when the core is strong
- reporters: terminal, Markdown, JSON, GitHub Actions comments
- recipes: real-world failing traces with expected diagnosis output
- integrations: CI examples, editor tasks, and test-runner plugins

See [docs/ecosystem.md](docs/ecosystem.md) for the contribution map.

## JSON Output

Tracefix exposes stable machine-readable output for custom reporters and CI integrations:

```bash
npx tracefix test-results --json
```

See [docs/schema.md](docs/schema.md).

## Publishing

Maintainers can use [docs/publishing.md](docs/publishing.md) for the npm release checklist.

## Codebase Shape

Tracefix stays as one lightweight npm package, but the source is split by contribution area:

- `src/adapters/playwright`: reads Playwright trace artifacts
- `src/core`: shared diagnosis rules and confidence scoring
- `src/reporters`: text, Markdown, HTML, JSON, and GitHub comment output

## MVP Scope

The first version intentionally focuses on Playwright because its trace artifacts already include rich evidence. The internals use a framework-neutral diagnosis shape so future adapters can support Cypress, Puppeteer, or WebdriverIO after the Playwright flow is genuinely useful.

## Contributing

Good first contributions are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md), [ROADMAP.md](ROADMAP.md), or the issue templates.
