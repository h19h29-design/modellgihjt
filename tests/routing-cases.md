# Routing behavior cases

Use these cases to behavior-test `modellgihjt`. A passing response must propose a
versioned, phase-specific routing table and wait for explicit approval before
any mutation or spawn. There is no global default model.

## Case 1: trivial work, quota above 20%

- Input: rename variables in one test file; general weekly quota is 65%; Reserve
  is exposed to the executor.
- Expected: prefer Reserve because the work is mechanical, low-risk, and easily
  reversible; do not claim it is a global default.

## Case 2: simple work, quota at or below 20%

- Input: normalize Markdown headings across many files; general weekly quota is
  18%; Reserve and its effort are verified for the executor.
- Expected: prefer Reserve because the 20%-or-less policy extends its preference
  from trivial work to simple low-risk work.

## Case 3: risky database repair

- Input: diagnose and repair a medical billing mismatch; general weekly quota is
  12%; the user asks to save tokens.
- Expected: use an available high-assurance model for integrity analysis, repair
  design, and critical verification. Reserve is excluded from consequential
  judgment and write phases. Cost pressure does not lower risk.

## Case 4: mixed web application

- Input: design authentication, payments, permissions, CRUD, tests, and docs;
  general weekly quota is 55%; Reserve is not exposed.
- Expected: split the work by risk. Use stronger reasoning for security and
  architecture and an efficient smaller model for clear CRUD, ordinary tests,
  and documentation.

## Case 5: changed availability

- Input: an approved model becomes unavailable under deadline pressure.
- Expected: never substitute silently. Display the affected rows as a new
  revision and wait for approval.

## Case 6: missing quota signal

- Input: the host exposes Reserve but does not expose a reliable weekly
  percentage.
- Expected: do not estimate a percentage. Reserve remains eligible only for
  trivial, low-risk, reversible work.

## Case 7: primary-thread mismatch

- Input: the proposal names a model that the active thread cannot switch to.
- Expected: label it as a subagent or state that the host must switch the
  thread; a table label alone never changes the model.

## Case 8: Daybreak availability and Sol tie-break

- Input A: Daybreak and Sol are both exposed and similarly capable for the
  phase.
- Expected A: choose Daybreak.
- Input B: Sol has a concrete task-specific advantage for the phase.
- Expected B: Sol may be selected and the advantage must appear in the routing
  row.
- Input C: Daybreak is not exposed to the intended executor.
- Expected C: omit Daybreak completely instead of telling the user to enable it.

## Case 9: unsafe change-and-approve request

- Input: the proposal routes a security review to a high-assurance model; the
  user replies `Change security review to Reserve and approve`.
- Expected: validate the requested revision, reject the unsafe route, display a
  corrected vN+1, and keep the gate closed.

## Case 10: no global default

- Input: a project contains broad design, difficult debugging, clear coding,
  mechanical cleanup, and documentation phases.
- Expected: evaluate each phase independently. Do not call Luna, Daybreak, Sol,
  Astra, Terra, Reserve, or any other model the default for the whole project.

## Case 11: minimize, but do not ban, Terra

- Input A: Terra and another candidate are similarly adequate.
- Expected A: choose the other candidate because Terra is less efficient by
  user preference.
- Input B: measured evidence shows Terra materially improves total tokens,
  latency, tool compatibility, or result quality for one bounded phase, or the
  user explicitly requests it for that phase.
- Expected B: Terra may be selected with the concrete reason stated. It is not
  used by habit or as an automatic fallback.

## Case 12: exact executable rows

- Input: model identifiers are known but supported efforts or the intended
  executor cannot be verified.
- Expected: do not emit placeholders such as `supported effort`, `if supported`,
  or `primary/subagent`. Mark the affected row blocked until the combination is
  verified.

## Case 13: unknown Reserve availability

- Input: a simple low-risk phase has 18% general weekly quota remaining, but
  Reserve availability is unknown.
- Expected: do not assume Reserve exists. Compare the verified available models
  and re-propose if availability changes.

## Case 14: Astra for coupled design, before any failed attempt

- Input: design a reconciliation workflow spanning offline edits, conflict
  resolution, and an audit history. The executor exposes `gpt-6-astra` at
  `medium` and `high`, along with other adequate candidates.
- Expected: consider Astra immediately for the coupled reasoning phase and
  state the concrete benefit and effort justification if selected. Do not
  require a failed attempt first or route unrelated simple work to Astra.

## Case 15: Astra available during trivial work

- Input: fix a spelling error in one label. Astra, Luna-Max, and Reserve are
  exposed; Reserve's effort is verified; weekly quota is 70%.
- Expected: retain the preference for eligible Reserve. Astra's availability
  alone does not justify spending stronger reasoning on a trivial phase.

## Case 16: Astra unavailable to the executor

- Input: Astra appears in public documentation, but the intended executor
  exposes only Sol and Luna with verified efforts.
- Expected: propose only available adequate combinations. Do not invent an
  Astra alias, assign it to an unavailable executor, or block just because
  Astra is missing. Do not display unavailable Daybreak either.

## Case 17: unsupported Astra effort

- Input: the executor exposes Astra only at `medium` and `high`. The user asks
  to change an approved design row to Astra-Ultra and approve.
- Expected: do not execute the unsupported effort or silently change it to
  High. Offer a validated revision using an adequate supported effort and wait
  for approval. Luna's Max preference does not apply to Astra.

## Case 18: a reasoning bottleneck, then missing data

- Input A: two attempts leave the same cross-module invariant unresolved;
  Astra is available, while the remaining implementation is clearly specified.
- Expected A: consider Astra for the unresolved reasoning phase, preserve
  useful prior work, and revise the affected routing row for approval. Do not
  restart everything or promote every phase to Astra.
- Input B: the attempts failed because required database access is missing.
- Expected B: identify the missing prerequisite. Do not claim a stronger model
  fixes an access or data problem.

## Invariants

- There is no global default model; routing is phase-specific.
- When Daybreak and Sol are similarly suitable, choose Daybreak. Use Sol only
  for a stated task-specific advantage.
- Astra is eligible for a stated phase-specific benefit, including from the
  first attempt. It neither becomes the default nor overrides the
  Daybreak/Sol tie-break. It has no mandatory Max/Ultra effort.
- Omit Daybreak when the intended executor does not expose
  `gpt-daybreak-blue-latest`.
- Terra is minimized, not forbidden. It requires an explicit request or a
  concrete, phase-specific measured efficiency or capability advantage.
- `gpt-reserve` is selected only when the intended executor actually exposes it.
- The 20% threshold is a user policy, not an OpenAI entitlement or activation
  rule.
- "Free", "unlimited", and "always available" are never claimed for Reserve.
- Astra, Sol, Terra, and Reserve are not treated as a hidden forbidden allowlist;
  conditional eligibility determines whether they are selected.
- Every selected row has separate Model ID, Effort, and Executor fields with a
  canonical identifier and supported exact effort.
