# modellgihjt

[한국어](README.ko.md)

**Selective model guidance, not a mandatory routing gate.**
The default is quiet **AUTO**: preserve the user's current model and continue
ordinary authorized work. Intervene only when model selection can materially
improve completion quality, quota use, or total work. No global default model.

## Executable Muse connection

This version includes **Codex -> OpenCode CLI -> Muse Spark 1.3 -> result handoff**,
not only model-selection prose. On the actual Codex computer, from a reviewed
checkout, run `node scripts/setup.mjs` (Node 18+, OpenCode installation/access
required). Setup tests a synthetic Muse response FIRST, then updates the active
skill and a small managed user instruction block, with backups and local-change
checks. No main-model setting, other skills or global config.toml is changed.

Read [Muse setup and execution](references/muse.md) for exact commands, privacy,
paid-route authorization, file selection and result integration. Contributor data
may be used for training; only reviewed public/synthetic input is allowed. The
worker edits separate copies; the parent reviews, tests and integrates.

`node --test tests/muse.test.mjs tests/setup.test.mjs` uses a simulated provider.
Passing these offline tests is not proof of live Muse access or native Mac/Windows
compatibility. Updating GitHub does not automatically update a user computer.

## What changed

The former per-phase table-and-approval workflow is no longer mandatory.
Small tasks, adequate current execution, and sensible native delegation need no
routing table or additional routing approval. A missing optional model or quota
signal does not stop a capable current executor.

| Mode | Behavior |
|---|---|
| AUTO, including implicit invocation | Quiet fast path; selective guidance for material delegation, quota pressure, risk mismatch, or repeated reasoning failures. |
| REVIEW, explicit `$modellgihjt` unless AUTO is requested | Show relevant model/effort/executor decisions. A routing-only request does not authorize implementation. Wait only when the user requested route approval or another permission requires it. |

The picker default prompt explicitly selects AUTO. To see a table, ask for REVIEW.
Within previously authorized models, cost, data, and task scope, useful changes
can proceed autonomously. User-pinned model and effort choices remain binding.

## Preserved preferences

| Model | Policy |
|---|---|
| Astra | Respect current Astra execution; consider it for difficult coupled reasoning. No mandatory Max/Ultra or failure-first ladder. |
| Daybreak Blue / Sol | Actively consider Daybreak for coding and review; choose Daybreak on a suitability tie. Sol needs a concrete advantage. |
| Luna-Max | Candidate for clear, bounded work; use Max when supported. |
| Reserve | Verified, trivial low-risk work; at reliable weekly quota <=20%, also simple low-risk work. No risky integrity/security work. |
| Terra | Minimize, not ban; explicit task-specific request or user-approved measured benefit. No automatic fallback. |

Preferences do not force a handoff. Compare context transfer, retries, and review
as part of total completion work. Do not claim universal savings or free Reserve.

## Permissions and limits

Ask before unapproved Terra use, a new paid API commitment, a new provider, or
sensitive-data transfer beyond the approved boundary. Existing sandbox, design,
implementation, deployment, and destructive-action permissions remain intact.
This skill is instruction-only: it is not a background monitor or model-switching
service. Actual behavior depends on the host, available controls, and model.

Implicit selection remains enabled in `agents/openai.yaml`; its description is
narrowed rather than disabling automation entirely. Already loaded skill text or
an old local copy is not rewritten by updating this repository.

## Usage and updating

Ordinary work: ask Codex normally; no skill mention is required.

```text
Use $modellgihjt in AUTO mode and continue the authorized task.
```

```text
Use $modellgihjt REVIEW. Show a model plan only and wait for my approval.
```

Update the existing installation from this repository without creating duplicate
copies. Inspect local modifications before updating; do not overwrite them or
force-reset. Reload skills or start a new session after updating. This repository
change does not install updates on another computer.

## Architecture

[Bilingual architecture](assets/architecture-bilingual.svg)

```mermaid
flowchart TD
    A["Current task and selected model"] --> B{"Material routing value?"}
    B -->|No| C["Continue; no table or added approval"]
    B -->|Yes| D["Affected decision only; fit and total work"]
    D --> E["Verify executor; apply personal preferences"]
    E --> F{"New permission or requested gate?"}
    F -->|No| G["Continue authorized work"]
    F -->|Yes| H["Ask only for the affected action"]
    R["Explicit REVIEW"] --> T["Show relevant decisions; honor request scope"]
```

## Validation

```bash
python3 tests/check_policy.py
```

These are offline static contract checks, not executed model-behavior evaluations.
[Behavior scenarios](tests/routing-cases.md) cover AUTO/REVIEW, Astra, quota,
permissions, and failure cases; live scenarios still require the target runtime.
See [Astra guidance](references/astra.md) and [Reserve guidance](references/luna-reserve.md)
only when those decisions are relevant.
