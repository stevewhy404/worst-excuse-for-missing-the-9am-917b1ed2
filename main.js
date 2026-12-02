// Worst Excuse for Missing the 9AM Standup
// Writes one deadpan Slack sentence to /output/entry.txt.
// Harness: program/v1, node22. No network, no input files.
const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "Sorry I missed standup — the office printer jammed on page one of the agenda and I spent the next forty minutes negotiating with it instead of joining the call.";

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
