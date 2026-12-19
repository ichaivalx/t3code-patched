# t3code-patched

Builds the official [T3 Code](https://github.com/pingdotgg/t3code) Nightly (Windows x64) with one extra change: the user's instructions (said in the moment, or written in `AGENTS.md`, `CLAUDE.md`, or skills) can override two of T3's Review rules:

- A re-check goes back to the original reviewer (`t3_thread_send` to its `childThreadId`) instead of opening a fresh `delegate_task`. Upstream [pingdotgg/t3code#54356](https://github.com/pingdotgg/t3code/pull/54356) only honors this when the user asks directly.
- Review findings go back to the subagent that did the implementation instead of the main thread fixing small ones itself.

This repo doesn't contain upstream source. Each build checks out the chosen official Nightly tag and rewrites those two Review rules with [`patch/apply.mjs`](patch/apply.mjs). If upstream rewrites them, the build fails and the script needs updating.

The version number matches the corresponding official Nightly. Installs made with this build update from this repo's Releases. The installer is unsigned.

## Build

Every 30 minutes it checks whether upstream has released a new Nightly, and builds and publishes it automatically if so. Each new version is attempted only once automatically; if that attempt fails, it won't retry by itself.

To trigger manually: Actions → **Build patched nightly** → Run workflow. Leaving `tag` empty builds the latest official Nightly, and checking `force` rebuilds a version that has already been built.

```sh
gh workflow run build.yml -R ichaivalx/t3code-patched
```

## Back to the official build

Download the official installer from [pingdotgg/t3code Releases](https://github.com/pingdotgg/t3code/releases) and install it over this one. Updates then come from upstream again.
