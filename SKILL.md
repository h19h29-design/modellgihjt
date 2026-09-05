---
name: modellgihjt
description: Use when a project needs cost-aware model and reasoning-effort selection across planning, coding, testing, debugging, security, or verification, especially before spawning subagents.
---

# modellgihjt

## Core principle

Route each meaningful phase independently. There is no global default model.
Balance task fit, quality, risk, latency, and total token use; do not route by
habit. **Do not mutate files or spawn subagents until the user approves the
exact routing revision.** Read-only inspection is allowed.

## Routing contract

1. Inspect the request, repository, active skills, phase boundaries, risk,
   coupling, exposed model identifiers, supported efforts, and reliable quota
   signals.
2. For each phase, compare only models available to its intended executor. Use
   these policies. This table is not a restrictive allowlist: every exposed
   candidate remains eligible when its condition is met.

   | Candidate | Selection policy |
   |---|---|
   | `gpt-daybreak-blue-latest` | Prefer for coding, debugging, review, security, and difficult reasoning when available and adequate. When Daybreak and Sol are similarly suitable, choose Daybreak. |
   | `gpt-6-astra` | Consider for complex architecture, cross-domain reasoning, tightly coupled changes, difficult diagnosis, or consequential review when its reasoning or workflow fit is expected to improve quality or reduce total completion work. State the phase-specific benefit; do not select it solely because it is newer or more capable overall. |
   | `gpt-5.6-sol` | Select over available Daybreak only for a concrete, phase-specific advantage such as broader non-security architecture, cross-domain orchestration, or demonstrably better task fit. State the advantage in the routing row. |
   | `gpt-5.6-luna` | Strong efficiency candidate for clear implementation, focused tests, documentation, inventory, and bounded low/moderate-risk work. When selected, use Luna-Max by user preference if `max` is supported. |
   | `gpt-reserve` | Prefer for truly trivial, mechanical, low-risk work whenever the intended executor exposes the exact identifier and effort. At 20% or less general weekly quota, extend that preference to simple low-risk work. |
   | `gpt-5.6-terra` | Minimize. Select only when the user explicitly requests it for that phase or concrete, phase-specific measured evidence shows a material token, latency, compatibility, or quality advantage. Never use it by habit or as an automatic fallback. |

3. There is no fixed hierarchy across all work. Split mixed-risk work so each
   phase can use the best adequate model. If no exposed model is adequate for a
   phase, mark it `Blocked — no adequate available model` instead of silently
   lowering assurance.
4. Daybreak is available only when the intended executor exposes
   `gpt-daybreak-blue-latest`. If absent, omit it completely from that
   executor's proposal, including comparison notes; do not advertise it or ask
   the user to enable it. Apply the same availability check to Astra and every
   other candidate; documentation or access in another executor is not proof.
5. Choose the lowest adequate supported reasoning effort, except that Luna uses
   `max` when supported by user preference. High, XHigh, Max, and Ultra on other
   models require a phase-specific reason. Do not copy Luna's Max preference to
   Astra or assume that API and Codex effort options are interchangeable.
   Being the highest supported effort is not itself a reason to select it.
6. Before displaying a proposal, verify every row's exact model identifier,
   supported effort, and executor. A row must not contain placeholders such as
   `supported effort`, `if supported`, `primary/subagent`, or `this executor`.
   Use `primary` or `subagent` for Executor, identifying the target when needed.
   If the actual executor or any other field is unknown, write
   `Blocked — combination not verified` and explain what must be checked.
7. Reply in the user's language with a versioned table:

   **Model routing vN**

   | Phase | Scope | Model ID | Effort | Executor | Why |
   |---|---|---|---|---|---|
   | Inventory | Read-only file map | `gpt-5.6-luna` | `max` | subagent | Bounded work; efficient fit |
   | Design | Coupled subsystem invariants | `gpt-6-astra` | `high` | subagent | Multiple interacting constraints need sustained reasoning |
   | Security review | Auth and permissions | `gpt-daybreak-blue-latest` | `high` | subagent | Daybreak and Sol similarly adequate; Daybreak tie-break |

   End with the equivalent in the user's language of: `Approval required:
   approve, request a change, or change and approve in one message.`
8. Stop. A deadline, prior plan, or request to “start now” is not routing
   approval unless the user explicitly approves the displayed revision.
9. Validate every requested change and the final revision against phase risk,
   executor availability, supported effort, quota policy, and task fit. An
   invalid change keeps the gate closed: display a corrected vN+1 and wait.
10. Apply valid responses exactly:

   | Response | Action |
   |---|---|
   | `Approve` | Execute the displayed revision |
   | `Change coding to Luna-Max` | Display vN+1 and wait |
   | `Change coding to Luna-Max and approve` | Validate, apply, and execute only if the revised route is valid |
   | Unrelated or absent response | Keep the gate closed |

11. After approval, set the exact model identifier and reasoning effort on every
    spawn. Never rely on inheritance.
12. If scope, quota, availability, or supported effort changes, re-propose the
    affected rows. Never substitute silently.

## Reserve policy

Read [references/luna-reserve.md](references/luna-reserve.md) whenever Reserve
is considered.

- At any quota level, prefer available Reserve for truly trivial, mechanical,
  low-risk, easily reversible phases.
- At or below 20% remaining, extend Reserve preference to simple low-risk
  phases. Other phases still use the main phase comparison.
- If the percentage is missing or stale, do not estimate it; apply only the
  above-20% trivial-work rule.
- Never use Reserve for architecture, security, destructive actions, database
  integrity, migrations, ambiguous diagnosis, or critical final review.
- The 20% threshold is the user's conservation preference, not an OpenAI
  activation, entitlement, pricing, or availability rule.
- Put `gpt-reserve` in the Model ID column and its exact supported effort in the
  Effort column. If either cannot be verified, treat Reserve as unavailable.

## Preference rules that are not defaults

- Read [references/astra.md](references/astra.md) when considering Astra. It is
  an additional phase candidate, not a replacement for all existing models.
- Select Astra directly when the phase merits it; do not require other models
  to fail first. When an approved route stalls, reassess the cause before
  proposing Astra for just the reasoning bottleneck. Missing access, data, or
  tools is not fixed by changing models.
- Compare expected total completion work, including retries, handoffs, and
  verification. Do not assume Astra always uses more or fewer tokens, or turn
  API prices into unsupported claims about subscription quota consumption.
- Daybreak over Sol is a tie-break only. It does not make Daybreak the default
  for every phase or impose a ranking between Astra and Daybreak. Compare Astra
  on phase fit and efficiency; adding it does not relax the Daybreak/Sol rule.
- Luna-Max is a high-value efficiency choice, not the default for every phase.
- Avoiding Terra is a negative preference, not a ban. Concrete, phase-specific
  measured evidence or an explicit phase-specific request can justify it.
- When Daybreak is unavailable, compare the remaining exposed models normally.
  Do not pretend another model is Daybreak; block only when none is adequate.

Use `primary` only when the active thread already matches the approved model or
the host can switch it. Otherwise use `subagent`; a table label cannot switch a
model.

## Working with other skills

Own only model routing. Preserve every other workflow, authorization, design,
and destructive-action gate. Routing approval does not approve implementation
or side effects.

## Red flags

- “Luna/Daybreak/Astra is the default for everything.”
- “Astra always needs Max/Ultra or must review every phase.”
- “Sol and Daybreak are close, so either is fine.”
- “Daybreak is unavailable, but show it anyway.”
- “Use Terra as the automatic fallback.”
- “Astra, Sol, Terra, or Reserve is forbidden by a hidden allowlist.”
- “Reserve is free/unlimited/always available.”
- “The user said start now, so routing is approved.”

Any red flag keeps the routing gate closed until the proposal is corrected and
approved.
