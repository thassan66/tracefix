# Tracefix Ecosystem

Tracefix should grow as an ecosystem, not as one huge CLI.

## Core

The core diagnosis engine owns:

- artifact loading
- normalized test failure models
- finding classification
- repair suggestions
- stable JSON output

Core changes should be conservative because every adapter and reporter depends on this shape.

## Adapters

Adapters convert framework artifacts into Tracefix's internal model.

Current priority:

1. Playwright trace and test-result artifacts
2. Cypress run artifacts
3. Puppeteer traces
4. WebdriverIO or Selenium only if maintainers appear

An adapter should include fixtures, expected output, and documentation for how to generate the artifact.

## Reporters

Reporters turn diagnosis output into something useful for humans or automation.

Useful reporters:

- terminal
- Markdown
- JSON
- GitHub Actions comment
- SARIF-style output for code scanning experiments

## Fixtures

Fixtures are the heart of the project. They let contributors improve diagnosis quality without guessing.

Good fixtures are:

- sanitized
- small
- generated or documented
- paired with the expected diagnosis behavior

Never commit private customer traces, secrets, cookies, screenshots, or source code.

## Maintainer Tracks

People can become long-term maintainers by owning a clear area:

- Playwright parser
- diagnosis rules
- reporters
- documentation and examples
- CI integrations
- future framework adapters

Ownership should be earned through repeated, high-quality contributions and documented in `GOVERNANCE.md`.
