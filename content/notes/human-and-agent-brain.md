---
title: "Designing a Second Brain for Humans and AI Agents"
description: How pairing a static digital garden with /llms.txt and raw Markdown endpoints serves both human readers and AI agents.
stage: budding
tags:
  - second-brain
  - ai-agents
  - llms-txt
---

A modern public second brain has **two audiences**:

1. **Humans** who explore visually through search, hover link previews, backlinks, tags, and an interactive graph.
2. **AI agents** (both your own local coding agents and external web agents) that need dense, structured context without HTML noise.

## How This Site Serves Both From One Source

Every note lives once as plain Markdown with minimal frontmatter (`title`, `description`, `stage`, `tags`):

- **Quartz** compiles the Markdown into a fast static site with search, backlinks, checkboxes, and RSS (`/index.xml`).
- **Build-time AI emitter** generates:
  - `/llms.txt` — A concise Markdown index listing every public page's title, stage, one-line description, and raw `.md` link.
  - `/llms-full.txt` — A single compiled Markdown bundle for full-context ingestion.
  - Raw `.md` files mirrored at each note's path so an agent can fetch any single note cleanly.

## Related

- [[notes/digital-garden-ethos]]
- [[maps/second-brain-system]]
- [[plans/launch-second-brain]]
