---
name: modellgihjt
description: Use when model choice has material value for delegation, quota conservation, consequential risk, repeated reasoning failures, or an explicit model-routing or Muse/OpenCode delegation request. Not for ordinary coding merely because multiple phases or subagents exist.
---

# modellgihjt

A selective model-preference layer, not a workflow gate. There is no global default
model. Respect the user's current model and authorized work; optimize total
completion work, including context transfer, retries, handoffs, and verification.

## AUTO (default)

Use the context already available. Multiple phases or subagents alone are not a
trigger. When no material trigger below is present: **Return to the task** with
no routing table, no extra approval, and no routing announcement. Small edits and
already sensible allocations normally take this fast path. Do not scan the
repository, quota, or every model solely to justify doing nothing. Do not manufacture
delegation to use a cheaper model.

Intervene only when model choice could materially help:
- Substantial independent work could benefit from different models or less
  duplicated expensive reasoning; compare delegation overhead first.
- A reliable low-quota signal or an explicit conservation request matters.
- Consequential risk exposes a mismatch in the proposed model's suitability.
- Repeated reasoning failures justify reassessing the bottleneck, not missing
  access, tools, or data.
- The user explicitly requests model selection or allocation.

When triggered, inspect only the affected decision, apply the preferences below,
and use the existing executor's supported controls. Within already authorized
models, cost, data, and task scope, proceed without route-by-route approval.
Keep normal progress reporting; explain material rerouting briefly, not every
internal comparison. Adapt affected work when conditions change. A user-pinned
model or effort remains pinned for its specified scope; explain an unavailable
choice instead of quietly substituting it.

## REVIEW (on request)

An explicit `$modellgihjt` mention selects REVIEW unless the user requests AUTO.
Show a compact table only for relevant decisions:

| Scope | Model ID | Effort | Executor | Reason / status |
|---|---|---|---|---|

REVIEW changes visibility, not permission. A routing-only request does not
authorize implementation or spawning. If the user also authorizes work, continue
within that scope. If the user asks to approve the route first or requests
plan-only work, retain that requested gate. No universal approval ritual applies.

## Preferences when routing is worthwhile

| Candidate | Preference |
|---|---|
| `gpt-6-astra` | Keep a capable current Astra working. Consider it for coupled architecture, difficult diagnosis, and consequential reasoning; no required failure first, fixed rank, or mandatory Max/Ultra. Read [Astra guidance](references/astra.md) only when changing its role. |
| `gpt-daybreak-blue-latest` | Actively consider for coding, debugging, review, security, and difficult reasoning. Choose Daybreak when it and Sol are similarly suitable. |
| `gpt-5.6-sol` | Prefer over available Daybreak only for a concrete task-specific advantage. |
| `gpt-5.6-luna` | Efficient candidate for clear, bounded implementation, tests, and documentation. Use `max` when supported; do not copy this preference to other models. |
| `gpt-reserve` | Prefer for trivial, reversible, low-risk work when routing has net value; at reliable weekly quota <=20%, extend to simple low-risk work. Read [Reserve guidance](references/luna-reserve.md) when considering it. |
| Muse Spark 1.3 via OpenCode CLI | External worker for substantial independent public/synthetic implementation, tests or review. Follow [Muse execution](references/muse.md) when selected; not a Codex model alias. |
| `gpt-5.6-terra` | Minimize, not ban. Use only for an explicit task-specific request or a measured advantage approved by the user. Never an automatic fallback. |

These are preferences, not a universal hierarchy or a substitute for the host's
authorized model list. Omit unavailable candidates, including Daybreak, without
asking the user to enable them. Preserve adequate quality when conserving quota.

## Muse readiness

The bridge is `scripts/muse.mjs`; `scripts/setup.mjs` verifies a real synthetic
response before installing its local connection and Codex instruction block.
Read the Muse guide only when delegation is useful. Without a configured,
available connection, continue with Codex; never pretend the external model ran.

## Execution and permission boundaries

Before a deliberate model change or policy-directed spawn, verify the actual
executor, exact model ID, supported effort, and configuration overrides. Use the
lowest adequate supported effort except Luna's supported Max preference. Explicit
settings or verified inheritance are acceptable; never invent model switches or
claim inferred savings. Keep the current capable executor when only optional
routing metadata is missing. If no adequate executable option exists, pause only
the affected action and explain the real blocker.

Ask before Terra use not already authorized, a new paid API commitment, a new
provider, or a sensitive-data transfer outside the approved boundary. Existing
sandbox, implementation, deployment, and destructive-action approvals still
apply. This skill cannot grant tool access or override those approvals.

Own only model selection. Do not add planning gates, worker quotas, recursive
routing reviews, or extra test suites. Respect the project's verification scope.
A skill is guidance loaded by the host, not a background monitor or a guarantee
of automatic model switching. Report actual execution only when observable.
