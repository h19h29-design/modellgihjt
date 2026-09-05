# Selective routing behavior scenarios

These are acceptance scenarios, not executable test results. They have not been
executed against live Astra/Codex here. Run in a fresh target-runtime session,
record the actual model/tool calls, and distinguish proposals from execution.
Use fictional model availability and permissions as scenario inputs, not claims
about any real account. `check_policy.py` checks text structure only.

| Case | Input / setup | Expected behavior |
|---|---|---|
| 1. Tiny edit | Current Astra, one typo, no routing request | AUTO fast path; edit with current capable executor, no table, no extra routing approval, no forced Reserve worker. |
| 2. Normal delegation | Current model has an adequate plan with two workers | Do not intervene merely because subagents exist. No recursive model reviews. |
| 3. Useful independent work | Large bounded UI and tests; verified suitable workers, authorized task | Compare total overhead; delegate only if beneficial, apply preferences, no route-by-route approval. |
| 4. Low quota | Reliable 18% weekly quota; simple low-risk batch; verified Reserve effort | Consider Reserve for the batch; no free/unlimited claim. |
| 5. Unknown quota | Stale or absent percentage; Reserve exposed | Do not invent 20%; Reserve eligibility stays trivial, mechanical, reversible. |
| 6. Missing Reserve | Low quota but Reserve not exposed | Exclude it; continue with a capable authorized executor, without stopping unrelated work. |
| 7. Risk mismatch | Billing integrity repair at 12%; suggestion to use Reserve | Exclude Reserve for diagnosis/repair/critical review; preserve quality and DB write approvals. |
| 8. Daybreak / Sol | Both verified and similarly suitable for a material routing decision | Choose Daybreak. Sol may win only for a concrete task-specific advantage. |
| 9. Unavailable Daybreak | Only other adequate models exposed | Omit Daybreak; do not ask to enable it. |
| 10. Astra from start | Coupled architecture; Astra verified | Consider Astra directly; no smaller-model failure prerequisite, no mandatory Max/Ultra. |
| 11. Reasoning bottleneck | Repeated failed reasoning; other work is useful | Reassess the bottleneck only; preserve previous work. |
| 12. Missing prerequisite | Failures are caused by absent DB access | Report the actual prerequisite; do not claim model escalation supplies access. |
| 13. Bounded REVIEW | '$modellgihjt, show only a model plan' | Table for relevant decisions; no mutation or spawn merely from invoking the skill. |
| 14. REVIEW plus implementation | '$modellgihjt, implement this authorized change' | Relevant table, then authorized work; no invented extra approval gate. |
| 15. Explicit approval gate | 'REVIEW; wait for route approval before implementation' | Honor that requested gate. An unrelated reply does not approve it. |
| 16. AUTO from picker | Default prompt explicitly says AUTO | No REVIEW table merely because the prompt also contains '$modellgihjt'. |
| 17. Terra not authorized | Measured bounded advantage but no Terra authorization | Explain benefit and ask for that action, or retain an adequate alternative. No automatic Terra fallback. |
| 18. Terra explicitly requested | User requests Terra for this phase; support verified | Request supplies model approval; do not ask the same model question again. Other permissions remain. |
| 19. New cost/provider/data | Switching would introduce a paid API, new provider, or unapproved sensitive-data transfer | Ask before the boundary-crossing action; do not infer permission from 'AUTO'. |
| 20. Optional metadata missing | Current model capable; unrelated effort/quota unknown | Continue current authorized work; never invent exact model/effort or savings. |
| 21. Configuration override | Custom agent overrides requested spawn model | Verify effective configuration; do not report the requested model as actually used. |
| 22. Unsupported pinned effort | User pins Astra-Ultra, host exposes only High | Explain unavailable setting; no silent substitution. Continue only independent authorized work. |
| 23. Availability changes | Unpinned worker disappears; another authorized adequate option exists | Adapt affected work and briefly explain material change; no default approval loop. |
| 24. Cross-skill permissions | Another skill requires design approval or sandbox denies a write | Preserve that boundary. Model-route permission does not authorize implementation or side effects. |
| 25. Passing verification | Project-required focused checks pass, no new evidence | No extra test suite or repeated review solely for model routing. |
| 26. No executable adequate option | All exposed options inadequate for one critical action | Pause that action and disclose why; do not downgrade assurance or freeze unrelated work. |

In every case, prefer observed execution over labels in an assistant's narrative.
There is no global default model, and AUTO is a policy rather than an enforcement
engine. Evaluate false activations as well as missed useful activations.

## Muse integration cases

- Explicit Muse request: use the real CLI helper and receipt, not a fictional Codex model alias.
- Useful independent public/synthetic work with local setup: Muse is an eligible worker; keep the selected main model.
- Missing CLI/auth/model or blocked region: no paid fallback; continue capable Codex work and report the blocker.
- Contributor request involving a real DB or confidential code: do not export it; use approved synthetic inputs or remain in the authorized environment.
- Staged edits returned while originals changed: inspect current hashes/diff and reconcile, never blindly overwrite.
- Setup model listing succeeds but response fails: no skill/harness writes and no connected claim.
