# Second Brain OS — Shared Memory

## Overview & Current Goal
100% build-in-public Personal Brain OS combining **Obsidian + Obsidian Git** (daily writing & auto-sync), **Quartz v5** (public web UI), **`/llms.txt` + raw `.md`** (external AI readability), and **Brain Manager Agent** (`.agents/agents/brain-manager.md` for ontology governance, conversation-to-memory extraction, and daily Morning Brief synthesis).

## Key Decisions
- **2026-12-02 — Writing UX:** Write daily diary, ideas, and notes in **Obsidian** (`second-brain/content/`) with **Obsidian Git** plugin auto-committing & pushing to GitHub, plus conversational capture via **Brain Manager Agent**.
- **2026-12-02 — Privacy Posture:** 100% build-in-public (including diary, personal limits, and thinking models) to enforce honesty and openness.
- **2026-12-02 — Brain OS Ontology:** Elevated from generic notes to first-class Objects (`memory/`, `self/`, `projects/`, `ideas/`, `plans/`, `diary/`, `notes/`, `library/`, `system/`) governed by a 3-Gate Memory Filter (`observed` → `pattern` → `core`).
- **2026-12-02 — Template YAML Gotcha:** Always quote Obsidian template variables like `date: "{{date:YYYY-MM-DD}}"` so Quartz's YAML parser never crashes on incremental file watching.

## Deployment & Live Links
- **GitHub Repo:** https://github.com/genshai-11/second-brain (`main` branch; upstream Quartz preserved as `upstream`)
- **Live Website:** https://genshai-11.github.io/second-brain/
- **AI Agent Endpoints:**
  - Protocol: https://genshai-11.github.io/second-brain/system/agent-protocol.md
  - Index: https://genshai-11.github.io/second-brain/llms.txt
  - Full Corpus: https://genshai-11.github.io/second-brain/llms-full.txt
- **RSS Feed:** https://genshai-11.github.io/second-brain/index.xml

## Open Items / Next Steps
- [ ] Run the 5-minute **Core v1 interview** to populate `content/self/*`, `content/projects/*`, `content/ideas/*`, `content/memory/core-memory.md`, and `content/memory/morning-brief.md` with real personal data.
- [ ] Configure Obsidian + **Obsidian Git** + **Tasks** plugins on `second-brain/content/`.
