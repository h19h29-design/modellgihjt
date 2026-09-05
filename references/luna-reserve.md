# Luna Reserve policy

Read this reference only when `gpt-reserve` is being considered.

## Facts the runtime must establish

Before proposing Reserve, confirm all of the following from the intended
executor's current UI, model list, status output, or allowlist:

1. The exact identifier `gpt-reserve` is selectable in that execution context.
2. The reasoning effort to be proposed is supported.
3. Any displayed Reserve balance is current enough to guide the proposal.

Do not probe availability by spawning an agent. Do not infer access from plan
type, another device, another executor, or a quota label by itself.

## Selection matrix

| General weekly quota | Phase risk | Reserve behavior |
|---|---|---|
| Above 20% | Trivial, mechanical, reversible | Preferred when exposed |
| Above 20% | Any other phase | Return to the main phase-by-phase comparison |
| 20% or below | Trivial or simple, low-risk | Preferred when exposed |
| 20% or below | Any more demanding phase | Return to the main phase-by-phase comparison |
| Unknown or stale | Trivial, mechanical, reversible | Preferred when exposed |
| Any value | Security, architecture, destructive action, DB integrity, migration, ambiguous diagnosis, critical final review | Never use Reserve |

If Reserve is unavailable, return to the main comparison instead of forcing a
specific fallback. If no remaining exposed model is adequate, mark the phase
blocked and request a revised route.

## Pricing and entitlement language

The skill does not establish that Reserve is free, unlimited, included in every
plan, or always available. Treat it as an account- and host-dependent pool shown
by the active product. The 20% threshold is a personal conservation rule, not a
provider rule for activating Reserve.
