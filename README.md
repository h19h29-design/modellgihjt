# modellgihjt

[한국어](README.ko.md)

`modellgihjt` is a Codex skill for proposing and approving phase-by-phase model and reasoning-effort routing before implementation begins.

## What changed

- Detects whether `gpt-daybreak-blue-latest` is available to the intended executor.
- Prefers Daybreak Blue when it is available and adequate.
- Uses Sol instead only when a concrete task-specific advantage is stated.
- Completely excludes Daybreak from routing when the current host or account does not expose it.
- Keeps the existing explicit approval gate and never silently substitutes models.

## Architecture

```text
Request + repository + active skills
                |
                v
      Read-only task analysis
                |
                v
 Model availability per executor
                |
       +--------+---------+
       |                  |
 Daybreak available   Daybreak unavailable
       |                  |
 Prefer Daybreak      Exclude Daybreak
 unless Sol is        and use available
 concretely better    Sol/Terra/Luna
       +---------+--------+
                 |
                 v
       Versioned routing proposal
                 |
          Explicit approval
                 |
                 v
 Exact model ID + effort on every spawn
```

The skill only proposes routing. It does not enable a model, change account entitlements, switch the current thread automatically, or authorize implementation and destructive actions.

## Routing priority

1. Inspect the actual model/spawn allowlist for the intended executor.
2. If `gpt-daybreak-blue-latest` is absent, omit it from the proposal.
3. If present, prefer it for coding, debugging, testing, review, repository investigation, secure implementation, and defensive cybersecurity.
4. Use Sol over an available Daybreak only for a stated, task-specific advantage such as broad non-security architecture or cross-domain orchestration.
5. Use Terra, Luna, or another smaller model while Daybreak is available only when the user explicitly requests it or prioritizes cost/speed. Otherwise use those models only when Daybreak is unavailable.

## Usage

Invoke the skill in Codex:

```text
Use $modellgihjt to inspect this project and propose model routing.
```

It returns a versioned proposal:

```text
Model routing v1

| Phase  | Scope                   | Model-effort  | Executor | Why |
|--------|-------------------------|---------------|----------|-----|
| Design | Architecture            | Daybreak-High | subagent | Available and adequate; no Sol-specific advantage |
| Coding | Approved implementation | Daybreak-High | subagent | Strong coding and verification fit |
```

Reply with one of these forms:

```text
Approve
Change coding to Luna-Max
Change coding to Luna-Max and approve
```

After approval, Daybreak is passed as the exact model identifier `gpt-daybreak-blue-latest` with the approved reasoning effort. If availability changes, the skill must issue a revised proposal instead of substituting silently.

## Availability behavior

When Daybreak is available, it is the default capable choice unless the proposal explains why Sol is better for that phase. When Daybreak is unavailable, it is not displayed as a candidate and no Daybreak-specific action is required from the user.

## Files

- `SKILL.md`: runtime routing and approval instructions
- `agents/openai.yaml`: Codex UI metadata and implicit invocation policy
- `assets/icon.svg`: skill icon
