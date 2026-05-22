import { marked } from 'marked'

/**
 * Parses a YAML frontmatter value string into a JS value.
 * Handles: quoted strings, arrays, booleans, numbers, bare strings.
 */
function parseValue(val) {
  val = val.trim()
  // Quoted string
  if ((val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))) {
    return val.slice(1, -1)
  }
  // Flow-style array [item1, item2]
  if (val.startsWith('[') && val.endsWith(']')) {
    return val.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean)
  }
  // Boolean
  if (val === 'true') return true
  if (val === 'false') return false
  // Number
  if (val !== '' && !isNaN(val)) return Number(val)
  // Everything else (bare strings, dates) — return as string
  return val
}

/**
 * Splits a raw markdown string into frontmatter data and body content.
 * Browser-safe: no Node.js dependencies.
 */
function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: raw }

  const [, frontmatter, content] = match
  const data = {}

  for (const line of frontmatter.split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const key = line.slice(0, colonIdx).trim()
    const val = line.slice(colonIdx + 1).trim()
    if (key) data[key] = parseValue(val)
  }

  return { data, content }
}

/**
 * Parses a raw markdown string with frontmatter.
 * Returns all frontmatter fields spread at top level, plus `html` for the body.
 *
 * @param {string} raw - Raw markdown file contents
 * @returns {{ html: string, [key: string]: any }}
 */
export function parseMarkdown(raw) {
  const { data, content } = parseFrontmatter(raw)
  const trimmed = content.trim()
  // marked() is synchronous by default — do not call marked.setOptions({ async: true })
  const html = trimmed ? marked(trimmed) : ''
  return { ...data, html }
}

/**
 * Sorts an array of content items by date descending (newest first).
 *
 * @param {Array<{date: string}>} items
 * @returns {Array}
 */
export function sortByDateDesc(items) {
  return [...items].sort((a, b) => {
    const da = new Date(a.date)
    const db = new Date(b.date)
    // Items missing or invalid date sort to the end
    if (isNaN(db)) return -1
    if (isNaN(da)) return 1
    return db - da
  })
}
