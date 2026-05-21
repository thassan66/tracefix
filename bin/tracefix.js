#!/usr/bin/env node

import { Command } from "commander";
import { diagnoseTrace } from "../src/diagnose.js";
import { inspectInput } from "../src/artifacts.js";
import { renderReport } from "../src/report.js";

const program = new Command();

program
  .name("tracefix")
  .version("0.1.0")
  .description("Diagnose broken Playwright tests from trace.zip artifacts.")
  .argument("<path>", "Path to a Playwright trace.zip, playwright-report, or test-results folder")
  .option("--reporter <name>", "Reporter to use: text, markdown, html, json, github-comment")
  .option("--json", "Print machine-readable JSON")
  .option("--markdown", "Print a Markdown report")
  .option("--html", "Print a standalone HTML report")
  .option("--output <path>", "Write the report to a file")
  .action(async (inputPath, options) => {
    try {
      const diagnosis = await diagnoseTrace(inputPath);
      const body = renderReport(diagnosis, options);

      if (options.output) {
        const { writeFile } = await import("node:fs/promises");
        await writeFile(options.output, body, "utf8");
        console.log(`Wrote ${options.output}`);
        return;
      }

      process.stdout.write(body);
    } catch (error) {
      console.error(`tracefix: ${error.message}`);
      process.exitCode = 1;
    }
  });

program
  .command("doctor")
  .description("Check whether Tracefix can read an artifact path")
  .argument("[path]", "Artifact file or directory to inspect", ".")
  .option("--json", "Print machine-readable JSON")
  .action(async (inputPath, options) => {
    try {
      const result = await inspectInput(inputPath);

      if (options.json) {
        process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
      } else {
        process.stdout.write(renderDoctor(result));
      }

      if (!result.ok) {
        process.exitCode = 1;
      }
    } catch (error) {
      console.error(`tracefix doctor: ${error.message}`);
      process.exitCode = 1;
    }
  });

program.parse();

function renderDoctor(result) {
  const lines = [
    "Tracefix doctor",
    "===============",
    "",
    `Input: ${result.input}`,
    ""
  ];

  for (const check of result.checks) {
    lines.push(`${statusIcon(check.status)} ${check.message}`);
  }

  lines.push("");
  return `${lines.join("\n")}\n`;
}

function statusIcon(status) {
  if (status === "pass") return "[pass]";
  if (status === "warn") return "[warn]";
  return "[fail]";
}
