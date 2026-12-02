import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import YAML from "yaml"

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, "content")
const PUBLIC_DIR = path.join(ROOT, "public")
const CONFIG_PATH = path.join(ROOT, "quartz.config.yaml")

function loadConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    return { pageTitle: "Second Brain", baseUrl: "example.com", ignorePatterns: ["private", "templates", ".obsidian"] }
  }
  const parsed = YAML.parse(fs.readFileSync(CONFIG_PATH, "utf8")) ?? {}
  const cfg = parsed.configuration ?? {}
  return {
    pageTitle: cfg.pageTitle ?? "Second Brain",
    baseUrl: String(cfg.baseUrl ?? "example.com").replace(/^https?:\/\//, "").replace(/\/+$/, ""),
    ignorePatterns: Array.isArray(cfg.ignorePatterns) ? cfg.ignorePatterns : ["private", "templates", ".obsidian"],
  }
}

function walkMarkdown(dir, ignoreSet, relBase = "") {
  const results = []
  if (!fs.existsSync(dir)) return results

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ignoreSet.has(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    const relPath = relBase ? `${relBase}/${entry.name}` : entry.name

    if (entry.isDirectory()) {
      results.push(...walkMarkdown(fullPath, ignoreSet, relPath))
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push({ fullPath, relPath })
    }
  }
  return results
}

function firstMeaningfulLine(markdown) {
  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith("#") || line.startsWith("---") || line.startsWith("```")) continue
    return line.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2").replace(/\[\[([^\]]+)\]\]/g, "$1").slice(0, 160)
  }
  return ""
}

function titleFromPath(relPath) {
  const base = path.basename(relPath, ".md")
  return base === "index" ? path.dirname(relPath) : base
}

function sectionFor(relPath) {
  if (relPath === "index.md") return "Home"
  const top = relPath.split("/")[0]
  switch (top) {
    case "plans":
      return "Plans & To-Dos"
    case "maps":
      return "Maps of Content"
    case "notes":
      return "Evergreen Notes"
    case "diary":
      return "Daily Diary"
    case "library":
      return "Library"
    default:
      return "Other Notes"
  }
}

const SECTION_ORDER = [
  "Home",
  "Plans & To-Dos",
  "Maps of Content",
  "Evergreen Notes",
  "Daily Diary",
  "Library",
  "Other Notes",
]

function main() {
  const { pageTitle, baseUrl, ignorePatterns } = loadConfig()
  const ignoreSet = new Set(ignorePatterns.map((p) => String(p).replace(/^\/+|\/+$/g, "")))
  const baseOrigin = `https://${baseUrl}`

  fs.mkdirSync(PUBLIC_DIR, { recursive: true })

  const files = walkMarkdown(CONTENT_DIR, ignoreSet)
  const notes = []

  for (const { fullPath, relPath } of files) {
    const raw = fs.readFileSync(fullPath, "utf8")
    const parsed = matter(raw)
    const data = parsed.data ?? {}

    if (data.draft === true || data.unlisted === true || data.password) continue

    const title = String(data.title ?? titleFromPath(relPath)).trim()
    const description = String(data.description ?? firstMeaningfulLine(parsed.content)).trim()
    const stage = data.stage ? String(data.stage).trim() : ""
    const status = data.status ? String(data.status).trim() : ""
    const tags = Array.isArray(data.tags) ? data.tags.map(String) : []

    // Mirror raw Markdown into public/ so agents can fetch /<path>.md directly
    const outMdPath = path.join(PUBLIC_DIR, relPath)
    fs.mkdirSync(path.dirname(outMdPath), { recursive: true })
    fs.writeFileSync(outMdPath, raw, "utf8")

    notes.push({
      relPath,
      section: sectionFor(relPath),
      title,
      description,
      stage,
      status,
      tags,
      url: `${baseOrigin}/${encodeURI(relPath)}`,
      body: parsed.content.trim(),
    })
  }

  const grouped = new Map(SECTION_ORDER.map((s) => [s, []]))
  for (const note of notes) {
    grouped.get(note.section).push(note)
  }

  for (const [section, list] of grouped.entries()) {
    list.sort((a, b) => {
      if (a.relPath.endsWith("/index.md")) return -1
      if (b.relPath.endsWith("/index.md")) return 1
      return section === "Daily Diary"
        ? b.relPath.localeCompare(a.relPath)
        : a.relPath.localeCompare(b.relPath)
    })
  }

  const llmsLines = [
    `# ${pageTitle}`,
    "",
    `> Public Second Brain, build-in-public daily diary, active plan tracker, and digital garden.`,
    `> Full corpus in a single file: ${baseOrigin}/llms-full.txt`,
    "",
  ]

  const fullLines = [
    `# ${pageTitle} — Full Public Corpus`,
    "",
    `Source: ${baseOrigin}`,
    `Generated: ${new Date().toISOString()}`,
    "",
  ]

  for (const section of SECTION_ORDER) {
    const list = grouped.get(section)
    if (!list || list.length === 0) continue

    llmsLines.push(`## ${section}`, "")
    for (const n of list) {
      const meta = [n.stage && `stage: ${n.stage}`, n.status && `status: ${n.status}`]
        .filter(Boolean)
        .join(", ")
      const suffix = [n.description, meta ? `[${meta}]` : ""].filter(Boolean).join(" ")
      llmsLines.push(`- [${n.title}](${n.url})${suffix ? `: ${suffix}` : ""}`)

      fullLines.push(
        "---",
        "",
        `## ${n.title}`,
        `Path: \`${n.relPath}\` | URL: ${n.url}${meta ? ` | ${meta}` : ""}${n.tags.length ? ` | tags: ${n.tags.join(", ")}` : ""}`,
        "",
        n.body,
        "",
      )
    }
    llmsLines.push("")
  }

  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsLines.join("\n").trimEnd() + "\n", "utf8")
  fs.writeFileSync(path.join(PUBLIC_DIR, "llms-full.txt"), fullLines.join("\n").trimEnd() + "\n", "utf8")

  console.log(`[build-llms] Generated public/llms.txt, public/llms-full.txt, and ${notes.length} raw .md files.`)
}

main()
