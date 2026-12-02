---
trigger: always_on
description: Keep every session inside second-brain aligned with the Brain OS ontology, self-context, and 3-Gate Core Memory extraction loop.
---

# Brain OS Memory & Core Extraction Loop

When working inside `second-brain/`:

1. **Ground in the owner's core context:** Before giving strategic, personal, or project advice, consult `content/memory/core-memory.md`, `content/self/identity.md`, and `content/self/limits-and-patterns.md`.
2. **Follow the canonical Object Map (`content/system/ontology.md`):**
   - `content/memory/` — `morning-brief.md` & `core-memory.md`
   - `content/self/` — `identity.md`, `thinking-models.md`, `limits-and-patterns.md`, `principles.md`, `interests-problems.md`
   - `content/projects/` — concrete projects
   - `content/ideas/` — unbuilt ideas scored by impact/effort/excitement
   - `content/plans/`, `content/diary/`, `content/notes/`, `content/library/`, `content/system/`
3. **Core Insight Detection during chat:** Whenever the owner shares a durable self-insight, recurring limit, thinking model, working principle, core problem, or notable idea:
   - Evaluate it with the **3-Gate Filter** (`content/system/evaluation-rubric.md`).
   - Propose saving it (or save directly when asked) to the exact target Object with `observed` / `pattern` / `core` confidence and `[[wikilinks]]`, rather than letting insights vanish in chat history.
4. **Keep it clean & buildable:** Quote Obsidian template placeholders like `"{{date:YYYY-MM-DD}}"` in YAML frontmatter, and run `npm run build` after content edits to keep `public/llms.txt` in sync.
