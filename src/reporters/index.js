import { renderGitHubCommentReport } from "./github-comment.js";
import { renderHtmlReport } from "./html.js";
import { renderMarkdownReport } from "./markdown.js";
import { renderTextReport } from "./text.js";

export function renderReport(diagnosis, options = {}) {
  const reporter = normalizeReporter(options.reporter, options);

  if (reporter === "json") return `${JSON.stringify(diagnosis, null, 2)}\n`;
  if (reporter === "markdown") return renderMarkdownReport(diagnosis);
  if (reporter === "html") return renderHtmlReport(diagnosis);
  if (reporter === "github-comment") return renderGitHubCommentReport(diagnosis);
  return renderTextReport(diagnosis);
}

export function normalizeReporter(reporter, options = {}) {
  if (reporter) return reporter;
  if (options.json) return "json";
  if (options.markdown) return "markdown";
  if (options.html) return "html";
  return "text";
}

export { renderGitHubCommentReport, renderHtmlReport, renderMarkdownReport, renderTextReport };
