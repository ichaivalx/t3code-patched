// Lets the user's own instructions (AGENTS.md, CLAUDE.md, skills) keep a delegated reviewer and send
// review fixes to the child that implemented them. Extends https://github.com/pingdotgg/t3code/pull/54356.
// Run from the upstream repository root.
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";

const file = "packages/provider-core/src/server/orchestrationInstructions.ts";

const upstream = [
  // Current upstream.
  "Every new delegate review or re-check is a new \\`delegate_task\\` (brief, findings, objections), never a \\`t3_thread_send\\`. Fix small review findings yourself; start no delegate for them.",
  // Upstream after #54356.
  "Every new delegate review or re-check is a new \\`delegate_task\\` (brief, findings, objections), unless the user asks to keep the reviewer: then \\`t3_thread_send\\` to its \\`childThreadId\\`, even if it finished. Fix small review findings yourself; start no delegate for them.",
];
const patched =
  "Every new delegate review or re-check is a new \\`delegate_task\\` (brief, findings, objections), unless the user, directly or in their instructions (AGENTS.md, CLAUDE.md, skills), asks to keep the reviewer: then \\`t3_thread_send\\` to its \\`childThreadId\\`, even if it finished. Fix small review findings yourself; start no delegate for them, unless those instructions send fixes to the child that implemented the change: then \\`t3_thread_send\\` them to it.";

const source = readFileSync(file, "utf8");
const match = upstream.find((sentence) => source.split(sentence).length === 2);

if (match === undefined) {
  console.error(`The review rule changed upstream; update ${import.meta.filename}.`);
  process.exit(1);
}
writeFileSync(file, source.replace(match, patched));
const merged = match === upstream[1];
console.log(`Patched review rule (upstream #54356 merged: ${merged}).`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `merged=${merged}\n`);
