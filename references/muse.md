# Muse Spark 1.3: executable Codex worker

Use only for a useful independent task or an explicit Muse request. Keep Codex's
current main model (including Astra). This is CLI delegation, not a hidden Codex
model switch. Do not load this guide for every coding task.

## One-time setup: connect first, then install policy

On the actual computer running Codex, inspect the existing OpenCode installation,
active modellgihjt copy and effective user AGENTS file. Node 18+ is required.
Install the official OpenCode CLI if absent using its current official guide;
`npm install -g opencode-ai` is one documented route. Do not buy a plan or change
network restrictions. Authentication, when needed, stays in OpenCode's local
`opencode auth login` / `/connect` flow; never paste keys into a chat or repository.

From a reviewed, current checkout of this repository:

```bash
node scripts/muse.mjs doctor
node scripts/setup.mjs
```

`doctor` checks the model list; it does NOT prove a successful inference call.
`setup` makes a synthetic, tool-free call and requires `MUSE_SMOKE_OK` before it
updates the skill, writes `muse.local.json`, and adds one small managed AUTO block
to the effective user AGENTS file. It leaves `config.toml`, the selected main
model, other skills, MCP servers and native context handling alone. It backs up
changed files, preserves unknown local modifications by stopping, and does not
remove duplicate installations. Use `--target` and `--agents-file` for reviewed
nonstandard locations. Reload skills/start a fresh session after installation.
This request authorizes non-sensitive Muse setup and use; it does not authorize
sending confidential project data or purchasing an API plan.

Default external route: `opencode/muse-spark-1.3-contributor-free`. It must appear
in the actual local model list. If absent or blocked by plan/region, continue
using Codex and report the precise blocker. Never substitute a different model.
For an already user-approved paid route, specify both its exact ID and approval:

```bash
node scripts/setup.mjs --model opencode-go/muse-spark-1.3-contributor --allow-paid
```

The other supported explicit paid route is `opencode/muse-spark-1.3`.
A free suffix is not a billing guarantee; verify provider pricing and spending
controls. The helper does not purchase plans, change limits or evade restrictions.

## Delegation contract

The parent prepares a short task file: goal, allowed change, invariants, acceptance
checks, and desired output. Only public or synthetic data already approved for
external use may be included. Review the task text too, not only source files.
Contributor prompts/responses may be used for training. Do not send actual DBs,
customer/payment data, institution documents, credentials, or confidential code.
`--data` records the parent's classification, not an automatic privacy guarantee.
A small secret/path filter is defense in depth, not a comprehensive data scanner.

Call the script using its actual installed absolute path. Example from the skill
checkout (adjust these example file paths to the current authorized task):

```bash
node scripts/muse.mjs run --task /path/to/reviewed-task.txt --root /path/to/project --file src/example.ts --data public --mode build
```

Repeat `--file` for each exact, reviewed source file. No directory-wide export or
Git history is sent. With no files, Muse may generate new code from a synthetic
specification. `--mode review` (default) denies edits; `build` permits edits only
through OpenCode's tools in its separate copied workspace. Shell execution,
web tools, outside-directory access, recursive subagents and skill loading are
denied. The parent runs tests on reviewed output; Muse must not claim it did so.

The helper starts a new OpenCode process/session with an isolated HOME/config
and explicit selected-provider credentials only. It pins the worker model and
`small_model` to the same requested route, disables sharing, and does not inherit
project plugins or instructions. Supply necessary non-sensitive project rules
in the task. It uses no `--auto`, shell interpolation, existing-session guessing,
automatic retry, paid fallback, push, merge or deployment.

## Result and integration

The command returns JSON with `ok`, `runDir`, `text`, and a receipt. Results live
in a unique local temporary directory: `work/`, `response.md`, `receipt.json`, and
`error.txt` on failure. The receipt records requested model, source hashes, status,
session ID when emitted, timestamps, and a computed created/modified/deleted file list. `liveProviderAttested:false` explicitly
means the wrapper does not independently attest the provider's internal model.
A zero process exit without a terminal event and answer is not success.

Codex may run this bounded command alongside independent native work when its
host supports concurrent commands. There is no daemon or promise of unattended
background completion. Start with one Muse worker. Do not edit the same original
files in parallel. Before copying output back, compare source hashes/current
changes, inspect all generated code, and apply only the assigned change. Resolve
conflicts rather than overwriting. Run the relevant focused tests and integration
smoke; do not repeat the entire suite solely because another model participated.

OpenCode permissions are NOT an OS security sandbox. Do not run untrusted
executables/plugins or export sensitive inputs. Use an OS/container sandbox when
strong isolation is required. Temporary results are local and not auto-deleted;
review retention and remove your own completed run directories when appropriate.

## Evidence and sources (checked 2026-09-05)

The offline automated tests exercise subprocess wiring with a simulated provider,
input limits, permissions/configuration, parsing, timeout and setup ordering.
They do not prove live Muse access or native macOS/Windows execution. The chat
build environment has no user-PC shell, OpenCode binary or working outbound DNS;
real installation/authentication and smoke verification must run on the user PC.

- [OpenCode CLI](https://opencode.ai/docs/cli/): run, models, auth, JSON output.
- [OpenCode config](https://opencode.ai/docs/config/): model, small_model, inline overrides.
- [OpenCode permissions](https://opencode.ai/docs/permissions/): deny and external_directory.
- [Current official Zen source](https://github.com/anomalyco/opencode/blob/dev/packages/web/src/content/docs/zen.mdx): Muse route names, free offering and Contributor privacy. Some rendered pages/indexes are stale; local availability still wins.
- [Codex skills](https://developers.openai.com/codex/skills/): discovery and implicit invocation.
