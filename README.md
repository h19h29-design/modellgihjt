# modellgihjt

[한국어](README.ko.md)

`modellgihjt` is a Codex skill that proposes model and reasoning-effort routing
for each phase and waits for user approval before implementation. It has no
global default model; quality, risk, latency, and total token use are compared
per phase.

## Model selection principles

| Model | Selection policy |
|---|---|
| Daybreak Blue | Use actively for coding, debugging, review, security, and difficult reasoning. When it and Sol are similarly suitable, choose Daybreak. Omit it completely when the intended executor does not support it. |
| Astra (`gpt-6-astra`) | Consider for complex architecture, interacting constraints, difficult diagnosis, and consequential review when there is a phase-specific quality or completion-efficiency benefit. Verify availability and effort; do not make it the default or always use Max. |
| Sol | Select over available Daybreak only when a concrete phase-specific advantage is stated. |
| Luna-Max | An efficiency candidate for clear implementation, focused tests, documentation, and inventory. When Luna is selected, use Max if supported. |
| Reserve | When exposed, prefer it for trivial low-risk work. At 20% or less general weekly quota, extend that preference to simple low-risk work. |
| Terra | Minimize rather than ban. Select only for an explicit phase-specific request or measured efficiency, compatibility, or quality advantage. |

Daybreak preference is not a global default; it is the tie-break between
similarly suitable Daybreak and Sol choices. Mixed work is split so different
phases can use different models. If no available model is adequate, the phase is
blocked instead of silently lowering assurance.

Astra can be chosen from the start when the phase merits it; other models do
not have to fail first. If a task stalls, consider changing only the reasoning
bottleneck after checking the cause. Compare total completion work, including
retries and handoffs, without assuming that Astra always costs or consumes more
or less. See [Astra selection](references/astra.md) for the criteria and sources.
The Daybreak/Sol tie-break remains unchanged; it does not rank Astra against
Daybreak. Astra's effort is selected independently of Luna's Max preference.

## Architecture

[Korean / English architecture image](assets/architecture-bilingual.svg)

```mermaid
flowchart TD
    A["Request · repository · executor"] --> B["Split work into phases"]
    B --> C["Verify models · efforts · quota"]
    C --> D["Compare phase fit · risk · total tokens"]
    D --> E["Astra: phase-specific benefit"]
    D --> F["Daybreak / Sol: Daybreak on a tie"]
    D --> G["Luna-Max / Reserve: bounded work"]
    D --> H["Terra: evidence or explicit request"]
    E --> N["Select adequate model and effort"]
    F --> N
    G --> N
    H --> N
    N --> O{"Adequate model available?"}
    O -->|"Yes"| P["Model routing vN"]
    O -->|"No"| X["Block the phase"]
    P --> Q{"User approval"}
    Q -->|"Approve"| R["Execute exact model ID + effort"]
    Q -->|"Change"| B
```

## Reserve savings mode

- At any quota level, prefer an available Reserve for trivial, mechanical,
  easily reversible work.
- At or below 20%, extend Reserve preference to simple, low-risk phases.
- Never estimate a missing quota percentage.
- Never use Reserve for security, architecture, destructive actions, database
  integrity, migrations, ambiguous diagnosis, or critical final review.
- The 20% threshold is a personal conservation policy, not an OpenAI
  activation, pricing, or entitlement rule.

This repository does not claim that Reserve is free, unlimited, or always
available.

## Usage

```text
Use $modellgihjt to inspect this project and propose model routing.
```

The skill displays a versioned table and waits for approval. It does not mutate
files or spawn subagents before approval. If model availability, quota, or scope
changes, it proposes a new revision instead of silently substituting a model.
The table separates the canonical model ID, exact effort, and executor instead
of using an alias.

## Files

- `SKILL.md`: model routing and approval rules
- `references/astra.md`: Astra selection, availability, effort, and sources
- `references/luna-reserve.md`: Reserve availability, quota, and risk rules
- `tests/routing-cases.md`: behavioral regression cases
- `agents/openai.yaml`: Codex UI metadata and implicit invocation policy
- `assets/icon.svg`: skill icon
- `assets/architecture-bilingual.svg`: Korean and English architecture image
