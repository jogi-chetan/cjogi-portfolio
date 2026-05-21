import { describe, it, expect } from 'vitest'
import { parseMarkdown, sortByDateDesc } from './markdown.js'

describe('parseMarkdown', () => {
  it('extracts frontmatter fields', () => {
    const raw = `---
title: "Test Post"
date: 2021-04-15
tags: [satire, economy]
---

Body content here.`

    const result = parseMarkdown(raw)
    expect(result.title).toBe('Test Post')
    expect(result.date).toBe('2021-04-15')
    expect(result.tags).toEqual(['satire', 'economy'])
  })

  it('converts markdown body to html', () => {
    const raw = `---
title: "Test"
---

**Bold text**`

    const result = parseMarkdown(raw)
    expect(result.html).toContain('<strong>Bold text</strong>')
  })

  it('returns empty string html when body is empty', () => {
    const raw = `---
title: "Test"
---
`
    const result = parseMarkdown(raw)
    expect(result.html).toBe('')
  })
})

describe('sortByDateDesc', () => {
  it('sorts items newest first', () => {
    const items = [
      { title: 'Old', date: '2021-01-01' },
      { title: 'New', date: '2024-06-15' },
      { title: 'Mid', date: '2022-03-10' },
    ]
    const sorted = sortByDateDesc(items)
    expect(sorted[0].title).toBe('New')
    expect(sorted[1].title).toBe('Mid')
    expect(sorted[2].title).toBe('Old')
  })

  it('sorts items without a date field to the end', () => {
    const items = [
      { title: 'Dated', date: '2024-01-01' },
      { title: 'NoDate' },
    ]
    const sorted = sortByDateDesc(items)
    expect(sorted[0].title).toBe('Dated')
    expect(sorted[1].title).toBe('NoDate')
  })
})
