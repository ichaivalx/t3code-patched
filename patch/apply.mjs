// Applies the one-line change from https://github.com/pingdotgg/t3code/pull/54356
// to an upstream checkout. Run from the upstream repository root.
import { readFileSync, writeFileSync } from "node:fs";

const file = "packages/provider-core/src/server/orchestrationInstructions.ts";
const before =
  "Every new delegate review or re-check is a new \\`delegate_task\\` (brief, findings, objections), never a \\`t3_thread_send\\`.";
const after =
  "Every new delegate review or re-check is a new \\`delegate_task\\` (brief, findings, objections), unless the user asks to keep the reviewer: then \\`t3_thread_send\\` to its \\`childThreadId\\`, even if it finished.";

const source = readFileSync(file, "utf8");

if (source.includes(after)) {
  console.log("Upstream already contains the change; nothing to patch.");
} else if (source.split(before).length === 2) {
  writeFileSync(file, source.replace(before, after));
  console.log("Patched reviewer reuse rule.");
} else {
  console.error(`The target sentence changed upstream; update ${import.meta.filename}.`);
  process.exit(1);
}
