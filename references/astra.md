# Astra in selective AUTO routing

Read when deciding whether to change Astra's role, not on every Astra task.
These are personal routing heuristics, not benchmark guarantees.

## Preserve useful autonomy

When the user has selected Astra and it is progressing adequately, keep the
current thread and its context. No model table, pre-spawn review, or approval is
needed merely because Astra is active. Let it handle a small edit directly.
For substantial independent work, consider delegation only when the expected
benefit exceeds instructions, context transfer, retries, and integration.
The same fast path applies to any adequate current model, not just Astra.

| Situation | Response |
|---|---|
| One label, small fix, or coherent coupled change | Keep current capable execution; do not manufacture a handoff. |
| Complex architecture or difficult cross-module reasoning | Consider Astra immediately when available; no requirement to fail on a smaller model first. |
| Independent, clearly specified implementation or tests | Compare suitable workers, including Luna-Max, only when delegation adds net value. |
| Repeated reasoning failures | Reassess only the bottleneck; retain useful work and evidence. |
| Missing access, data, or tools | Address the missing prerequisite; a stronger model does not supply it. |
| Current Astra is adequate but routing metadata is unavailable | Continue current authorized work; do not block to build a routing table. |

## Preserve model and effort boundaries

There is no global default or fixed Astra-versus-Daybreak ranking. The
Daybreak-over-Sol suitability tie-break still applies when comparing those two.
Do not impose Luna's Max preference on Astra or require Astra to review every
worker result. Choose the lowest adequate supported effort when a change is
needed, while respecting user-pinned settings.

Use `gpt-6-astra` only when the intended executor actually exposes it. Verify
model and effort using the host's controls and configuration. A custom agent
configuration may override spawn values; verified inheritance is also acceptable.
A proposed row does not change the active model. Do not invent aliases, effort
levels, or account access, and do not equate API prices with subscription quota.

In AUTO, an authorized unpinned change needs no new routing approval. Briefly
explain material rerouting. Honor a user-requested approval gate, new cost/data
boundaries, and existing side-effect permissions. In REVIEW, distinguish a
proposed route from observed execution.

## Host reference

The [official subagent configuration guide](https://developers.openai.com/codex/subagents/)
describes model selection, configuration precedence, and host controls. Check the
active executor rather than treating a documentation listing as account access.
