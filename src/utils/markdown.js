import matter from 'gray-matter'
import { marked } from 'marked'

/**
 * Parses a raw markdown string with frontmatter.
 * Returns all frontmatter fields spread at top level, plus `html` for the body.
 *
 * @param {string} raw - Raw markdown file contents
 * @returns {{ html: string, [key: string]: any }}
 */
export function parseMarkdown(raw) {
  const { data, content } = matter(raw)
  const trimmed = content.trim()
  // marked() is synchronous by default — do not call marked.setOptions({ async: true })
  const html = trimmed ? marked(trimmed) : ''

  // gray-matter parses YAML dates as Date objects; normalize them to YYYY-MM-DD strings
  const normalized = Object.fromEntries(
    Object.entries(data).map(([k, v]) => [
      k,
      v instanceof Date ? v.toISOString().slice(0, 10) : v,
    ])
  )

  return { ...normalized, html }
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
