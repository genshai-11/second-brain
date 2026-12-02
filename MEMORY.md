# Second Brain — Shared Memory

## Overview & Current Goal
Unified Obsidian + Quartz v5 public second brain ("build in public") combining daily diary logs, plan/to-do tracking, and evergreen knowledge notes — serving both human readers (web UI, search, backlinks, graph, RSS) and AI agents (`/llms.txt`, `/llms-full.txt`, raw `.md` endpoints).

## Key Decisions
- **Platform:** Obsidian (local Markdown authoring + Daily Notes + Tasks plugins) + Quartz v5 (static site generator). Chosen over Notion so the public brain is fast, owned in plain Git/Markdown, and natively readable by external and local AI agents.
- **Sharing posture:** Public-by-default ("build in public") across `diary/`, `plans/`, `maps/`, `notes/`, and `library/`, with built-in escape hatches (`content/private/`, `draft: true`, `unlisted: true`, or `password:`).
- **AI layer:** Custom zero-extra-dependency script `scripts/build-llms.mjs` runs after `npx quartz build` to generate `public/llms.txt`, `public/llms-full.txt`, and mirrored raw `.md` files.

## Open Items / Next Steps
- Update `pageTitle` and `baseUrl` in `quartz.config.yaml` to the user's real name/domain.
- Open `second-brain/content/` in Obsidian and configure Daily Notes, Templates, and Tasks plugin.
- Push to a GitHub repository and enable GitHub Pages (Source: GitHub Actions).
