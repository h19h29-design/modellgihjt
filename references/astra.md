# Astra selection

Read this reference only when considering `gpt-6-astra`.

## Decide by the phase

Treat these as routing heuristics, not benchmark guarantees or a mandatory
model ladder:

| Situation | Routing decision |
|---|---|
| Ambiguous architecture with interacting constraints across several subsystems | Consider Astra directly and identify the reasoning benefit. Do not make another model fail first. |
| Difficult diagnosis or a consequential review spanning code, data, and business rules | Compare Astra with the other adequate available candidates; select it when its expected benefit justifies the total completion work. |
| Repeated attempts have left a specific reasoning problem unresolved | Check the evidence and failure cause, then propose Astra for that bottleneck if it is a better fit. Do not restart the entire task. |
| Clear implementation, focused tests, routine documentation | Keep Luna-Max and other efficient adequate candidates in contention; complexity elsewhere does not make this phase an Astra task. |
| Trivial work, or simple low-risk work with at most 20% weekly quota left | Preserve the existing Reserve eligibility and preference. |
| Astra is unavailable, its effort is unverified, or required access/data/tools are missing | Do not claim Astra can execute or repair the missing prerequisite. Compare verified adequate alternatives and disclose the actual blocker. |

Neither Astra nor Daybreak is a universal default. The Daybreak-over-Sol
tie-break still applies when those two are similarly suitable. Astra versus
Daybreak is decided separately on task fit, quality, risk, and expected total
work. Keep Terra's exceptional-use condition unchanged.

## Verify the executable combination

- Use the exact identifier `gpt-6-astra` only when the intended executor exposes
  it. Do not invent an `astra-latest`, `astra-pro`, or account entitlement.
- Select the lowest adequate effort supported by that executor. Explain higher
  effort using the unresolved constraints or risk, not the model's name.
- Do not inherit Luna-Max or apply a blanket Astra-Max/Ultra setting. An effort
  listed for an API endpoint does not establish support in a Codex host, and
  a host-only option does not establish API support.
- Record the exact Model ID, Effort, Executor, and benefit in the routing row.
  Replacing an approved model with Astra still requires a valid revised route
  and approval under the main routing contract.

## Source boundary

Checked on 2026-09-05: the [official Astra model page](https://developers.openai.com/api/docs/models/gpt-6-astra)
identifies `gpt-6-astra` for demanding reasoning and end-to-end work; the
[Codex model guide](https://learn.chatgpt.com/docs/models) lists the same
identifier. These pages establish model identity and general intended use,
not a measured advantage on this user's project or access in every account.
Recheck current executor support before proposing a route. Do not equate API
token prices with ChatGPT/Codex weekly quota weights or promise universal
token savings.
