# t3code-patched

Builds the official [T3 Code](https://github.com/pingdotgg/t3code) Nightly (Windows x64) with one extra change: T3's default Review routing is removed from the injected instructions, so the user's own instructions (said in the moment, or written in `AGENTS.md`, `CLAUDE.md`, or skills) decide it without competing with a built-in default. The removed lines are:

- "Start a new `delegate_task` by default for reviews and re-checks …" and the follow-up line that only keeps a reviewer when the user asks.
- "Fix small findings yourself."

This repo doesn't contain upstream source. Each build checks out the chosen official Nightly tag and removes those lines with [`patch/apply.mjs`](patch/apply.mjs). If upstream rewrites them, the build fails and the script needs updating.

The version number matches the corresponding official Nightly. Installs made with this build update from this repo's Releases. The installer is unsigned.

## Build

Every 30 minutes it checks whether upstream has released a new Nightly, and builds and publishes it automatically if so. Each new version is attempted only once automatically; if that attempt fails, it won't retry by itself.

To trigger manually: Actions → **Build patched nightly** → Run workflow. Leaving `tag` empty builds the latest official Nightly, and checking `force` rebuilds a version that has already been built.

```sh
gh workflow run build.yml -R ichaivalx/t3code-patched
```

## Back to the official build

Download the official installer from [pingdotgg/t3code Releases](https://github.com/pingdotgg/t3code/releases) and install it over this one. Updates then come from upstream again.
