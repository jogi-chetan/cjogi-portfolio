import { useMemo } from 'react'
import { parseMarkdown, sortByDateDesc } from '../utils/markdown.js'

/**
 * Loads and parses all markdown files from a Vite glob import map.
 *
 * Usage in a component:
 *   const modules = import.meta.glob('../content/projects/*.md', { as: 'raw', eager: true })
 *   const projects = useContent(modules)
 *
 * @param {Record<string, string>} modules - Result of import.meta.glob with { as: 'raw', eager: true }
 * @param {{ sort?: boolean }} options
 * @returns {Array<{ slug: string, html: string, [key: string]: any }>}
 */
export function useContent(modules, { sort = true } = {}) {
  return useMemo(() => {
    const items = Object.entries(modules).map(([path, raw]) => {
      const slug = path.split('/').pop().replace(/\.md$/, '')
      return { slug, ...parseMarkdown(raw) }
    })
    return sort ? sortByDateDesc(items) : items
  }, [modules, sort])
}
