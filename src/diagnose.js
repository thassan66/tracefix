import { access } from "node:fs/promises";
import path from "node:path";
import AdmZip from "adm-zip";
import { readPlaywrightArtifact } from "./adapters/playwright/trace-reader.js";
import { resolveArtifacts } from "./artifacts.js";
import { buildFindings, buildSummary } from "./core/rules.js";

export async function diagnoseTrace(tracePath) {
  const artifacts = await resolveArtifacts(tracePath);

  if (artifacts.length === 0) {
    throw new Error(`No zip artifacts found at ${tracePath}`);
  }

  if (artifacts.length === 1) {
    return diagnoseZip(artifacts[0], tracePath);
  }

  const diagnoses = await Promise.all(artifacts.map((artifact) => diagnoseZip(artifact, tracePath)));
  return combineDiagnoses(tracePath, diagnoses);
}

async function diagnoseZip(tracePath, originalInput = tracePath) {
  await access(tracePath);

  const absolutePath = path.resolve(tracePath);
  const zip = new AdmZip(absolutePath);
  const artifact = readPlaywrightArtifact(zip.getEntries());

  return {
    tool: "tracefix",
    version: "0.1.0",
    input: path.resolve(originalInput),
    artifact: absolutePath,
    framework: artifact.framework,
    summary: buildSummary(artifact),
    findings: buildFindings(artifact.errors, artifact.actions),
    evidence: {
      fileCount: artifact.files.length,
      jsonRecordCount: artifact.jsonFiles.reduce((count, file) => count + file.records.length, 0),
      actionCount: artifact.actions.length,
      snapshotCount: artifact.snapshots.length,
      files: artifact.files.slice(0, 30)
    }
  };
}

function combineDiagnoses(inputPath, diagnoses) {
  const findings = diagnoses.flatMap((diagnosis) =>
    diagnosis.findings.map((finding) => ({
      ...finding,
      evidence: [diagnosis.artifact, finding.evidence].filter(Boolean).join(" :: ")
    }))
  );

  return {
    tool: "tracefix",
    version: "0.1.0",
    input: path.resolve(inputPath),
    artifact: null,
    framework: uniqueValues(diagnoses.map((diagnosis) => diagnosis.framework)).join(", "),
    summary: `Tracefix inspected ${diagnoses.length} artifact(s) and found ${findings.length} finding(s).`,
    findings,
    evidence: {
      artifactCount: diagnoses.length,
      fileCount: sum(diagnoses, (diagnosis) => diagnosis.evidence.fileCount),
      jsonRecordCount: sum(diagnoses, (diagnosis) => diagnosis.evidence.jsonRecordCount),
      actionCount: sum(diagnoses, (diagnosis) => diagnosis.evidence.actionCount),
      snapshotCount: sum(diagnoses, (diagnosis) => diagnosis.evidence.snapshotCount),
      files: diagnoses.flatMap((diagnosis) => diagnosis.evidence.files).slice(0, 30),
      artifacts: diagnoses.map((diagnosis) => diagnosis.artifact)
    }
  };
}

function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function sum(items, valueFn) {
  return items.reduce((total, item) => total + valueFn(item), 0);
}
