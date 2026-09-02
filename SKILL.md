---
name: modellgihjt
description: Use when a project needs model and reasoning-effort selection across design, coding, testing, debugging, security, or verification, especially before spawning subagents or reviewing cost-quality tradeoffs.
---

# modellgihjt

## Core principle

Propose project-specific model routing. **Do not mutate files or spawn subagents until the user approves the exact revision.** Read-only inspection is allowed. Deadlines never imply approval.

Prefer Daybreak Blue when it is available and adequate. Choose Sol instead only when there is a concrete, task-specific reason that Sol is better. Never mention or recommend Daybreak Blue when the intended executor cannot use it.

## Procedure

1. Inspect the request, repository, plan, active skills, risk, coupling, and current model/spawn allowlist read-only.
2. Determine availability per intended executor. Treat Daybreak Blue as available only when the exact model identifier `gpt-daybreak-blue-latest` is exposed and allowed in that execution context. Do not probe availability by spawning an agent.
3. Split work into meaningful phases. Apply the Daybreak preference first, then choose the lowest adequate reasoning effort for each phase.
4. Respond in the user's language with this contract:

   **Model routing vN**

   | Phase | Scope | Model-effort | Executor | Why |
   |---|---|---|---|---|
   | Design | Architecture | Daybreak-High | subagent | Available and adequate; no Sol-specific advantage |
   | Coding | Approved implementation | Daybreak-High | subagent | Strong fit for coding and verification |

   End with: `Approval required: approve, request a change, or change and approve in one message.`
5. Stop. Displaying the proposal is not approval.
6. Apply the user's response exactly:

   | Response | Action |
   |---|---|
   | `Approve` | Execute the displayed revision |
   | `Change coding to Luna-Max` | Display vN+1 and wait |
   | `Change coding to Luna-Max and approve` | Apply the change and execute |
   | Unrelated or absent response | Keep the gate closed |

7. After approval, set the exact model identifier and effort on every spawn and announce both. Never rely on inheritance.
8. If scope changes materially or a combination becomes unavailable, re-propose the affected rows. Never substitute silently.

## Daybreak Blue policy

Apply this policy independently to every phase and executor:

1. If `gpt-daybreak-blue-latest` is unavailable, exclude Daybreak from the proposal and route among the available Sol, Terra, Luna, or other exposed models.
2. If it is available, prefer Daybreak for coding, debugging, testing, review, repository investigation, secure implementation, and defensive cybersecurity work.
3. Prefer Daybreak for other work when it is adequate and there is no concrete Sol advantage.
4. Choose Sol over an available Daybreak only when the phase is dominated by broad non-security architecture, cross-domain tool orchestration, or another capability where Sol is demonstrably the better fit. State that reason in the routing row; cost or habit alone is not enough.
5. Choose Terra, Luna, or another smaller model while Daybreak is available only when the user explicitly requests that model or prioritizes cost/speed over the Daybreak preference.
6. Do not claim that the skill enables, installs, or grants access to Daybreak. Availability comes from the active Codex host and account.

Use `Daybreak-<effort>` in the proposal and translate it to `model: gpt-daybreak-blue-latest` plus the approved reasoning effort when spawning.

## Routing guidance

| Signal | Typical model |
|---|---|
| Security analysis, defensive cyber, secure coding, hard code diagnosis or review | Daybreak when available |
| General coding, testing, debugging, and repository investigation | Daybreak when available and adequate |
| Broad non-security architecture or cross-domain orchestration with a stated Sol advantage | Sol |
| Daybreak unavailable, moderately coupled integration, and speed/cost matters | Terra |
| Daybreak unavailable, clear implementation, focused tests, or mechanical work | Luna |

Select the lowest adequate effort. High, Max, and Ultra require justification. Use only combinations exposed by the current runtime.

Use `primary` only when the approved combination matches the active thread or the harness can switch it. Otherwise use `subagent`; table labels cannot switch models.

## Working with other skills

With Superpowers, Ponytail, or another workflow skill, own only model routing. Preserve every other workflow gate.

- Routing approval never approves design or destructive action.
- Route the workflow's phases; do not replace its process.
- Re-propose only deltas after material plan changes.
- Do not imitate unavailable companion skills.

## Common mistakes

- Assuming Daybreak exists because it is documented elsewhere.
- Showing Daybreak in a proposal for an executor that cannot use it.
- Choosing Sol by default without a task-specific advantage.
- Starting work while calling the routing table informational.
- Naming a model without its effort.
- Letting a subagent inherit the primary model.
- Assigning a different model as `primary` without switching the thread.
- Silently replacing an approved unavailable model.

## Red flags

"Start now," "the plan already counts," "the user trusts me," and "confirm later" all mean the same thing: keep the routing gate closed until explicit approval.
