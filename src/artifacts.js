import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const traceZipPattern = /(?:trace|playwright|test-results).*\.zip$/i;

export async function resolveArtifacts(inputPath) {
  const absolutePath = path.resolve(inputPath);
  const info = await stat(absolutePath);

  if (info.isFile()) {
    return [absolutePath];
  }

  if (!info.isDirectory()) {
    throw new Error(`Unsupported artifact path: ${inputPath}`);
  }

  const files = await walk(absolutePath);
  const zipFiles = files.filter((file) => file.toLowerCase().endsWith(".zip"));
  const preferred = zipFiles.filter((file) => traceZipPattern.test(path.basename(file)));

  return preferred.length > 0 ? preferred : zipFiles;
}

export async function inspectInput(inputPath) {
  const absolutePath = path.resolve(inputPath);
  const checks = [];

  try {
    const info = await stat(absolutePath);
    checks.push(pass("input-found", `Input exists: ${absolutePath}`));

    if (info.isDirectory()) {
      checks.push(pass("input-directory", "Input is a directory. Tracefix will search for zip artifacts recursively."));
      const artifacts = await resolveArtifacts(absolutePath);
      checks.push(
        artifacts.length > 0
          ? pass("artifact-discovery", `Found ${artifacts.length} zip artifact(s).`)
          : fail("artifact-discovery", "No zip artifacts found in this directory.")
      );
    } else if (info.isFile()) {
      checks.push(pass("input-file", "Input is a file."));
      checks.push(
        absolutePath.toLowerCase().endsWith(".zip")
          ? pass("zip-file", "Input looks like a zip artifact.")
          : warn("zip-file", "Input does not end in .zip. Tracefix may not be able to parse it yet.")
      );
    }
  } catch {
    checks.push(fail("input-found", `Input not found: ${absolutePath}`));
  }

  return {
    input: absolutePath,
    checks,
    ok: checks.every((check) => check.status !== "fail")
  };
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

function pass(id, message) {
  return { id, status: "pass", message };
}

function warn(id, message) {
  return { id, status: "warn", message };
}

function fail(id, message) {
  return { id, status: "fail", message };
}
