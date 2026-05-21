export function buildSummary({ errors, actions, snapshots }) {
  if (errors.length === 0) {
    return "No explicit failure was found in the artifact. Tracefix extracted actions and metadata for manual triage.";
  }

  const first = errors[0];
  if (/timeout/i.test(first.message)) {
    return "The primary failure looks like a timeout, often caused by a missing element, slow navigation, or an assertion that never became true.";
  }

  if (/strict mode violation/i.test(first.message)) {
    return "The primary failure looks like a locator ambiguity: Playwright matched more than one element.";
  }

  if (actions.length > 0 && snapshots.length > 0) {
    return "Tracefix found a failure plus recorded actions and snapshots. The next step is comparing the failed locator against nearby DOM state.";
  }

  return "Tracefix found a failure in the trace artifact.";
}

export function buildFindings(errors, actions) {
  const findings = [];
  const firstError = errors[0];

  if (!firstError) {
    findings.push({
      severity: "info",
      confidence: 0.45,
      title: "No failure record detected",
      detail: "The artifact may be a passing trace, a stripped report, or a trace format Tracefix does not parse yet.",
      suggestion: "Run Playwright with trace capture enabled, then pass the generated trace.zip to tracefix."
    });
    return findings;
  }

  findings.push({
    severity: "high",
    confidence: confidenceFor(firstError.message),
    title: classifyError(firstError.message),
    detail: firstError.message,
    evidence: firstError.source,
    suggestion: suggestFix(firstError)
  });

  const lastAction = actions.at(-1);
  if (lastAction) {
    findings.push({
      severity: "medium",
      confidence: 0.7,
      title: "Last recorded action",
      detail: formatAction(lastAction),
      evidence: lastAction.source,
      suggestion: "Start triage at this step and inspect whether the target element still exists, moved, or changed accessible text."
    });
  }

  return findings;
}

function classifyError(message) {
  if (/strict mode violation/i.test(message)) return "Locator matches multiple elements";
  if (/timeout/i.test(message)) return "Operation timed out";
  if (/not visible|toBeVisible/i.test(message)) return "Visibility assertion failed";
  if (/not found|waiting for/i.test(message)) return "Target element was not found";
  return "Test failure detected";
}

function confidenceFor(message) {
  if (/strict mode violation|TimeoutError|toBeVisible|waiting for/i.test(message)) return 0.82;
  if (/Error/i.test(message)) return 0.65;
  return 0.5;
}

function suggestFix(error) {
  if (/strict mode violation/i.test(error.message)) {
    return "Replace the ambiguous locator with getByRole, getByLabel, or a filtered locator that names the specific target.";
  }

  if (error.selector) {
    return `Review selector ${error.selector}. Prefer user-facing locators such as getByRole/getByText, then add a stable test id only when the UI has no accessible name.`;
  }

  if (/timeout/i.test(error.message)) {
    return "Check whether the app is waiting on navigation/network state. Prefer web-first assertions over fixed waits.";
  }

  return "Open the Playwright trace viewer, confirm the failed step, and compare the expected UI state with the captured snapshot.";
}

function formatAction(action) {
  const parts = [action.apiName, action.title, action.selector && `selector: ${action.selector}`].filter(Boolean);
  return parts.join(" | ") || "Unknown action";
}
