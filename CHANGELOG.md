# Changelog

## 0.1.0

- created the initial Tracefix CLI
- added Playwright-oriented trace artifact inspection
- added text, Markdown, and JSON report output
- added sample trace fixture generation
- added directory artifact discovery for `test-results/` and `playwright-report/`
- added `tracefix doctor`
- added standalone HTML report output
- added npm package metadata and JSON schema docs
- split internals into Playwright adapter, core rules, and reporter modules
- added confidence scores to findings
- added `--reporter github-comment` for PR-ready Markdown output
