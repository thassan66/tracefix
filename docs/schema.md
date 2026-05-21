# Tracefix JSON Schema

Tracefix JSON output is intended for CI, dashboards, editor integrations, and future reporters.

Generate it with:

```bash
npx tracefix test-results --json
```

## Diagnosis

```json
{
  "tool": "tracefix",
  "version": "0.1.0",
  "input": "/path/to/test-results",
  "artifact": "/path/to/trace.zip",
  "framework": "playwright",
  "summary": "The primary failure looks like a timeout...",
  "findings": [],
  "evidence": {}
}
```

## Fields

- `tool`: always `tracefix`
- `version`: Tracefix package version
- `input`: original file or directory passed to the CLI
- `artifact`: specific artifact inspected, or `null` when multiple artifacts were aggregated
- `framework`: detected framework label
- `summary`: short human-readable diagnosis summary
- `findings`: ordered list of diagnosis findings
- `evidence`: counts and artifact metadata used by reporters

## Finding

```json
{
  "severity": "high",
  "confidence": 0.82,
  "title": "Operation timed out",
  "detail": "TimeoutError: locator('button.submit') waiting for element to be visible",
  "evidence": "trace.trace",
  "suggestion": "Review selector button.submit..."
}
```

Severity values are currently:

- `high`
- `medium`
- `info`

`confidence` is a heuristic score between `0` and `1`. It reflects how strongly Tracefix recognizes the failure shape, not a guarantee that the suggestion is correct.

## Directory Input

When the input is a directory, Tracefix searches recursively for zip artifacts. The aggregated diagnosis sets:

```json
{
  "artifact": null,
  "evidence": {
    "artifactCount": 2,
    "artifacts": ["/path/one.zip", "/path/two.zip"]
  }
}
```

The JSON shape may expand before `1.0.0`, but existing field names should remain stable unless the changelog calls out a breaking change.
