# Security

Trace artifacts can contain sensitive information such as URLs, cookies, test data, screenshots, source snippets, and user input.

## Reporting Security Issues

Please do not open public issues for security problems.

Until a dedicated security contact exists, open a minimal public issue that says "security contact needed" without details, or contact a listed maintainer privately.

## Trace Privacy

Before sharing a trace or fixture:

- remove secrets, tokens, cookies, and API keys
- remove private URLs and customer data
- inspect screenshots and DOM snapshots
- prefer synthetic reproductions when possible

Tracefix should stay local-first by default. Uploading traces to third-party services is not part of the current project scope.
