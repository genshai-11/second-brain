---
name: second-brain-manager
description: >-
  Operating runbook for managing this Personal Brain OS: extracting core insights from
  conversations via the 3-Gate Filter, routing objects into memory/self/projects/ideas/diary,
  compiling the daily Morning Brief, and verifying Quartz + llms.txt builds. Use whenever
  capturing diary logs, extracting core memory, updating self/projects/ideas, or refreshing
  the Morning Brief. Don't use for unrelated application coding tasks outside second-brain.
---

# Second Brain Manager Runbook

## 1. Preflight
- Read `content/system/ontology.md` and `content/system/evaluation-rubric.md`.
- Read `content/memory/core-memory.md` to avoid duplicate entries and check whether a new observation promotes an existing `observed` item to `pattern` or `core`.

## 2. Workflow A — Conversation → Core Extraction
When a conversation surfaces a meaningful signal (limit/pattern, thinking model, principle, core problem, unbuilt idea, or project shift):
1. **Apply the 3-Gate Filter:**
   - *Gate 1 (Durability):* Useful 30+ days from now? If no, put it in `content/diary/YYYY-MM-DD.md` only.
   - *Gate 2 (Routing):* Pick the single target file from `content/system/ontology.md`.
   - *Gate 3 (Confidence):* Assign `observed` (1st time), `pattern` (≥ 2 occurrences with dates/links), or `core` (confirmed guiding truth → also add to `content/memory/core-memory.md`).
2. **Write concisely** using valid frontmatter (`title`, `description`, `object`, `stage`, `tags`) and connect at least 1 `[[wikilink]]`.
3. **Confirm briefly** with the owner what was captured and where (or propose first if uncertain).

## 3. Workflow B — Daily Diary & Idea/Project Capture
- **Diary:** Create or append `content/diary/YYYY-MM-DD.md` using `content/templates/daily-note.md` structure. Update `content/diary/index.md` if it's a new day.
- **Idea:** Create `content/ideas/<slug>.md` with `impact`, `effort`, `excitement` (1–5) and add a row to `content/ideas/index.md`.
- **Project:** Create or update `content/projects/<slug>.md` and reflect status in `content/projects/index.md`.

## 4. Workflow C — Morning Brief Refresh
Update `content/memory/morning-brief.md` so it can be read in **under 2 minutes** with exactly 4 sections:
1. **Who I'm Becoming** (1–2 lines from `self/identity.md`)
2. **Watch Out Today** (exactly 1 active limit + countermeasure from `self/limits-and-patterns.md`)
3. **Today's 1–3 Moves** (actionable `- [ ]` checkboxes pulled from `projects/` & `plans/`)
4. **Spark** (1 idea from `ideas/` or 1 principle from `memory/core-memory.md`)

## 5. Verify & Publish
1. Run `npm run build` in `second-brain/` and confirm zero parse errors + updated `public/llms.txt`.
2. Verify no YAML errors in `content/templates/` (quote any `{{date:...}}` or `{{title}}` tokens).
3. Commit and push (`git add -A && git commit -m "..." && git push`) when publishing.
