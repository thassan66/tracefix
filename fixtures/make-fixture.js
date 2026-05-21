import AdmZip from "adm-zip";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const zip = new AdmZip();
const fixtureDir = dirname(fileURLToPath(import.meta.url));

zip.addFile(
  "trace.trace",
  Buffer.from(
    [
      JSON.stringify({
        type: "before",
        apiName: "locator.click",
        params: { selector: "button.submit" },
        startTime: 100,
        endTime: 120
      }),
      JSON.stringify({
        type: "after",
        apiName: "expect.toBeVisible",
        error: {
          message: "TimeoutError: locator('button.submit') waiting for element to be visible"
        },
        startTime: 121,
        endTime: 5121
      })
    ].join("\n"),
    "utf8"
  )
);

zip.addFile("resources/page-snapshot.html", Buffer.from("<button>Confirm</button>", "utf8"));
zip.writeZip(join(fixtureDir, "sample-trace.zip"));
