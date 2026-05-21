# Tracefix Diagnosis

**Input:** `D:\JavascriptProjects\OpensourceProjects\tracefix\fixtures\sample-trace.zip`
**Framework:** playwright

The primary failure looks like a timeout, often caused by a missing element, slow navigation, or an assertion that never became true.

## Findings

### [high] Operation timed out

- Detail: TimeoutError: locator('button.submit') waiting for element to be visible
- Evidence: `trace.trace`
- Suggestion: Review selector element to be visible. Prefer user-facing locators such as getByRole/getByText, then add a stable test id only when the UI has no accessible name.

### [medium] Last recorded action

- Detail: expect.toBeVisible
- Evidence: `trace.trace`
- Suggestion: Start triage at this step and inspect whether the target element still exists, moved, or changed accessible text.

## Artifact

- Files inspected: 2
- Trace records: 2
- Actions: 2
- Snapshots: 1

