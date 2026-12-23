// Removes T3's default Review routing so the user's own instructions (AGENTS.md, CLAUDE.md, skills)
// decide whether a re-check reuses the reviewer and who fixes the findings.
// Run from the upstream repository root.
import { readFileSync, writeFileSync } from "node:fs";

const file = "packages/provider-core/src/server/orchestrationInstructions.ts";

const removals = [
  "- Start a new \\`delegate_task\\` by default for reviews and re-checks. Include the original brief, prior findings and objections.\n",
  "- User wants to keep working with a reviewer: \\`t3_thread_send\\` to the delegate's thread even after it ends. Native: the provider's follow-up tool, if any.\n",
  "Fix small findings yourself. ",
];

let source = readFileSync(file, "utf8");
for (const text of removals) {
  if (source.split(text).length !== 2) {
    console.error(`The review rules changed upstream ("${text.trim()}"); update ${import.meta.filename}.`);
    process.exit(1);
  }
  source = source.replace(text, "");
}
writeFileSync(file, source);
console.log("Removed the default review rules.");
