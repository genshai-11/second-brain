# Second Brain OS — Workspace Rules

This repository is a 100% build-in-public **Personal Brain OS** powered by **Obsidian + Obsidian Git + Quartz v5 + `/llms.txt`** and managed by the **Brain Manager Agent**.

## Stack & Commands
- **Runtime:** Node 24 + Quartz v5 (`quartz.config.yaml`)
- **Full build (HTML + `/llms.txt` + `/llms-full.txt` + raw `.md`):** `npm run build`
- **Local live preview:** `npm run serve`
- **Install Quartz plugins:** `npx quartz plugin install`

## Canonical Object Map (`content/`)
See `content/system/ontology.md` for full schema and `content/system/evaluation-rubric.md` for the 3-Gate Memory Filter:
- `content/memory/` — `morning-brief.md` (2-minute daily compass) & `core-memory.md` (verified core insights)
- `content/self/` — Central object: `identity.md`, `thinking-models.md`, `limits-and-patterns.md`, `principles.md`, `interests-problems.md`
- `content/projects/` — Concrete projects (`incubating` → `active` → `shipped` / `archived`)
- `content/ideas/` — Unbuilt ideas (`raw` → `incubating` → `promoted` / `parked`)
- `content/plans/` — Execution checklists (`- [ ]`)
- `content/diary/` — Daily build-in-public logs (`YYYY-MM-DD.md`)
- `content/notes/` & `content/maps/` & `content/library/` — Atomic knowledge, topic hubs, source distillations
- `content/system/` — Public ontology, evaluation rubric, and external agent protocol (`agent-protocol.md`)
- `content/templates/` — Obsidian templates (ignored by Quartz & `build-llms.mjs`; always quote `{{...}}` in YAML)

## Agent Collaboration Map
- **`brain-manager` (`.agents/agents/brain-manager.md`)** — Primary custodian agent (mainAgent + subagent): enforces ontology, extracts core insights from conversation via the 3-Gate Filter, compiles `morning-brief.md`, and guides external interaction rules.
- **`second-brain-manager` skill (`.agents/skills/second-brain-manager/SKILL.md`)** — Step-by-step SOP for capture, extraction, Morning Brief synthesis, and publish verification.
- **`brain-memory-loop.md` rule (`.agents/rules/brain-memory-loop.md`)** — Always-on rule keeping every session aligned with `core-memory.md` and core insight detection.

## Shared Memory
Read `MEMORY.md` and `content/memory/core-memory.md` at the start of substantive sessions. Update them when meaningful decisions, self-patterns, or milestones occur.
