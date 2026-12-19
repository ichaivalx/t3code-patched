// Lets the user's own instructions (AGENTS.md, CLAUDE.md, skills) keep a delegated reviewer and send
// review fixes to the child that implemented them. Extends https://github.com/pingdotgg/t3code/pull/54356.
// Run from the upstream repository root.
import { readFileSync, writeFileSync } from "node:fs";

const file = "packages/provider-core/src/server/orchestrationInstructions.ts";

const replacements = [
  [
    "- If the user wants to keep working with a reviewer, continue",
    "- If the user, directly or in their instructions (AGENTS.md, CLAUDE.md, skills), wants to keep working with a reviewer, continue",
  ],
  [
    "- Fix small findings yourself. ",
    "- Fix small findings yourself, unless the user's instructions send review fixes to the child that implemented the change: then \\`t3_thread_send\\` them to it. ",
  ],
];

let source = readFileSync(file, "utf8");
for (const [from, to] of replacements) {
  if (source.split(from).length !== 2) {
    console.error(`The review rules changed upstream ("${from}"); update ${import.meta.filename}.`);
    process.exit(1);
  }
  source = source.replace(from, to);
}
writeFileSync(file, source);
console.log("Patched review rules.");
