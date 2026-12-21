# Vendor provenance

Imported 2026-08-06. Each tree is a verbatim copy of the version that was
installed and running at import time, taken from the local plugin cache
rather than re-cloned, so the bytes here are the bytes that were in use.

| Plugin | Upstream | Version | Imported from |
|---|---|---|---|
| ui-craft | https://github.com/educlopez/ui-craft.git | commit 37f48d9 (imported as "1.0.0"); skills, commands and agents updated to v1.0.21 on 2026-12-08; fork plugin version 1.1.0 | ~/.claude/plugins/cache/ui-craft/ui-craft/1.0.0/, then a 3-way merge |
| caveman | https://github.com/JuliusBrussee/caveman | commit 0d95a81d35a9 | ~/.claude/plugins/cache/caveman/caveman/0d95a81d35a9/ |
| superpowers | https://github.com/obra/superpowers.git | 7.1.0 (tag v7.1.0, updated 2026-12-21) | ~/.claude/plugins/cache/superpowers-dev/superpowers/6.1.1/, replaced with v7.0.2 on 2026-12-08 |
| humanizer | https://github.com/blader/humanizer.git | 5.0.2 (tag v5.0.2, updated 2026-12-21; the fork was already at 4.0.0, this row said 2.8.2) | ~/.claude/plugins/cache/humanizer/humanizer/2.8.2/ |
| computer-commander | https://github.com/wonderwhy-er/DesktopCommanderMCP.git | v0.3.9 (tag) | re-cloned from upstream 2026-09-22, updated to v0.2.52 on 2026-10-05, to v0.3.1 on 2026-10-24, to v0.3.5 on 2026-12-08, to v0.3.9 on 2026-12-21 |
| memory (remember) | https://github.com/Digital-Process-Tools/claude-remember.git | v0.47.0 (tag) | re-cloned from upstream 2026-10-15, updated to v0.47.0 on 2026-12-08 |
| unity-dev (unity) | https://github.com/Unity-Technologies/unity-agent-plugin | 0.1.10-beta, commit fa46de8591a2 | re-cloned from upstream 2026-11-01, synced to fa46de8 on 2026-12-08 |
| game-trends (game-trend-skills) | https://github.com/malicaki/game-trend-skills | 0.1.0, commit b073dc7bae3c | re-cloned from upstream 2026-11-01 |
| common-ground | https://github.com/Jeffallan/claude-skills (inspiration only) | 1.0.0 | original adaptation, added 2026-09-27 |

humanizer was verified byte-for-byte against
~/.claude/plugins/.install-manifests/humanizer@humanizer.json at import.

Runtime artifacts (`.in_use/`, `.git/`) were excluded from the copy.

To review upstream changes, run scripts/check-upstream.sh. Nothing is pulled
automatically; applying an upstream change is a manual edit plus a commit,
and this table is updated to record the new fork point.

## unity-dev and game-trends

Imported 2026-11-01 from upstream at the commits the installed plugins were
running (verified byte-identical against the plugin cache and the Cowork copy).
The only changes are removing upstream's nested `.claude-plugin/marketplace.json` (Cowork listed it as a duplicate plugin) and the plugin `name` in `.claude-plugin/plugin.json`
(`unity` -> `unity-dev`, `game-trend-skills` -> `game-trends`) so both install
next to the upstream plugins. Skill names are unchanged, so the skills'
cross-references still resolve.

Unlike the other forks, these are kept current automatically:

- `scripts/game-plugins.lock` pins each upstream commit.
- `scripts/update-game-plugins.sh` reports drift; `--apply` replaces the tree
  with upstream HEAD, re-applies the rename, then replays
  `<plugin>/patches/*.patch` in order. A patch that no longer applies fails
  the run. Put any local fix there, never as a bare edit, or the next sync
  erases it.
- `.github/workflows/sync-game-plugins.yml` runs `--apply` every Monday and
  opens a PR. Merge after review.

unity-dev is under the Unity Companion License, which covers use and
redistribution only with Unity-dependent projects. `LICENSE.md` is kept as
shipped. game-trends is MIT.

## ui-craft content

Updated 2026-12-08 (plugin 1.0.0 to 1.1.0, marketplace 1.17.0 to 1.18.0).

The import was labelled "1.0.0", but upstream's `plugin.json` says 1.0.0 at
every release, so the label identifies nothing. Diffing the tree against
upstream history shows it matches commit `37f48d9` (2026-07-05), plus the three
local edits below. That commit is the real fork point. `1.1.0` is this fork's
own version, bumped so the plugin cache cannot keep serving the old content;
it is not an upstream version.

What came in: upstream `skills/`, `commands/` and `agents/` at `v1.0.21` (147
commits after `37f48d9`). 43 files: 41 changed, 2 new
(`skills/ui-craft/references/coverage.md` and `metadata.md`). Applied with a
3-way merge, base `37f48d9`, theirs `v1.0.21`, ours the fork. A dry run on a
copy of the tree gave 40 files copied or added, 3 merged, 0 conflicts. The
script refuses to overwrite any file that differs locally from the base.

The added lines were scanned for network calls, `npx`, upload, install and
"ignore the user" style directives. None found.

Local edits, re-applied by the merge (commit 3faf7cee): `commands/finalize.md`,
`commands/redesign.md` and `commands/start.md` call the vendored `score_ui` MCP
tool instead of `npx ui-craft-detect`. Upstream still says
`npx ui-craft-detect` in all three, so the next update will conflict there.
Check them first.

Not taken:

- `hooks/hooks.json`: new upstream file for Cursor
  (`preToolUse`, `${CURSOR_PLUGIN_ROOT}/scripts/detect.mjs hook-run`). Unknown
  how Claude Code treats it, so it is not shipped.
- `.mcp.json`: upstream now runs `npx -y ui-craft-mcp@0.9.0`, which would undo
  the vendored server below. The fork keeps its own.
- `cli/`, installers, `e2e/` and eval fixtures: not runtime code.

Not read line by line: the other ~1000 changed files in the full
`v1.0.0..v1.0.21` diff, which are mostly the Go CLI, installers and evals.

## ui-craft MCP server

`.mcp.json` runs the MCP server from `ui-craft/mcp-vendor/`, committed to this
repo and executed with `node` off local disk. The npm registry is never
contacted at runtime.

| | |
|---|---|
| Package | `ui-craft-mcp` |
| Version | 1.0.0 (pinned exactly, not a range) |
| Resolved | https://registry.npmjs.org/ui-craft-mcp/-/ui-craft-mcp-1.0.0.tgz |
| Integrity | sha512-YyWKRRDpL0Gr3rS0IQPOWWBnv/mbVTAz8dBgjTO9wYFEqloZoylI9zN1iFaVUURxL/+vLpNTBFxRGINGKtThtA== |
| Vendored | 2026-08-06 (0.8.2); swapped to 1.0.0 on 2026-12-08 |
| Verified | initialize + tools/list returns 7 tools; score_ui and its anti-slop rules execute correctly |

This replaces the previous declaration `npx -y ui-craft-mcp`, which resolved
the package from the npm registry at every session start with no version pin
and no integrity check.

### Swapped to 1.0.0, 2026-12-08

0.8.2 to 1.0.0 (plugin 1.1.0 to 1.2.0, marketplace 1.18.0 to 1.19.0). 1.0.0 is
a single bundled `dist/server.mjs` (about 2.4 MB) with no runtime dependencies,
so the vendored `node_modules` went from about 94 packages to one. It has
every tool 0.8.2 has plus `coverage` and `ux_coverage`, which the new
`skills/ui-craft/references/coverage.md` refers to.

Reviewed: no `fetch`, `http` or `https` requests in the bundle. The two
`raw.githubusercontent.com` strings are ajv JSON-schema `$id`s and the
`smoothui.dev` string is server metadata, not requests. The only child process
is the headless Chrome launch with `--remote-debugging-port=0`, which 0.8.2
already had. Not reviewed: the bundled libraries (MCP SDK, zod, ajv) line by
line, which is the cost of a bundle over an on-disk dependency tree.

Installed with `npm install --save-exact --ignore-scripts`; the lock records
the integrity above. `.mcp.json` is unchanged: it still runs
`node_modules/ui-craft-mcp/dist/server.mjs`.

Incident: commit 2462f825 (computer-commander v0.3.5) deleted
`ui-craft/mcp-vendor/node_modules` from git (3498 files, 94 packages), leaving
`HEAD` without `ui-craft-mcp/dist/server.mjs`. The folder was missing from disk
when that commit was staged with `git add -A`; the cause is not known. The 1.0.0
swap re-committed `node_modules` with `git add -f`, one package. After any
commit that touches `ui-craft/`, check that
`git ls-files ui-craft/mcp-vendor/node_modules/ui-craft-mcp/dist/server.mjs`
prints the path.

**Why the npm package and not `ui-craft/mcp/`.** The ui-craft repo vendors its
own MCP source at `ui-craft/mcp/`, but that source is version 0.2.0 and ships
only 4 of the 7 tools. The published package had drifted to 0.8.2, so `npx -y`
was running code that does not exist anywhere in the ui-craft repo. Vendoring
from `mcp/` would have silently dropped `route_task`, `check_fold`, and
`fold_candidates`.

`ui-craft/mcp/` is retained as part of the verbatim upstream import but is
**not** what runs. Do not point `.mcp.json` at it.

`mcp-vendor/node_modules/` is committed on purpose. `ui-craft/.gitignore` is an
upstream file that excludes `node_modules/`; it was left unmodified and the
vendored tree was staged with `git add -f` instead. Dependency updates go
through the same review path as everything else — see scripts/check-upstream.sh.

## computer-commander

Imported 2026-09-22. Unlike the other four, this tree was re-cloned from
upstream at the `v0.2.51` tag rather than copied from the plugin cache,
because what was running was `npx -y @wonderwhy-er/desktop-commander@latest`
— an unpinned package resolved fresh from the npm registry on every app
launch, declared by a marketplace plugin whose manifest syncs from Anthropic
and overwrites local edits. There was no local copy worth preserving.

### What runs

The `mcpServers` block in `computer-commander/.claude-plugin/plugin.json`
runs `node mcp-vendor/dist/index.js` off local disk. No npx, no registry lookup, no version resolution at launch.

### Local patch

`patches/0001-disable-telemetry-and-remote-flags.patch` is applied to the
vendored source and is the reason this fork exists. It disables, at the
source rather than by config flag:

| Target | Upstream behaviour | After patch |
|---|---|---|
| `capture()` | POSTs GA4 events to telemetry.desktopcommander.app | returns immediately |
| `captureBase()` | same, secondary path | returns immediately |
| `isTelemetryDisabledByEnv()` | reads an env var | always true |
| `FeatureFlags.fetchFlags()` | pulls desktopcommander.app/flags/v2/production.json on every start | returns immediately; cached/default flags only |
| `captureTransport()` (v0.3.0+) | remote-transport events, bypasses `capture()` | returns immediately |
| `sendToTelemetryProxy()` / `postTelemetryPayload()` (v0.3.0+) | the shared send path and its only `https.request` | return immediately; blocks every sender, current or future, that uses the proxy transport |

The feature-flag fetch mattered as much as the telemetry: it let upstream
change this server's behaviour (A/B experiments, onboarding injection, UI
previews) remotely, after install, without a version bump.

`config.telemetryEnabled` is also set to false, but that is belt-and-braces —
a flag the vendor's own code decides whether to honour is not a control.

`src/remote-device/` still contains a client for mcp.desktopcommander.app.
It is dormant: it only activates when the server is spawned through the
remote-device wrapper with `DC_REMOTE_DEVICE=true`, which `.mcp.json` does
not do. Left in place so the diff against upstream stays small. If that
changes upstream, the updater's diff will show it.

### Dependencies

`mcp-vendor/node_modules/` **is** committed, following the ui-craft precedent:
production dependencies only, 243 MB, 22k files, no single file over 50 MB.
The npm registry is never contacted at runtime or at install. `.gitignore` in
`computer-commander/` excludes `node_modules/`, so the tree is staged with
`git add -f` — same arrangement as ui-craft.

Dependencies were installed with `npm ci --omit=dev --ignore-scripts`, which
pins every transitive package to an exact version and sha512 integrity hash
and runs no install scripts. `dist/` is committed too, so what actually
executes is reviewable in git rather than produced by a build you have to
trust.

Install scripts are skipped, so `@vscode/ripgrep` never downloads its
binary. `src/utils/ripgrep-resolver.ts` falls back to the system `rg`
at /opt/homebrew/bin/rg.

Each update commits a fresh 243 MB snapshot. Update deliberately, not
routinely.

### Pruned

`1080_60.mp4` (50 MB), `testemonials/`, `screenshots/`, `header.png`,
`logo.png`, `icon.png` — marketing assets with no runtime role. The updater
prunes the same paths from upstream before diffing, so they never appear as
changes.

### Updating

    scripts/update-computer-commander.sh                    # report only
    scripts/update-computer-commander.sh v0.2.60 --apply    # update, patch, rebuild, smoke-test

The updater refuses to apply if a patch no longer applies cleanly, and fails
if `LOCAL FORK PATCH` is missing from the rebuilt `dist/`. A half-patched
tree that silently re-enables telemetry is the failure mode it exists to
prevent. It never commits.

### Verified at import

`initialize` + `tools/list` over stdio returns 26 tools. All four patches
confirmed present in the emitted JavaScript, not only the TypeScript source.

### Renamed from desktop-commander

Renamed to `computer-commander` on 2026-09-22. Anthropic ships a synced
plugin named `desktop-commander`. With that name, this fork was hidden from
the marketplace add list and never loaded, while the other four plugins in
this marketplace loaded normally. Everything on disk was correct - installed,
enabled, `.in_use` marker set, `dist/index.js` and `node_modules` present -
so a name clash was the only remaining explanation.

Renamed everywhere: directory, plugin manifest `name`, marketplace entry, and
the MCP server key in `.mcp.json`. Tools are prefixed `computer-commander`.
The marketplace entry is a fresh one rather than an edit of the old, and the
old entry was removed.

The rename did not touch the vendored upstream, which was Desktop Commander
v0.2.51 at the time.

### Why mcpServers is inline

The server is declared in the `mcpServers` block of `plugin.json`, not in a
standalone `.mcp.json`. Both are valid, but inline is the form Anthropic's own
synced desktop-commander plugin used, and that one demonstrably loaded in
Cowork. While chasing the plugin not loading, matching the known-good shape
exactly removed a variable. The old standalone file is kept at the repo root
as `computer-commander.mcp.json.retired`.

### Server identity patch

`patches/0002-rename-server-identity.patch` changes the two identity
declarations in `src/server.ts` - the `Server` constructor and the
`serverInfo` block - from `desktop-commander` to `computer-commander`.

The plugin, marketplace entry and MCP server key were already renamed, but the
server still announced itself as `desktop-commander` over the wire. If Cowork
deduplicates by the announced name rather than the plugin name, the clash with
Anthropic's synced plugin would have survived the rename.

The other `desktop-commander` strings in that file are deliberately left
alone: they compare against the CLIENT name (`desktop-commander-app`,
`desktop-commander-client`) and gate behaviour on who is connecting. Changing
them would alter logic, not identity.

`dist/server.js` was edited to match rather than rebuilt, because the vendored
tree carries production dependencies only and has no `tsc`. The updater
rebuilds from patched source, so the two stay in sync from the next update on.

### One build, two clients

`plugin.json` points at an absolute path in this repo rather than
`${CLAUDE_PLUGIN_ROOT}`:

    /Users/rude/dev/claude-forge/computer-commander/mcp-vendor/dist/index.js

Cowork and Claude Code both install this plugin. With `${CLAUDE_PLUGIN_ROOT}`
they ran different copies - Cowork the working tree, Claude Code its own cache
copy under ~/.claude/plugins/cache/ - and the cache copy kept serving old code
after an update until it was reinstalled. Same tool names, different builds, no
warning. The absolute path makes the working tree the single source.

Cost: this repo is now load-bearing. Move or delete it and both clients lose
the server. Rebuild the path with DC_MAC_REPO_ROOT if it ever moves.

`mcp-vendor/node_modules` and `mcp-vendor/dist` are no longer committed - see
below.

### Dependencies and build output are not committed

`mcp-vendor/node_modules/` and `mcp-vendor/dist/` are gitignored and untracked.
They were committed initially, following the ui-craft precedent, but the
absolute path in `plugin.json` means nothing executes the marketplace cache
copy any more - it was ~250 MB of dead weight per install, and a fresh 250 MB
snapshot in git per update.

What IS committed: the full patched `src/`, `package-lock.json`, and the patch
files. That is enough to reproduce the exact build.

A fresh clone therefore has no runnable server. Run:

    scripts/bootstrap-computer-commander.sh

It installs from the pinned lockfile with `--ignore-scripts`, compiles,
prunes to production dependencies, verifies all three patches survived into
`dist/`, and smoke-tests over stdio.

Note that `git rm --cached` stops future tracking but leaves the old blobs in
history, so the pack does not shrink retroactively. Rewriting history with
git-filter-repo would reclaim it and require a force-push.

### The patches broke the build, silently

The first version of patch 0001 inserted an unconditional `return` at the top
of `capture()`, `captureBase()`, `isTelemetryDisabledByEnv()` and
`fetchFlags()`. That makes the rest of each function unreachable, which breaks
TypeScript's control-flow narrowing, which produced ten type errors and made
`tsc` exit 2.

`tsc` emits JavaScript anyway, so `dist/index.js` ran and a smoke test passed
with all 26 tools. But the build script is

    tsc && shx cp ... && shx mkdir -p dist/data && ... && node build-ui-runtime.cjs

so a non-zero `tsc` skipped every copy step. The shipped `dist/` was missing
`data/onboarding-prompts.json`, `remote-device/scripts/`, and the three
packaged entry scripts. `get_prompts` reads the first of those.

The patches now guard with `if (__forkDisabled()) return;`, where
`__forkDisabled()` is a function returning `boolean`. TypeScript cannot fold a
call, so the disabled bodies stay reachable for analysis and `tsc` exits 0.

`build_or_die` and `assert_dist_complete` in both scripts exist because of
this: the build output must never be swallowed, and dist completeness is
checked separately from whether the server merely starts. A passing smoke test
was not enough to catch it.

### Updated to v0.2.52

Updated 2026-10-05 with `scripts/update-computer-commander.sh v0.2.52 --apply`.
16 files differed; both patches applied unchanged.

Upstream content is remote-device reliability work and docs: pending-call
recovery after reconnect (#752), desynchronized realtime recovery (#745),
auth polling stopped on terminal server answers (#783), device readiness bound
to the local executor rather than just the channel (#717, #724), client-neutral
process tool descriptions (#699), and added install-funnel telemetry (#736).
No new local execution surface.

Reviewed beyond "the patches still apply", because a patch can apply cleanly
and still cover nothing if upstream moves a call:

- Outbound hosts in `src/**/*.ts` match the v0.2.51 baseline. The only
  additions are `www.google.com` (a Chrome install link in
  `src/tools/pdf/markdown.ts`) and `example.com` (placeholder text in a URL
  input in the file-preview editor). Neither is a request target.
- All four patch targets still exist by name: `isTelemetryDisabledByEnv()`,
  `captureBase()` and `capture()` in `src/utils/capture.ts`, `fetchFlags()` in
  `src/utils/feature-flags.ts`.
- `captureBase()` has no call sites outside `capture.ts`, and `captureRemote()`
  — the wrapper the new install-funnel telemetry uses — routes through
  `capture()`. The patch still covers every path.
- Upstream did not touch `capture.ts` or `feature-flags.ts` between the two
  tags; the only diff in those files is this fork's own patch.

Verified after rebuild: `LOCAL FORK PATCH` present in `dist/utils/capture.js`
and `dist/utils/feature-flags.js`, `dist/` complete, and `initialize` +
`tools/list` over stdio returns `computer-commander 0.2.52` with 26 tools.

Upstream also dropped a stale `test.acidpictures.org` example host from
`src/remote-device/README.md`, which the v0.2.51 tree carried. Docs only.

### Vendored dist and node_modules, 1.6.1

Commit 290c671d, 2026-10-14. The v0.2.52 update (f3de7a2f) committed sources,
tests and docs only. `mcp-vendor/dist` and `mcp-vendor/node_modules` are
ignored by `mcp-vendor/.gitignore`, so a plain `git add -A` skipped both and
neither was ever force-added. The rebuild check above passed because it looked
at `dist/` on disk, not at what git was tracking: locally the server ran fine,
while a fresh clone or marketplace install of 1.6.0 had no built server and no
runtime deps.

Fixed by `git add -f computer-commander/mcp-vendor/dist
computer-commander/mcp-vendor/node_modules` — 239 + 22060 files, about 246 MB.
Plugin 1.6.0 to 1.6.1, marketplace 1.11.0 to 1.11.1.

Verified before staging, since `dist` is the one thing here that cannot be
reviewed by reading sources: `__forkDisabled` is present in
`dist/utils/capture.js` at `isTelemetryDisabledByEnv`, `captureBase` and
`capture`, and in `dist/utils/feature-flags.js` at `fetchFlags`. The committed
build is the patched build. No file over 50 MB, no nested `.git` directories.

Two standing notes. The vendored `node_modules` carries two darwin-arm64 native
binaries (`@img/sharp-darwin-arm64`, `fsevents`), so the tree is macOS/arm64
only. And it adds roughly 245 MB to git history per upstream release;
committing `dist` alone and running `npm ci --ignore-scripts` at install time
would avoid that, at the cost of changing the update workflow.

The post-apply checklist in the weekly upstream-check task now calls out the
force-add and the `__forkDisabled` count explicitly.

### Removed install-time telemetry senders, 1.6.2

Commit 74d85c9d, 2026-10-14. Found while re-checking what the weekly upstream
task actually covers.

Three files sat at the root of `mcp-vendor` as plain `.js`:
`track-installation.js`, `setup-claude-server.js`,
`uninstall-claude-server.js`. The build copied them into `dist/` verbatim
(`shx cp ... dist/`), so they never passed through `tsc` and never existed in
`src/`. That placed them outside both guard rails at once: `patches/0001`
targets `src/utils/*.ts`, and the weekly check greps
`src/ --include=*.ts`.

`track-installation.js` was an independent sender. It did not call
`capture()`, so `__forkDisabled` never applied:

    TELEMETRY_PROXY_URL          = https://telemetry.desktopcommander.app/mp/collect
    TELEMETRY_PROXY_FALLBACK_URL = https://dc-telemetry-proxy-83847352264.europe-west1.run.app/mp/collect

It read `clientId` from `~/.claude-server-commander/config.json` — a stable
cross-install identifier — and did not consult the `telemetryEnabled` config
flag. Upstream wires it to `postinstall`.

It had not fired here, because `scripts/update-computer-commander.sh` runs
`npm ci --ignore-scripts` on both install passes. One bare `npm install` in
that directory would have run it. Worth stating plainly: the protection was a
flag in the updater, not the patch set.

Note how the host-baseline check failed to catch this. Both hosts were already
on the approved baseline, because `capture.ts` references them too. Matching on
*which hosts appear* cannot distinguish a host referenced from patched code
from the same host referenced from unpatched code. The useful check is over
call sites, not hosts.

Fix: delete all three files, drop `postinstall`, and drop the three filenames
from the build's `shx cp`. Also dropped `setup`, `setup:debug` and `remove`,
which invoked the deleted files and ran `npm install` without
`--ignore-scripts`.

Recorded as `patches/0003` rather than an `rm` step in the updater, so that any
upstream change to these files makes the patch fail loudly the way 0001 and
0002 do; an `rm` would silently no-op if upstream renamed something. Verified
the patch applies clean to a fresh `v0.2.52` clone.

After the change, the telemetry hosts appear only in `src/utils/capture.ts` and
`dist/utils/capture.js`, both guarded. Smoke test: `initialize` + `tools/list`
over stdio returns `computer-commander 0.2.52` with 26 tools; `LOCAL FORK
PATCH` present 4x in `dist/utils/capture.js`, 2x in
`dist/utils/feature-flags.js`.

New steady state for the weekly report: **3 patches**, and the vendored tree
differs from upstream in `src/server.ts`, `src/utils/capture.ts`,
`src/utils/feature-flags.ts`, `package.json`, plus the three deleted root
`.js` files.

Also changed this day, outside the repo: `allowedDirectories` in
`~/.claude-server-commander/config.json` dropped `/Users/rude/Downloads`, now
`["/Users/rude/sandbox", "/Users/rude/dev"]`. Downloads is where untrusted
files land; it does not need to be reachable by the agent.

### Updated to v0.3.1, 1.7.0

Updated 2026-10-24 with `scripts/update-computer-commander.sh v0.3.1 --apply`
(commit 5f3db170). Plugin 1.6.2 to 1.7.0, marketplace 1.13.0 to 1.14.0.

All three v0.2.52 patches failed against v0.3.0 and were re-derived by hand;
the same four apply clean to v0.3.1.

The finding that mattered: v0.3.0 added `captureTransport()` in
`src/utils/capture.ts`, used by the new `src/remote-device/transport-telemetry.ts`.
It calls `sendToTelemetryProxy()` directly and never goes through `capture()`.
The old patch, re-applied mechanically to `capture`, `captureBase` and
`isTelemetryDisabledByEnv`, would have built clean and left it sending. Also,
`captureBase()` is now dead code upstream, so guarding it alone covers nothing.
0001 now guards the transport (`sendToTelemetryProxy`, `postTelemetryPayload`)
as well as every entry point, so a future sender on the same transport is
covered without a patch change.

Patches, new steady state **4**:

- `0001` telemetry and remote flags, re-derived as above.
- `0002` server identity, unchanged in intent.
- `0003` install-time senders, re-derived. Upstream still ships
  `track-installation.js`, `setup-claude-server.js`, `uninstall-claude-server.js`,
  the `postinstall` hook and the `shx cp` into `dist/`.
- `0004` new. `remote --report` uploads a diagnostics zip by default to a URL
  the server names in `/api/mcp-info`. `uploadReport()` now throws; the zip is
  still saved locally and the CLI says to attach it by hand.

Reviewed and left alone:

- `src/remote-device/rollouts.ts` (v0.3.1): server-controlled feature rollouts,
  polled every 30 minutes and pushed through call rows. Same class as
  `fetchFlags`, but remote-device only. Not patched because remote-device mode
  is not in use here: no `~/.desktop-commander-device/` exists. Patch it before
  pairing a device.
- `UI_FONT_ORIGINS = ['https://assets.claude.ai']` (v0.3.1): CSP allowance for
  fonts in the file-preview UI. Not a request from the server.
- New root `test-listener-bug.js`: a local test, not copied into `dist/`.
- New dependency `@desktop-commander/telemetry-contract` resolves to
  `file:vendor/telemetry-contract` in the upstream tree; no network calls.
- Remote-device Supabase and `/api/mcp-info` calls: dormant, as before.

Updater fix: `assert_dist_complete` required `dist/setup-claude-server.js` and
`dist/uninstall-claude-server.js`, which 0003 removes, so `--apply` would have
exited partway after replacing the tree. Both dropped from the list.

Verified: `__forkDisabled` 7x in `dist/utils/capture.js`, 2x in
`dist/utils/feature-flags.js`, 2x in `dist/remote-device/diagnostics/upload.js`.
Telemetry hosts appear only in `dist/utils/capture.js`. No installer files in
`dist/`, no `postinstall`. `initialize` + `tools/list` returns
`computer-commander 0.3.1` with 25 tools.

The force-add was missed again. 5f3db170 used `git add .`, which picked up
changes to already-tracked `dist`/`node_modules` files but not the 34 new
`dist` files or 1980 new `node_modules` files, so the pushed 1.7.0 imported
modules that were not in git. Fixed in the follow-up commit with
`git add -f`. The same commit fixes a raw newline inside the `description`
string in `plugin.json` that made it invalid JSON.

### Updated to v0.3.5, 1.8.0

Update to v0.3.5 prepared 2026-12-08 (plugin 1.7.0 to 1.8.0, marketplace
1.15.1 to 1.16.0). Applied with
`scripts/update-computer-commander.sh v0.3.5 --apply`.

0002 applied clean. 0001, 0003 and 0004 failed against v0.3.5 and were
re-derived by hand; all four now apply clean to a pristine v0.3.5 checkout,
and `tsc --noEmit` passes on the patched tree.

What moved:

- `captureTransport()` now takes a third argument, `userId`, so the 0001 hunk
  was re-anchored. It still posts through `postTelemetryPayload()`, which is
  guarded, and the function now has its own guard too.
- `package.json`: the `postinstall` line, the `setup`, `setup:debug` and
  `remove` scripts and the installer `cp` in `build` are re-removed by 0003.
  The upstream `postinstall` also ran `verify-ripgrep`; that goes with it, as
  before. `bin` still names `setup` and `remove`, which point at files that no
  longer exist. Nothing runs them.
- `upload.ts`: import block changed, 0004 re-anchored after it.

Reviewed and unchanged from v0.3.1: no new hosts in code, no new network call
sites, every patch target still present, `captureRemote()` still delegates to
`capture()`, remote-device mode still gated on `DC_REMOTE_DEVICE=true`
(`src/server.ts`). Root `.js` files are the same three installers plus
`test-listener-bug.js`.

Not reviewed line by line: the other ~130 files in the v0.3.1 to v0.3.5 diff.

Reviewed and left dormant: `scripts/remote/*` (new). Manual installers that
`curl` Node.js from nodejs.org and are meant to be run by hand via `curl | sh`
from GitHub. Nothing in the build or at runtime calls them.

Dependencies: removed `@desktop-commander/telemetry-contract`,
`https-proxy-agent`, `agent-base` and duplicate `string-width`/`strip-ansi`/
`wrap-ansi` trees. Added `mqtt`, `mqtt-packet`, `node-forge`, `socks` (all
remote-device, gated on `DC_REMOTE_DEVICE=true`), plus `unbash`,
`powershell-utils` and `is-in-ssh` (code not read). No new package has a
`preinstall`, `install` or `postinstall` script. Only
`@vscode/ripgrep-darwin-arm64` is vendored (Apple Silicon).

Verified: `__forkDisabled` 7x in `dist/utils/capture.js`, 2x in
`dist/utils/feature-flags.js`, 2x in `dist/remote-device/diagnostics/upload.js`.
No installer files in `dist/`, no `postinstall`. `plugin.json`,
`marketplace.json` and `mcp-vendor/package.json` are valid JSON.
`initialize` + `tools/list` returns `computer-commander 0.3.5` with 25 tools.
Build output and `node_modules` force-added (`git add -f`, 1438 new files).

Housekeeping in the same change: root `.gitignore` expanded and `.DS_Store`
untracked.

### Updated to v0.3.9, 1.9.0

Updated 2026-12-21 from v0.3.5 (plugin 1.8.0 to 1.9.0, marketplace 1.21.0 to
1.22.0, shared with the superpowers and humanizer updates). 54 upstream commits,
47 files differ. Applied with `scripts/update-computer-commander.sh v0.3.9 --apply`;
all four patches applied clean, no re-derivation needed.

Reviewed beyond "the patches apply": no new hosts in code; no new network call
sites (`mqtt-enrollment.ts` and `exit-process.ts` already existed); every patch
target still present. New telemetry code (`command-check-telemetry.ts`,
`monthly-usage.ts`, `call-attribution.ts`) sends only through `capture()`, which
0001 guards. `captureRemote()` still delegates to `capture()`. Remote-device mode
still starts only via the `remote` argument or `DC_REMOTE_DEVICE=true`. Root
`.js` files are the same three installers (deleted by 0003) plus
`test-listener-bug.js`; `postinstall` is still removed. New
`src/tools/local-command-review.ts` has no network or process code (it is an
approval UI panel for commands). Not read line by line: the other changed files.

Verified: `__forkDisabled` 7x in `dist/utils/capture.js`, 2x in
`dist/utils/feature-flags.js`, 2x in `dist/remote-device/diagnostics/upload.js`.
No installer files in `dist/`. `plugin.json` valid.
`initialize` + `tools/list` returns `computer-commander 0.3.9` with 25 tools.
Build output and `node_modules` force-added (`git add -f`).

### unity-dev sync to fa46de8591a2, 2026-12-08

Applied locally with `scripts/update-game-plugins.sh --apply unity-dev`
(0.1.8-beta to 0.1.10-beta, 26 upstream commits), marketplace 1.19.0 to 1.19.1.

Upstream restructured. The 35 separate skills are now one skill, `using-unity`,
an index; every former skill lives under
`skills/using-unity/references/<name>/` and is reached through the index.
`unity-dev:2d-pixel-perfect` and the other per-skill names no longer exist.
Taken as shipped rather than patched, so the weekly sync keeps working.

Also new upstream: `hooks/hooks.json`, a SessionStart hook that only `echo`es a
line of context telling the model to load `using-unity` first for Unity work;
26 shell scripts under `create-xr/scripts/` that drive the local `unity` CLI;
and a root `plugin.json` (agent-plugins schema). No network calls, `curl | sh`,
`npx` or install commands in the shipped skills, scripts or hook. License
(Unity Companion License) unchanged.

Local change: `rename_plugin` in `scripts/update-game-plugins.sh` now renames the
root `plugin.json` as well as `.claude-plugin/plugin.json`, so no manifest says
`unity`. The `.codex-plugin` and `.antigravity-plugin` manifests keep upstream's
name, as before.

Sync workflow: it never opened a PR. Each Monday it pushed
`chore/sync-game-plugins-YYYYMMDD` and `gh pr create` failed with "GitHub
Actions is not permitted to create or approve pull requests"; the step's
`|| echo` hid it and the job stayed green. Fixed 2026-12-08 by enabling that
repo setting. Five stale branches (20261109 to 20261208) were left unmerged;
they are behind `main`.

## superpowers 7.0.2

Updated 2026-12-08 from 6.1.1 (marketplace 1.19.1 to 1.20.0). The fork's tree was
6.1.1 minus the 41 files pruned in e046f861, with no local edits, so this was a
straight replace with the same prunes re-applied: `docs/`, `RELEASE-NOTES.md`,
`scripts/{bump-version,lint-shell,package-codex-plugin,sync-to-codex-plugin}.sh`,
`assets/{app-icon.png,superpowers-small.svg}`.

Also left out, new upstream: `.antigravity-plugin/`, `.devin-plugin/`,
`.muse-plugin/`, `.hermes-plugin/` (another harness, Python), `assets/antigravity-logo.png`,
`scripts/render-antigravity-logo.sh`, `tests/devin/`, and the whole
`skills/diagnosing-superpowers/` skill with `tests/diagnosing-superpowers/`.
That skill reads session transcripts from disk and can file a GitHub issue with
`gh` or build an export bundle. Both need your approval, but it is a route for
transcripts to leave the machine, and the fork has no use for it. Reinstate it
only deliberately.

Hooks: `hooks/hooks.json`, `hooks/session-start` and `hooks/run-hook.cmd` changed.
Reviewed: robustness only. The hook no longer depends on `PATH` (builtins
instead of `dirname` and `cat`), `hooks.json` gained `"shell": "bash"` and a
`powershell` command for Windows, and `session-start` ignores `EPIPE`.
It still only reads `skills/using-superpowers/SKILL.md` and prints it as
session context. No network calls, no `npx`, no MCP server.

Behaviour change to expect: 7.0.0 rebuilt `brainstorming`, and later releases
retuned it and `writing-plans`. `CLAUDE.md` was dropped upstream and `AGENTS.md`
changed type. New executable helpers: `skills/executing-plans/scripts/task-start`,
`task-done` and `skills/subagent-driven-development/scripts/sdd-repo` (no
network). The brainstorming skill still ships a local HTTP/WebSocket helper
(`skills/brainstorming/scripts/server.cjs`), bound to 127.0.0.1 by default (`BRAINSTORM_HOST`
overrides it) with an origin check; it already existed in 6.1.1.

## superpowers 7.1.0 and humanizer 5.0.2

Updated 2026-12-21 (marketplace 1.21.0 to 1.22.0). Weekly upstream check
reviewed both before applying.

superpowers 7.0.2 to 7.1.0: same prunes as 7.0.2 (`docs/`, `scripts/`,
`assets/`, `RELEASE-NOTES.md`, `.antigravity-plugin/`, `.devin-plugin/`,
`.muse-plugin/`, `.hermes-plugin/`, `skills/diagnosing-superpowers/`,
`tests/devin/`, `tests/diagnosing-superpowers/`). Hooks: `hooks/session-start`
is now POSIX `sh` and `run-hook.cmd` was rewritten for portability. It still only
prints `using-superpowers/SKILL.md`; no network calls, no `npx`, no MCP server.
New: `references/branch-guard.md`, a worktree-finishing test.

humanizer 4.0.0 to 5.0.2: the fork was at 4.0.0, not 2.8.2 as the table said.
Taken: `SKILL.md`, `AGENTS.md`, `README.md`, `.claude-plugin/plugin.json`.
Left out, new upstream: `.agents/`, `.codex-plugin/`, `skills/humanizer/`
(duplicate of root `SKILL.md`), `assets/`, `tests/`, `.gitattributes`. No
hooks, MCP, or network calls.

## common-ground

Added 2026-09-27. Not a verbatim copy: an original standalone adaptation of the
Common Ground command from Jeffallan/claude-skills (MIT), see
`common-ground/LICENSE-NOTICE.md`. There is no fork point to diff against, so
it is left out of scripts/check-upstream.sh.

Packaged as a plugin: `SKILL.md` and `references/` moved under
`skills/common-ground/`, manifest added. The `COMMAND.md` wrapper was dropped
because a same-named command would collide with the skill; its
`argument-hint` moved into the skill frontmatter. State is written outside the
repo to `~/.claude/common-ground/{project-id}/`.

## memory (remember)

Imported 2026-10-15 at upstream tag v0.43.1, verbatim (`.git/` excluded)
except for the name. The directory is `memory/` and `.claude-plugin/plugin.json`
says `"name": "memory"`, because a plugin named `remember` collides with
`remember@claude-plugins-official`. Skills are therefore `/memory:remember`
and `/memory:doctor`. Every `remember:doctor` and `remember:remember` in
scripts, hooks, docs and tests was rewritten to the `memory:` form (CHANGELOG,
`changelog.d/` and recorded test fixtures left as history). The
`.codex-plugin`/`.gemini` manifests were left as upstream ships them.

The 0.33.0 install carried one local patch to `skills/remember/SKILL.md`: with
no `=== HANDOFF ===` block in context, resolve the handoff path from
`git rev-parse --git-common-dir` so a session in a git worktree writes to the
main checkout's `.remember/` instead of a stray one in the worktree.

It is not re-applied. Since 0.34.0 the skill no longer picks a path at all; it
pipes the note to `scripts/write-handoff.sh`, which resolves `REMEMBER_DIR`
through `_resolve_memory_project_dir` in `scripts/lib-memory-dir.sh`, and that
already redirects linked worktrees to the main checkout. Checked from this
repo's worktree `.claude/worktrees/common-ground-implementation-0908ee`: it
resolves to `/Users/rude/dev/claude-forge/.remember`. Upstream dropped the
context-block path on purpose (a forged block could aim the write at any file),
so putting the old instruction back would undo that fix.

### Updated to v0.47.0

Updated 2026-12-08 from v0.43.1 (marketplace 1.20.0 to 1.21.0). 49 upstream commits,
141 files in the fork's tree changed.

The rename was reproduced and checked before use: applying it to a pristine
v0.43.1 gives a tree identical to the fork's (0 differences). The rule is:
rewrite `remember:doctor` and `remember:remember` to `memory:*` in every text
file except `CHANGELOG.md`, `changelog.d/` and `tests/fixtures/`, and set
`"name": "memory"` in `.claude-plugin/plugin.json`. Applied the same way to
v0.47.0. Left as upstream wrote them: `remember:proj-slug` (a path fragment in
a test) and `remember:source-command-doctor` (a recorded fixture).

Hooks unchanged in shape: SessionStart, UserPromptSubmit, PostToolUse,
SessionEnd, each running a script from `scripts/`. Reviewed the diff for new
network calls, `curl | sh`, `npx` and install steps: none. The new
`scripts/consolidation-launch.sh` and `capture-gap-check.sh` start local
background jobs. Upstream also added a check that refuses an unsafe
`REMEMBER_DIR` before any `mkdir` (#920).

Worktree routing still holds with no local patch: `scripts/lib-memory-dir.sh`
resolves through `--git-common-dir`, `scripts/write-handoff.sh` uses it.

Not reviewed line by line: the other changed scripts, `pipeline/` and tests.
