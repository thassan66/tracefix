const locatorPatterns = [
  /locator\((?<selector>.+?)\)/i,
  /selector ['"](?<selector>.+?)['"]/i,
  /waiting for (?<selector>.+?)(?:\n|$)/i,
  /strict mode violation/i
];

export function readPlaywrightArtifact(entries) {
  const files = entries.map((entry) => entry.entryName);
  const jsonFiles = readJsonLines(entries);
  const textFiles = readTextFiles(entries);

  return {
    framework: inferFramework(files, jsonFiles),
    files,
    jsonFiles,
    textFiles,
    errors: collectErrors(jsonFiles, textFiles),
    actions: collectActions(jsonFiles),
    snapshots: collectSnapshots(files)
  };
}

function readJsonLines(entries) {
  const parsed = [];

  for (const entry of entries) {
    if (entry.isDirectory || !isLikelyJsonTrace(entry.entryName)) continue;

    const text = entry.getData().toString("utf8");
    const records = [];

    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      try {
        records.push(JSON.parse(trimmed));
      } catch {
        try {
          records.push(JSON.parse(text));
          break;
        } catch {
          break;
        }
      }
    }

    if (records.length > 0) {
      parsed.push({ name: entry.entryName, records });
    }
  }

  return parsed;
}

function readTextFiles(entries) {
  return entries
    .filter((entry) => !entry.isDirectory && /\.(txt|log|md|json)$/i.test(entry.entryName))
    .map((entry) => ({
      name: entry.entryName,
      text: entry.getData().toString("utf8")
    }));
}

function isLikelyJsonTrace(name) {
  return /\.(trace|network|json)$/i.test(name) || name.includes("trace");
}

function collectErrors(jsonFiles, textFiles) {
  const errors = [];

  for (const file of jsonFiles) {
    for (const record of file.records) {
      const message = stringifyError(record.error ?? record.metadata?.error ?? record.result?.error);
      if (message) {
        errors.push({
          source: file.name,
          type: record.type ?? record.method ?? "error",
          message,
          selector: extractSelector(message)
        });
      }
    }
  }

  for (const file of textFiles) {
    const matches = file.text.match(/(?:Error|TimeoutError|strict mode violation|expect\(.+?\).+?failed)[\s\S]{0,1200}/gi) ?? [];
    for (const message of matches.slice(0, 5)) {
      errors.push({
        source: file.name,
        type: "text-error",
        message: normalizeWhitespace(message),
        selector: extractSelector(message)
      });
    }
  }

  return uniqueBy(errors, (error) => `${error.source}:${error.message.slice(0, 180)}`);
}

function collectActions(jsonFiles) {
  const actions = [];

  for (const file of jsonFiles) {
    for (const record of file.records) {
      if (!record || typeof record !== "object") continue;
      const apiName = record.apiName ?? record.method ?? record.metadata?.apiName;
      const selector = record.params?.selector ?? record.selector ?? record.metadata?.selector;
      const title = record.title ?? record.metadata?.title;

      if (apiName || selector || title) {
        actions.push({
          source: file.name,
          apiName,
          title,
          selector,
          startTime: record.startTime ?? record.metadata?.startTime,
          endTime: record.endTime ?? record.metadata?.endTime
        });
      }
    }
  }

  return actions.slice(-25);
}

function collectSnapshots(files) {
  return files.filter((file) => file.includes("snapshot") || file.endsWith(".html"));
}

function stringifyError(error) {
  if (!error) return "";
  if (typeof error === "string") return normalizeWhitespace(error);
  if (typeof error.message === "string") return normalizeWhitespace(error.message);
  return normalizeWhitespace(JSON.stringify(error));
}

function extractSelector(message) {
  for (const pattern of locatorPatterns) {
    const match = message.match(pattern);
    if (match?.groups?.selector) return cleanSelector(match.groups.selector);
  }
  return null;
}

function cleanSelector(selector) {
  return selector.trim().replace(/^['"]|['"]$/g, "");
}

function inferFramework(files, jsonFiles) {
  const text = `${files.join("\n")}\n${JSON.stringify(jsonFiles.slice(0, 2))}`;
  if (/playwright/i.test(text) || files.some((file) => file.endsWith(".trace"))) return "playwright";
  return "unknown";
}

function normalizeWhitespace(value) {
  return String(value).replace(/\s+/g, " ").trim();
}

function uniqueBy(items, keyFn) {
  const seen = new Set();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
