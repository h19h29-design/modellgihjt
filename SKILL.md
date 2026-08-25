---
name: modellgihjt
description: Use when a project needs model and reasoning-effort selection across design, coding, testing, debugging, or verification, especially before spawning subagents or reviewing cost-quality tradeoffs.
---

# modellgihjt

## Core principle

Propose project-specific model routing. **Do not mutate files or spawn subagents until the user approves the exact revision.** Read-only inspection is allowed. Deadlines never imply approval.

## Procedure

1. Inspect the request, repository, plan, active skills, risk, coupling, and current spawn allowlist read-only.
2. Split work into meaningful phases. Choose the lowest-cost reliable model and effort for each.
3. Respond in the user's language with this contract:

   **Model routing vN**

   | Phase | Scope | Model-effort | Executor | Why |
   |---|---|---|---|---|
   | Design | Architecture | Sol-High | primary | Ambiguous judgment |
   | Coding | Approved implementation | Luna-High | subagent | Clear specification |

   End with: `Approval required: approve, request a change, or change and approve in one message.`
4. Stop. Displaying the proposal is not approval.
5. Apply the user's response exactly:

   | Response | Action |
   |---|---|
   | `Approve` | Execute the displayed revision |
   | `Change coding to Luna-Max` | Display vN+1 and wait |
   | `Change coding to Luna-Max and approve` | Apply the change and execute |
   | Unrelated or absent response | Keep the gate closed |

6. After approval, set the exact model and effort on every spawn and announce both. Never rely on inheritance.
7. If scope changes materially or a combination is unavailable, re-propose affected rows. Never substitute silently.

## Routing guidance

| Signal | Typical model |
|---|---|
| Ambiguous architecture, high risk, hard diagnosis, critical review | Sol |
| Moderately coupled integration and everyday tool use | Terra |
| Clear implementation, focused tests, mechanical work | Luna |

Select the lowest adequate effort. High and Max require justification. Luna-High is allowed but never fixed; Luna-Max suits clear plans that still need deep cross-file judgment.

Use only supported combinations. Translate `Luna-Max` into the exact model identifier and effort.

Use `primary` only when the approved combination matches the active thread or the harness can switch it. Otherwise use `subagent`; table labels cannot switch models.

## Working with other skills

With Superpowers, Ponytail, or another workflow skill, own only model routing. Preserve every other workflow gate.

- Routing approval never approves design or destructive action.
- Route the workflow's phases; do not replace its process.
- Re-propose only deltas after material plan changes.
- Do not imitate unavailable companion skills.

## Common mistakes

- Starting work while calling the routing table informational.
- Naming a model without its effort.
- Letting a subagent inherit the primary Sol model.
- Treating a routing edit as approval.
- Assigning a different model as `primary` without switching the thread.
- Hard-coding Luna-High for all coding.

## Red flags

“Start now,” “the plan already counts,” “the user trusts me,” and “confirm later” all mean the same thing: keep the routing gate closed until explicit approval.
