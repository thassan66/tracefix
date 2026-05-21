export function renderMarkdownReport(diagnosis) {
  const lines = [
    "# Tracefix Diagnosis",
    "",
    `**Input:** \`${diagnosis.input}\``,
    diagnosis.artifact ? `**Artifact:** \`${diagnosis.artifact}\`` : null,
    `**Framework:** ${diagnosis.framework}`,
    "",
    diagnosis.summary,
    "",
    "## Findings"
  ];

  for (const finding of diagnosis.findings) {
    lines.push(
      "",
      `### [${finding.severity}] ${finding.title}`,
      "",
      finding.confidence ? `- Confidence: ${Math.round(finding.confidence * 100)}%` : null,
      `- Detail: ${finding.detail}`,
      finding.evidence ? `- Evidence: \`${finding.evidence}\`` : null,
      `- Suggestion: ${finding.suggestion}`
    );
  }

  lines.push(
    "",
    "## Artifact",
    "",
    diagnosis.evidence.artifactCount ? `- Artifacts inspected: ${diagnosis.evidence.artifactCount}` : null,
    `- Files inspected: ${diagnosis.evidence.fileCount}`,
    `- Trace records: ${diagnosis.evidence.jsonRecordCount}`,
    `- Actions: ${diagnosis.evidence.actionCount}`,
    `- Snapshots: ${diagnosis.evidence.snapshotCount}`,
    ""
  );

  return `${lines.filter((line) => line !== null).join("\n")}\n`;
}
