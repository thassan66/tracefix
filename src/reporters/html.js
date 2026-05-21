export function renderHtmlReport(diagnosis) {
  const findings = diagnosis.findings.map((finding) => `
      <section class="finding ${escapeHtml(finding.severity)}">
        <p class="severity">${escapeHtml(finding.severity)}${finding.confidence ? ` / ${Math.round(finding.confidence * 100)}% confidence` : ""}</p>
        <h2>${escapeHtml(finding.title)}</h2>
        <p>${escapeHtml(finding.detail)}</p>
        ${finding.evidence ? `<p><strong>Evidence:</strong> <code>${escapeHtml(finding.evidence)}</code></p>` : ""}
        <p><strong>Suggestion:</strong> ${escapeHtml(finding.suggestion)}</p>
      </section>`).join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tracefix Diagnosis</title>
  <style>
    body { margin: 0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #f7f8fb; color: #172033; }
    main { max-width: 960px; margin: 0 auto; padding: 40px 20px; }
    header { border-bottom: 1px solid #d8deea; padding-bottom: 24px; margin-bottom: 24px; }
    h1 { margin: 0 0 12px; font-size: 36px; letter-spacing: 0; }
    h2 { margin: 4px 0 12px; font-size: 20px; letter-spacing: 0; }
    p { line-height: 1.55; }
    code { background: #e8edf6; border-radius: 4px; padding: 2px 5px; }
    .meta { color: #4e5f7a; font-size: 14px; }
    .finding { background: #ffffff; border: 1px solid #d8deea; border-left: 5px solid #64748b; border-radius: 8px; padding: 18px; margin: 16px 0; }
    .finding.high { border-left-color: #d64545; }
    .finding.medium { border-left-color: #b7791f; }
    .finding.info { border-left-color: #2563eb; }
    .severity { margin: 0; color: #4e5f7a; text-transform: uppercase; font-size: 12px; font-weight: 700; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin-top: 24px; }
    .stat { background: #ffffff; border: 1px solid #d8deea; border-radius: 8px; padding: 14px; }
    .stat strong { display: block; font-size: 24px; }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>Tracefix Diagnosis</h1>
      <p>${escapeHtml(diagnosis.summary)}</p>
      <p class="meta">Input: <code>${escapeHtml(diagnosis.input)}</code></p>
      ${diagnosis.artifact ? `<p class="meta">Artifact: <code>${escapeHtml(diagnosis.artifact)}</code></p>` : ""}
      <p class="meta">Framework: ${escapeHtml(diagnosis.framework)}</p>
    </header>
    ${findings}
    <section class="stats" aria-label="Artifact statistics">
      <div class="stat"><span>Files</span><strong>${diagnosis.evidence.fileCount}</strong></div>
      <div class="stat"><span>Records</span><strong>${diagnosis.evidence.jsonRecordCount}</strong></div>
      <div class="stat"><span>Actions</span><strong>${diagnosis.evidence.actionCount}</strong></div>
      <div class="stat"><span>Snapshots</span><strong>${diagnosis.evidence.snapshotCount}</strong></div>
    </section>
  </main>
</body>
</html>
`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
