---
title: "Plan: Launch Public Second Brain (v1)"
description: Action plan and checklist for launching and maintaining a human-and-agent-readable public second brain.
status: active
stage: budding
tags:
  - plans
  - second-brain
---

## Goal

Ship a fast, zero-maintenance public second brain where I can write daily logs, track plans/to-dos, and grow linked knowledge in Obsidian — published automatically for both humans and AI agents.

## Milestones

### Phase 1: Foundation
- [x] Define vault structure (`diary/`, `plans/`, `maps/`, `notes/`, `library/`)
- [x] Configure Quartz v5 with search, backlinks, graph, checkboxes, and RSS
- [x] Generate `/llms.txt`, `/llms-full.txt`, and raw `.md` files during build

### Phase 2: Daily Habit Setup (Obsidian)
- [ ] Open `second-brain/content/` as an Obsidian vault
- [ ] Enable Core Plugin **Daily notes** (folder: `diary`, template: `templates/daily-note`)
- [ ] Enable Core Plugin **Templates** (folder: `templates`)
- [ ] Install Community Plugin **Tasks** to aggregate `- [ ]` checkboxes across all plans and diary entries

### Phase 3: Go Live on the Internet
- [ ] Create a public GitHub repository and push this folder
- [ ] Set `baseUrl` in `quartz.config.yaml` to `<username>.github.io/<repo>` (or custom domain)
- [ ] Enable GitHub Pages (Source: **GitHub Actions**)
- [ ] Verify live site, RSS (`/index.xml`), and AI endpoints (`/llms.txt`)

## Linked Notes

- [[maps/second-brain-system]]
- [[notes/digital-garden-ethos]]
- [[notes/human-and-agent-brain]]
