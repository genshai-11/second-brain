# Second Brain — Agent Instructions

This repository is a unified **Obsidian + Quartz v5** public second brain ("build in public") designed to be readable by both **humans** and **AI agents**.

## Structure
- `content/` — The Obsidian vault and single source of truth:
  - `content/index.md` — Front door / home page
  - `content/diary/` — Daily build-in-public logs (`YYYY-MM-DD.md`)
  - `content/plans/` — Active project plans and `- [ ]` to-do checklists
  - `content/maps/` — Maps of Content (MOCs) grouping notes by topic
  - `content/notes/` — Atomic concepts (`seedling` → `budding` → `evergreen`)
  - `content/library/` — Book, paper, video, and tool distillations
  - `content/templates/` — Obsidian templates (ignored by Quartz & `build-llms.mjs`)
  - `content/private/` — Optional private scratchpad (ignored by Quartz, Git, & `build-llms.mjs`)
- `quartz.config.yaml` — Site title, `baseUrl`, theme, and Quartz v5 plugins
- `scripts/build-llms.mjs` — Emits `public/llms.txt`, `public/llms-full.txt`, and raw `.md` mirrors

## Note Conventions
- Always include concise YAML frontmatter: `title`, `description` (1 sentence — powers hover previews and `/llms.txt`), `stage` (`seedling` | `budding` | `evergreen`), and `tags`.
- Use Obsidian `[[wikilinks]]` to connect notes, diary entries, plans, and maps.
- Never publish or leak anything inside `content/private/` or notes marked `draft: true`, `unlisted: true`, or `password: ...`.

## Commands
- Install Quartz plugins (if lockfile/config changed): `npx quartz plugin install`
- Full build (HTML + `/llms.txt` + `/llms-full.txt` + raw `.md`): `npm run build`
- Local live preview server: `npm run serve`
