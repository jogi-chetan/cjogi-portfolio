# chetanjogi.com Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a personal portfolio website at chetanjogi.com that showcases Chetan Jogi's Agentforce/AI projects and satirical writing (as HumorousCJ), with all content stored as markdown files in the repo and detail pages for each article/musing.

**Architecture:** React + Vite SPA with React Router for navigation. Markdown content loaded via `import.meta.glob` + `gray-matter`. All writing, musings, and project entries live as `.md` files in `/content/` — the renderer is just a skin over portable content. Sections: Hero → Projects → Writing → Musings → About. Clicking a writing/musing card opens a dedicated detail page (`/writing/:slug`, `/musings/:slug`).

**Tech Stack:** React 18, Vite 5, React Router 6, Tailwind CSS 3, @tailwindcss/typography, gray-matter, marked, Vitest, React Testing Library, Vercel (deploy)

---

## Design Tokens (reference throughout)

```
Background:       #0A0A0A
Surface:          #111111
Border:           #1F1F1F
Text primary:     #F5F5F5
Text muted:       #6B7280

Projects accent:  #00A1E0  (Salesforce blue)
Writing accent:   #F59E0B  (amber/gold)
Musings accent:   #8B5CF6  (soft violet)

Font heading:     'Space Grotesk', sans-serif
Font body:        'Inter', sans-serif
Font mono:        'JetBrains Mono', monospace
```

---

## File Structure

```
cjogi-portfolio/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Nav.jsx                        # Sticky top nav with section links
│   │   ├── Hero.jsx                       # Full-viewport hero section
│   │   ├── About.jsx                      # Short about section
│   │   ├── Footer.jsx                     # Minimal footer
│   │   ├── projects/
│   │   │   ├── ProjectsSection.jsx        # Section wrapper + filter state
│   │   │   ├── FilterChips.jsx            # Tag filter chips, auto-built from content
│   │   │   └── ProjectCard.jsx            # Single project card
│   │   ├── writing/
│   │   │   ├── WritingSection.jsx         # Section wrapper (list of cards)
│   │   │   └── WritingCard.jsx            # Single article card with HumorousCJ tag
│   │   └── musings/
│   │       ├── MusingsSection.jsx         # Section wrapper (card grid)
│   │       └── MusingCard.jsx             # Single musing card
│   ├── pages/
│   │   ├── Home.jsx                       # Assembles all sections (the single-page view)
│   │   ├── WritingDetail.jsx              # Full article page at /writing/:slug
│   │   └── MusingDetail.jsx               # Full musing page at /musings/:slug
│   ├── content/
│   │   ├── projects/
│   │   │   └── ipl-fan-dna.md            # First project entry
│   │   ├── writing/
│   │   │   └── *.md                      # Migrated WordPress articles
│   │   └── musings/
│   │       └── *.md                      # Migrated Notion musings
│   ├── hooks/
│   │   └── useContent.js                 # Generic hook: load + parse all .md in a folder
│   ├── utils/
│   │   └── markdown.js                   # gray-matter + marked parsing helpers
│   ├── styles/
│   │   └── globals.css                   # Tailwind directives + CSS custom properties
│   ├── App.jsx                            # Router setup — routes to Home, WritingDetail, MusingDetail
│   └── main.jsx                           # Vite entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── package.json
```

---

## Task 1: Project Scaffold

**Files:**
- Create: `package.json` (via npm create vite)
- Create: `vite.config.js`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/styles/globals.css`

- [ ] **Step 1: Save this plan file somewhere safe before scaffolding**

The Vite scaffold will wipe the directory. Copy this file first:

```bash
cp "/Users/cjogi/Salesforce Projects/cjogi-portfolio/docs/superpowers/plans/2026-05-21-portfolio-website.md" ~/Desktop/portfolio-plan.md
```

- [ ] **Step 2: Scaffold Vite + React project**

```bash
cd "/Users/cjogi/Salesforce Projects"
npm create vite@latest cjogi-portfolio -- --template react
cd cjogi-portfolio
```

- [ ] **Step 3: Restore the plan file**

```bash
mkdir -p "/Users/cjogi/Salesforce Projects/cjogi-portfolio/docs/superpowers/plans"
cp ~/Desktop/portfolio-plan.md "/Users/cjogi/Salesforce Projects/cjogi-portfolio/docs/superpowers/plans/2026-05-21-portfolio-website.md"
```

- [ ] **Step 4: Install dependencies**

```bash
cd "/Users/cjogi/Salesforce Projects/cjogi-portfolio"
npm install
npm install react-router-dom gray-matter marked
npm install -D tailwindcss postcss autoprefixer @tailwindcss/typography
npm install -D vitest @vitest/ui jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 5: Initialize Tailwind**

```bash
npx tailwindcss init -p
```

- [ ] **Step 6: Configure `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#111111',
        border: '#1F1F1F',
        accent: {
          blue: '#00A1E0',
          amber: '#F59E0B',
          violet: '#8B5CF6',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
```

- [ ] **Step 7: Configure `vite.config.js`**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
  },
})
```

- [ ] **Step 8: Create `src/test-setup.js`**

```js
import '@testing-library/jest-dom'
```

- [ ] **Step 9: Create `src/styles/globals.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #0A0A0A;
  --surface: #111111;
  --border: #1F1F1F;
  --text: #F5F5F5;
  --muted: #6B7280;
  --blue: #00A1E0;
  --amber: #F59E0B;
  --violet: #8B5CF6;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: 'Inter', sans-serif;
  margin: 0;
  -webkit-font-smoothing: antialiased;
}
```

- [ ] **Step 10: Create minimal `src/App.jsx`**

```jsx
import './styles/globals.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <p className="text-center p-10 font-heading text-2xl">chetanjogi.com — coming soon</p>
    </div>
  )
}
```

- [ ] **Step 11: Update `src/main.jsx`**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 12: Update `index.html` title**

Open `index.html` and replace the `<title>` tag:
```html
<title>Chetan Jogi</title>
```

- [ ] **Step 13: Verify dev server runs**

```bash
npm run dev
```

Expected: Vite dev server starts at `http://localhost:5173`. Page shows "chetanjogi.com — coming soon" on dark background.

- [ ] **Step 14: Initialize git and commit**

```bash
git init
git add .
git commit -m "feat: scaffold React + Vite + Tailwind + React Router portfolio"
```

---

## Task 2: Markdown Content Utilities

**Files:**
- Create: `src/utils/markdown.js`
- Create: `src/utils/markdown.test.js`
- Create: `src/hooks/useContent.js`

- [ ] **Step 1: Write the failing tests**

Create `src/utils/markdown.test.js`:

```js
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
})
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npm run test -- src/utils/markdown.test.js
```

Expected: FAIL — `parseMarkdown is not defined`

- [ ] **Step 3: Implement `src/utils/markdown.js`**

```js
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
  return [...items].sort((a, b) => new Date(b.date) - new Date(a.date))
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm run test -- src/utils/markdown.test.js
```

Expected: PASS — 4 tests pass

- [ ] **Step 5: Create `src/hooks/useContent.js`**

```js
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
```

- [ ] **Step 6: Create content folder structure**

```bash
mkdir -p "/Users/cjogi/Salesforce Projects/cjogi-portfolio/src/content/projects"
mkdir -p "/Users/cjogi/Salesforce Projects/cjogi-portfolio/src/content/writing"
mkdir -p "/Users/cjogi/Salesforce Projects/cjogi-portfolio/src/content/musings"
```

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "feat: markdown parsing utilities and useContent hook"
```

---

## Task 3: Content Migration — Projects

**Files:**
- Create: `src/content/projects/ipl-fan-dna.md`

- [ ] **Step 1: Create the IPL Fan DNA project entry**

Create `src/content/projects/ipl-fan-dna.md`:

```markdown
---
title: "IPL Fan DNA"
date: 2025-01-01
problem: "What if an AI could decode your cricket opinions into your true IPL team DNA?"
tags: [Agentforce, Claude Code, AI]
stack: [Agentforce, Claude, React, Heroku]
liveUrl: "https://ipl-fan-dna-f76dcd1406ae.herokuapp.com/"
githubUrl: "https://github.com/jogi-chetan/ipl-fan-dna"
featured: true
---

IPL Fan DNA is an AI-powered experience that asks you a series of cricket opinion questions and uses Agentforce + Claude to analyze your answers and reveal your true IPL team personality.

Built entirely with Agentforce and Claude Code as a demonstration of conversational AI in a fun, accessible context.
```

- [ ] **Step 2: Verify the file parses correctly**

Temporarily add to `src/App.jsx`:

```jsx
import './styles/globals.css'
import { useContent } from './hooks/useContent.js'

const projectModules = import.meta.glob('./content/projects/*.md', { as: 'raw', eager: true })

export default function App() {
  const projects = useContent(projectModules)
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] p-10">
      <pre className="text-xs">{JSON.stringify(projects, null, 2)}</pre>
    </div>
  )
}
```

Run `npm run dev`. Expected: JSON output showing IPL Fan DNA with all frontmatter fields + html body.

- [ ] **Step 3: Revert App.jsx to placeholder**

```jsx
import './styles/globals.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <p className="text-center p-10 font-heading text-2xl">chetanjogi.com — building...</p>
    </div>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add src/content/projects/ipl-fan-dna.md src/App.jsx
git commit -m "content: add IPL Fan DNA project entry"
```

---

## Task 4: Content Migration — Writing (WordPress)

**Files:**
- Create: `src/content/writing/*.md` (one file per WordPress post)

- [ ] **Step 1: Fetch WordPress posts via REST API**

```bash
curl "https://chetanjogi.wordpress.com/wp-json/wp/v2/posts?per_page=100&_fields=id,title,date,excerpt,content,slug" \
  | python3 -m json.tool > /tmp/wp-posts.json

python3 -c "
import json
with open('/tmp/wp-posts.json') as f:
    posts = json.load(f)
print(f'Found {len(posts)} posts')
for p in posts:
    print(f'  - {p[\"slug\"]} ({p[\"date\"][:10]}): {p[\"title\"][\"rendered\"]}')
"
```

Expected: list of ~8-9 posts with slugs and dates.

- [ ] **Step 2: Bulk-convert posts to markdown files**

```bash
cd "/Users/cjogi/Salesforce Projects/cjogi-portfolio"
python3 - << 'EOF'
import json, os, re

with open('/tmp/wp-posts.json') as f:
    posts = json.load(f)

out_dir = 'src/content/writing'
os.makedirs(out_dir, exist_ok=True)

for p in posts:
    slug = p['slug']
    title = p['title']['rendered'].replace('"', '\\"')
    date = p['date'][:10]
    raw_excerpt = re.sub('<[^>]+>', '', p['excerpt']['rendered']).strip()
    excerpt = raw_excerpt[:200].replace('"', '\\"')
    body = p['content']['rendered']

    md = f"""---
title: "{title}"
date: {date}
excerpt: "{excerpt}"
tags: [satire]
persona: HumorousCJ
section: writing
---

{body}
"""
    path = f'{out_dir}/{slug}.md'
    with open(path, 'w') as f:
        f.write(md)
    print(f'Written: {path}')
EOF
```

- [ ] **Step 3: Review generated files**

Open each file in `src/content/writing/` and:
- Confirm title looks correct (no broken HTML entities like `&#8217;`)
- Add topic-specific tags alongside `satire` where relevant (e.g. `[satire, economy]`, `[satire, politics]`, `[satire, tech]`)
- Fix any excerpt that got cut mid-sentence

- [ ] **Step 4: Verify all writing posts parse in browser**

Temporarily update `src/App.jsx`:

```jsx
import './styles/globals.css'
import { useContent } from './hooks/useContent.js'

const writingModules = import.meta.glob('./content/writing/*.md', { as: 'raw', eager: true })

export default function App() {
  const articles = useContent(writingModules)
  return (
    <div className="p-10 bg-[#0A0A0A] text-white">
      {articles.map(a => (
        <div key={a.slug} className="mb-2">
          <strong>{a.title}</strong> — {a.date}
        </div>
      ))}
    </div>
  )
}
```

Run `npm run dev`. Expected: all article titles listed newest-first.

- [ ] **Step 5: Revert App.jsx to placeholder**

```jsx
import './styles/globals.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <p className="text-center p-10 font-heading text-2xl">chetanjogi.com — building...</p>
    </div>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add src/content/writing/ src/App.jsx
git commit -m "content: migrate WordPress articles to markdown"
```

---

## Task 5: Content Migration — Musings (Notion)

**Files:**
- Create: `src/content/musings/*.md`

- [ ] **Step 1: Export Notion content**

In Notion:
1. Open: https://nice-cloth-f8b.notion.site/Chetan-Jogi-85102f986fda47db9d5dbb1d84679b65
2. Click `...` (top right) → Export → Format: **Markdown & CSV** → Export
3. Extract the downloaded `.zip`

- [ ] **Step 2: Format and move each musing to `src/content/musings/`**

For each piece of content from the export, create `src/content/musings/<kebab-case-title>.md`:

```markdown
---
title: "<musing title>"
date: <YYYY-MM-DD>
excerpt: "<one-sentence summary of the thought>"
tags: [musing]
section: musings
---

<content pasted here>
```

If Notion exports a single file with many sections, split into one file per distinct entry.

- [ ] **Step 3: Verify musings parse in browser**

Temporarily update `src/App.jsx`:

```jsx
import './styles/globals.css'
import { useContent } from './hooks/useContent.js'

const musingModules = import.meta.glob('./content/musings/*.md', { as: 'raw', eager: true })

export default function App() {
  const musings = useContent(musingModules)
  return (
    <div className="p-10 bg-[#0A0A0A] text-white">
      {musings.map(m => (
        <div key={m.slug} className="mb-2">
          <strong>{m.title}</strong> — {m.date}
        </div>
      ))}
    </div>
  )
}
```

Expected: all musing titles listed newest-first.

- [ ] **Step 4: Revert App.jsx and commit**

```jsx
import './styles/globals.css'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      <p className="text-center p-10 font-heading text-2xl">chetanjogi.com — building...</p>
    </div>
  )
}
```

```bash
git add src/content/musings/ src/App.jsx
git commit -m "content: migrate Notion musings to markdown"
```

---

## Task 6: Router Setup

**Files:**
- Modify: `src/App.jsx`
- Create: `src/pages/Home.jsx` (placeholder)
- Create: `src/pages/WritingDetail.jsx` (placeholder)
- Create: `src/pages/MusingDetail.jsx` (placeholder)

- [ ] **Step 1: Create placeholder page files**

Create `src/pages/Home.jsx`:

```jsx
export default function Home() {
  return <div className="p-10 text-white">Home page — coming soon</div>
}
```

Create `src/pages/WritingDetail.jsx`:

```jsx
export default function WritingDetail() {
  return <div className="p-10 text-white">Writing detail — coming soon</div>
}
```

Create `src/pages/MusingDetail.jsx`:

```jsx
export default function MusingDetail() {
  return <div className="p-10 text-white">Musing detail — coming soon</div>
}
```

- [ ] **Step 2: Set up routes in `src/App.jsx`**

```jsx
import './styles/globals.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import WritingDetail from './pages/WritingDetail.jsx'
import MusingDetail from './pages/MusingDetail.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/writing/:slug" element={<WritingDetail />} />
          <Route path="/musings/:slug" element={<MusingDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
```

- [ ] **Step 3: Create `vercel.json` now (required for React Router on Vercel)**

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

- [ ] **Step 4: Verify routing works**

```bash
npm run dev
```

Navigate to `http://localhost:5173/writing/test` — expected: "Writing detail — coming soon". Navigate back to `/` — expected: "Home page — coming soon".

- [ ] **Step 5: Commit**

```bash
git add src/App.jsx src/pages/ vercel.json
git commit -m "feat: React Router setup with home, writing detail, and musing detail routes"
```

---

## Task 7: Nav Component

**Files:**
- Create: `src/components/Nav.jsx`
- Create: `src/components/Nav.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/Nav.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Nav from './Nav.jsx'

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('Nav', () => {
  it('renders the site name', () => {
    renderWithRouter(<Nav />)
    expect(screen.getByText(/chetan jogi/i)).toBeInTheDocument()
  })

  it('renders all section links', () => {
    renderWithRouter(<Nav />)
    expect(screen.getByRole('link', { name: /projects/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /writing/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /musings/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/Nav.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/Nav.jsx`**

```jsx
const links = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Musings', href: '/#musings' },
  { label: 'About', href: '/#about' },
]

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0A0A0A]/80 backdrop-blur-sm border-b border-[#1F1F1F]">
      <a
        href="/"
        className="font-heading font-semibold text-[#F5F5F5] tracking-tight hover:text-[#00A1E0] transition-colors"
      >
        Chetan Jogi
      </a>
      <ul className="flex gap-6 list-none m-0 p-0">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="text-sm text-[#6B7280] hover:text-[#F5F5F5] transition-colors font-body"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/Nav.test.jsx
```

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/Nav.jsx src/components/Nav.test.jsx
git commit -m "feat: sticky Nav component"
```

---

## Task 8: Hero Section

**Files:**
- Create: `src/components/Hero.jsx`
- Create: `src/components/Hero.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/Hero.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from './Hero.jsx'

describe('Hero', () => {
  it('renders the build headline', () => {
    render(<Hero />)
    expect(screen.getByText(/I build things that work/i)).toBeInTheDocument()
  })

  it('renders the write headline', () => {
    render(<Hero />)
    expect(screen.getByText(/I write things that sting/i)).toBeInTheDocument()
  })

  it('renders HumorousCJ in the subheadline', () => {
    render(<Hero />)
    expect(screen.getByText(/HumorousCJ/i)).toBeInTheDocument()
  })

  it('renders CTA links', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: /see my projects/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /read my writing/i })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/Hero.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/Hero.jsx`**

```jsx
export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Subtle dual-color radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#00A1E0]/8 via-[#F59E0B]/4 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl">
        {/* Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6">
          <span className="text-[#F5F5F5]">I build things that work.</span>
          <br />
          <span className="text-[#F59E0B]">I write things that sting.</span>
        </h1>

        {/* Subheadline */}
        <p className="font-body text-lg sm:text-xl text-[#6B7280] mb-10 leading-relaxed">
          Agentforce + AI demos by day.{' '}
          <span className="text-[#F5F5F5]/70 italic">HumorousCJ</span> by night.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/#projects"
            className="px-6 py-3 rounded-lg bg-[#00A1E0] text-white font-heading font-semibold text-sm hover:bg-[#00A1E0]/90 transition-colors"
          >
            See my projects
          </a>
          <a
            href="/#writing"
            className="px-6 py-3 rounded-lg border border-[#F59E0B] text-[#F59E0B] font-heading font-semibold text-sm hover:bg-[#F59E0B]/10 transition-colors"
          >
            Read my writing
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6B7280]">
        <span className="text-xs font-body tracking-widest uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#6B7280] to-transparent" />
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/Hero.test.jsx
```

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.jsx src/components/Hero.test.jsx
git commit -m "feat: Hero section with dual-identity headline"
```

---

## Task 9: FilterChips + ProjectCard

**Files:**
- Create: `src/components/projects/FilterChips.jsx`
- Create: `src/components/projects/FilterChips.test.jsx`
- Create: `src/components/projects/ProjectCard.jsx`
- Create: `src/components/projects/ProjectCard.test.jsx`

- [ ] **Step 1: Write failing tests for FilterChips**

Create `src/components/projects/FilterChips.test.jsx`:

```jsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import FilterChips from './FilterChips.jsx'

const tags = ['All', 'Agentforce', 'AI', 'Claude Code']

describe('FilterChips', () => {
  it('renders a chip for each tag', () => {
    render(<FilterChips tags={tags} activeTag="All" onSelect={() => {}} />)
    tags.forEach(tag => {
      expect(screen.getByRole('button', { name: tag })).toBeInTheDocument()
    })
  })

  it('marks the active tag as pressed', () => {
    render(<FilterChips tags={tags} activeTag="Agentforce" onSelect={() => {}} />)
    expect(screen.getByRole('button', { name: 'Agentforce' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'AI' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onSelect with the tag when clicked', () => {
    const onSelect = vi.fn()
    render(<FilterChips tags={tags} activeTag="All" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole('button', { name: 'AI' }))
    expect(onSelect).toHaveBeenCalledWith('AI')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/projects/FilterChips.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/projects/FilterChips.jsx`**

```jsx
export default function FilterChips({ tags, activeTag, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by tag">
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          aria-pressed={activeTag === tag}
          className={[
            'px-3 py-1 rounded-full text-xs font-heading font-medium transition-colors border',
            activeTag === tag
              ? 'bg-[#00A1E0] border-[#00A1E0] text-white'
              : 'bg-transparent border-[#1F1F1F] text-[#6B7280] hover:border-[#00A1E0] hover:text-[#F5F5F5]',
          ].join(' ')}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/projects/FilterChips.test.jsx
```

Expected: PASS

- [ ] **Step 5: Write failing tests for ProjectCard**

Create `src/components/projects/ProjectCard.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectCard from './ProjectCard.jsx'

const project = {
  slug: 'ipl-fan-dna',
  title: 'IPL Fan DNA',
  date: '2025-01-01',
  problem: 'What if an AI could decode your cricket opinions into your true IPL team DNA?',
  tags: ['Agentforce', 'Claude Code', 'AI'],
  stack: ['Agentforce', 'Claude', 'React'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/example',
}

describe('ProjectCard', () => {
  it('renders the title', () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByText('IPL Fan DNA')).toBeInTheDocument()
  })

  it('renders the problem statement', () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByText(/decode your cricket opinions/i)).toBeInTheDocument()
  })

  it('renders all tags', () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByText('Agentforce')).toBeInTheDocument()
    expect(screen.getByText('Claude Code')).toBeInTheDocument()
    expect(screen.getByText('AI')).toBeInTheDocument()
  })

  it('renders live demo link', () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByRole('link', { name: /live demo/i })).toHaveAttribute('href', 'https://example.com')
  })

  it('renders github link', () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/example')
  })
})
```

- [ ] **Step 6: Run test to verify it fails**

```bash
npm run test -- src/components/projects/ProjectCard.test.jsx
```

Expected: FAIL

- [ ] **Step 7: Implement `src/components/projects/ProjectCard.jsx`**

```jsx
export default function ProjectCard({ project }) {
  const { title, problem, tags = [], stack = [], liveUrl, githubUrl, date } = project

  return (
    <article className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 flex flex-col gap-4 hover:border-[#00A1E0]/40 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-heading font-semibold text-lg text-[#F5F5F5] leading-tight">{title}</h3>
        <span className="text-xs text-[#6B7280] font-mono shrink-0 pt-1">
          {new Date(date).getFullYear()}
        </span>
      </div>

      {/* Problem statement */}
      <p className="text-sm text-[#9CA3AF] leading-relaxed">{problem}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map(tag => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md text-xs font-mono bg-[#00A1E0]/10 text-[#00A1E0] border border-[#00A1E0]/20"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stack */}
      {stack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {stack.map(tech => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-xs font-mono bg-[#1F1F1F] text-[#6B7280]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex gap-3 mt-auto pt-2">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-heading font-medium text-[#00A1E0] hover:underline"
          >
            Live Demo →
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-heading font-medium text-[#6B7280] hover:text-[#F5F5F5] hover:underline"
          >
            GitHub →
          </a>
        )}
      </div>
    </article>
  )
}
```

- [ ] **Step 8: Run all project component tests**

```bash
npm run test -- src/components/projects/
```

Expected: PASS — all 8 tests pass

- [ ] **Step 9: Commit**

```bash
git add src/components/projects/
git commit -m "feat: FilterChips and ProjectCard components"
```

---

## Task 10: ProjectsSection

**Files:**
- Create: `src/components/projects/ProjectsSection.jsx`
- Create: `src/components/projects/ProjectsSection.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/projects/ProjectsSection.test.jsx`:

```jsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ProjectsSection from './ProjectsSection.jsx'

vi.mock('../../hooks/useContent.js', () => ({
  useContent: () => [
    { slug: 'project-a', title: 'Project A', date: '2025-01-01', problem: 'Problem A', tags: ['Agentforce', 'AI'], stack: [] },
    { slug: 'project-b', title: 'Project B', date: '2024-06-01', problem: 'Problem B', tags: ['Claude Code'], stack: [] },
  ],
}))

describe('ProjectsSection', () => {
  it('renders the section heading', () => {
    render(<ProjectsSection />)
    expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument()
  })

  it('renders all projects by default', () => {
    render(<ProjectsSection />)
    expect(screen.getByText('Project A')).toBeInTheDocument()
    expect(screen.getByText('Project B')).toBeInTheDocument()
  })

  it('filters projects when a tag chip is clicked', () => {
    render(<ProjectsSection />)
    fireEvent.click(screen.getByRole('button', { name: 'Agentforce' }))
    expect(screen.getByText('Project A')).toBeInTheDocument()
    expect(screen.queryByText('Project B')).not.toBeInTheDocument()
  })

  it('shows all projects when All chip is clicked after filtering', () => {
    render(<ProjectsSection />)
    fireEvent.click(screen.getByRole('button', { name: 'Agentforce' }))
    fireEvent.click(screen.getByRole('button', { name: 'All' }))
    expect(screen.getByText('Project A')).toBeInTheDocument()
    expect(screen.getByText('Project B')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/projects/ProjectsSection.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/projects/ProjectsSection.jsx`**

```jsx
import { useState, useMemo } from 'react'
import { useContent } from '../../hooks/useContent.js'
import FilterChips from './FilterChips.jsx'
import ProjectCard from './ProjectCard.jsx'

const projectModules = import.meta.glob('../../content/projects/*.md', { as: 'raw', eager: true })

export default function ProjectsSection() {
  const projects = useContent(projectModules)
  const [activeTag, setActiveTag] = useState('All')

  const tags = useMemo(() => {
    const allTags = projects.flatMap(p => p.tags ?? [])
    return ['All', ...Array.from(new Set(allTags)).sort()]
  }, [projects])

  const filtered = useMemo(
    () => (activeTag === 'All' ? projects : projects.filter(p => p.tags?.includes(activeTag))),
    [projects, activeTag]
  )

  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-2">Projects</h2>
        <p className="text-[#6B7280] text-sm font-body">
          Side projects built with Agentforce + Claude Code. One new project, every month.
        </p>
      </div>

      <div className="mb-8">
        <FilterChips tags={tags} activeTag={activeTag} onSelect={setActiveTag} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(project => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-[#6B7280] font-body py-12">No projects with this tag yet.</p>
      )}
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/projects/ProjectsSection.test.jsx
```

Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/projects/ProjectsSection.jsx src/components/projects/ProjectsSection.test.jsx
git commit -m "feat: ProjectsSection with dynamic filter chips"
```

---

## Task 11: WritingCard + WritingSection

**Files:**
- Create: `src/components/writing/WritingCard.jsx`
- Create: `src/components/writing/WritingCard.test.jsx`
- Create: `src/components/writing/WritingSection.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/writing/WritingCard.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import WritingCard from './WritingCard.jsx'

const article = {
  slug: 'mr-bull-interview',
  title: 'An Interview with Mr. Bull',
  date: '2021-04-15',
  excerpt: 'The market personified, finally speaks.',
  persona: 'HumorousCJ',
}

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('WritingCard', () => {
  it('renders the article title', () => {
    renderWithRouter(<WritingCard article={article} />)
    expect(screen.getByText('An Interview with Mr. Bull')).toBeInTheDocument()
  })

  it('renders the excerpt', () => {
    renderWithRouter(<WritingCard article={article} />)
    expect(screen.getByText(/The market personified/i)).toBeInTheDocument()
  })

  it('renders the HumorousCJ tag when persona is set', () => {
    renderWithRouter(<WritingCard article={article} />)
    expect(screen.getByText('HumorousCJ')).toBeInTheDocument()
  })

  it('does not render HumorousCJ tag when persona is absent', () => {
    const { persona: _, ...noPersona } = article
    renderWithRouter(<WritingCard article={noPersona} />)
    expect(screen.queryByText('HumorousCJ')).not.toBeInTheDocument()
  })

  it('links to the detail page', () => {
    renderWithRouter(<WritingCard article={article} />)
    expect(screen.getByRole('link')).toHaveAttribute('href', '/writing/mr-bull-interview')
  })

  it('renders formatted date', () => {
    renderWithRouter(<WritingCard article={article} />)
    expect(screen.getByText(/apr.*2021/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/writing/WritingCard.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/writing/WritingCard.jsx`**

```jsx
import { Link } from 'react-router-dom'

export default function WritingCard({ article }) {
  const { slug, title, date, excerpt, persona } = article

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      to={`/writing/${slug}`}
      className="block border-b border-[#1F1F1F] py-6 flex gap-6 group hover:bg-[#111111]/50 px-2 -mx-2 rounded-lg transition-colors no-underline"
    >
      {/* Date column */}
      <div className="shrink-0 w-20 text-right">
        <time className="text-xs text-[#6B7280] font-mono">{formattedDate}</time>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-heading font-semibold text-[#F5F5F5] group-hover:text-[#F59E0B] transition-colors">
            {title}
          </h3>
          {persona === 'HumorousCJ' && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#F59E0B]/30 text-[#F59E0B]/70">
              HumorousCJ
            </span>
          )}
        </div>
        {excerpt && (
          <p className="text-sm text-[#6B7280] leading-relaxed">{excerpt}</p>
        )}
      </div>
    </Link>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/writing/WritingCard.test.jsx
```

Expected: PASS

- [ ] **Step 5: Implement `src/components/writing/WritingSection.jsx`**

```jsx
import { useContent } from '../../hooks/useContent.js'
import WritingCard from './WritingCard.jsx'

const writingModules = import.meta.glob('../../content/writing/*.md', { as: 'raw', eager: true })

export default function WritingSection() {
  const articles = useContent(writingModules)

  return (
    <section id="writing" className="py-24 px-6 max-w-3xl mx-auto">
      {/* Amber divider signals mood shift to writing */}
      <div className="h-px w-16 bg-[#F59E0B] mb-12" />

      <div className="mb-10">
        <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-2">Writing</h2>
        <p className="text-[#6B7280] text-sm font-body">
          Satire, social commentary, and the occasional absurdist take on the world.
        </p>
      </div>

      <div>
        {articles.map(article => (
          <WritingCard key={article.slug} article={article} />
        ))}
      </div>

      {articles.length === 0 && (
        <p className="text-[#6B7280] font-body py-12">No articles yet.</p>
      )}
    </section>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/writing/
git commit -m "feat: WritingCard with detail page link and HumorousCJ tag, WritingSection"
```

---

## Task 12: MusingCard + MusingsSection

**Files:**
- Create: `src/components/musings/MusingCard.jsx`
- Create: `src/components/musings/MusingCard.test.jsx`
- Create: `src/components/musings/MusingsSection.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/musings/MusingCard.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import MusingCard from './MusingCard.jsx'

const musing = {
  slug: 'on-attention',
  title: 'On Attention',
  date: '2023-12-01',
  excerpt: 'We outsource our focus and wonder why we feel scattered.',
}

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('MusingCard', () => {
  it('renders the title', () => {
    renderWithRouter(<MusingCard musing={musing} />)
    expect(screen.getByText('On Attention')).toBeInTheDocument()
  })

  it('renders the excerpt', () => {
    renderWithRouter(<MusingCard musing={musing} />)
    expect(screen.getByText(/outsource our focus/i)).toBeInTheDocument()
  })

  it('renders the date', () => {
    renderWithRouter(<MusingCard musing={musing} />)
    expect(screen.getByText(/dec.*2023/i)).toBeInTheDocument()
  })

  it('links to the musing detail page', () => {
    renderWithRouter(<MusingCard musing={musing} />)
    expect(screen.getByRole('link')).toHaveAttribute('href', '/musings/on-attention')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/musings/MusingCard.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/musings/MusingCard.jsx`**

```jsx
import { Link } from 'react-router-dom'

export default function MusingCard({ musing }) {
  const { slug, title, date, excerpt } = musing

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      to={`/musings/${slug}`}
      className="block bg-[#111111] border border-[#1F1F1F] rounded-xl p-5 hover:border-[#8B5CF6]/40 transition-colors group no-underline"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-heading font-semibold text-[#F5F5F5] group-hover:text-[#8B5CF6] transition-colors text-sm leading-snug">
          {title}
        </h3>
        <time className="text-[10px] font-mono text-[#6B7280] shrink-0 pt-0.5">{formattedDate}</time>
      </div>
      {excerpt && (
        <p className="text-xs text-[#6B7280] leading-relaxed">{excerpt}</p>
      )}
    </Link>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/musings/MusingCard.test.jsx
```

Expected: PASS

- [ ] **Step 5: Implement `src/components/musings/MusingsSection.jsx`**

```jsx
import { useContent } from '../../hooks/useContent.js'
import MusingCard from './MusingCard.jsx'

const musingModules = import.meta.glob('../../content/musings/*.md', { as: 'raw', eager: true })

export default function MusingsSection() {
  const musings = useContent(musingModules)

  return (
    <section id="musings" className="py-24 px-6 max-w-5xl mx-auto">
      {/* Violet divider signals musings section */}
      <div className="h-px w-16 bg-[#8B5CF6] mb-12" />

      <div className="mb-10">
        <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-2">Musings</h2>
        <p className="text-[#6B7280] text-sm font-body">
          Thoughts that didn't fit anywhere else.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {musings.map(musing => (
          <MusingCard key={musing.slug} musing={musing} />
        ))}
      </div>

      {musings.length === 0 && (
        <p className="text-[#6B7280] font-body py-12">No musings yet — check back soon.</p>
      )}
    </section>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/musings/
git commit -m "feat: MusingCard with detail page link, MusingsSection"
```

---

## Task 13: About + Footer

**Files:**
- Create: `src/components/About.jsx`
- Create: `src/components/About.test.jsx`
- Create: `src/components/Footer.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/About.test.jsx`:

```jsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import About from './About.jsx'

describe('About', () => {
  it('renders the section heading', () => {
    render(<About />)
    expect(screen.getByRole('heading', { name: /about/i })).toBeInTheDocument()
  })

  it('renders the Salesforce role', () => {
    render(<About />)
    expect(screen.getByText(/solution engineer/i)).toBeInTheDocument()
  })

  it('renders the HumorousCJ mention', () => {
    render(<About />)
    expect(screen.getByText(/HumorousCJ/i)).toBeInTheDocument()
  })

  it('renders github link', () => {
    render(<About />)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/jogi-chetan'
    )
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/components/About.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/components/About.jsx`**

```jsx
export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-2xl mx-auto">
      <div className="h-px w-16 bg-[#1F1F1F] mb-12" />

      <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-6">About</h2>

      <div className="space-y-4 text-[#9CA3AF] font-body leading-relaxed">
        <p>
          I'm Chetan Jogi — Senior Account Solution Engineer at{' '}
          <span className="text-[#00A1E0]">Salesforce</span>, building Agentforce and AI demos
          that show what's actually possible.
        </p>
        <p>
          When I'm not in demo mode, I write satire as{' '}
          <span className="text-[#F59E0B] italic">HumorousCJ</span> — personifying economic forces,
          tech companies, and geopolitical abstractions as interview subjects.
        </p>
        <p>
          This site is a living record of both: the things I build, and the things I think.
        </p>
      </div>

      <div className="flex gap-4 mt-10">
        <a
          href="https://github.com/jogi-chetan"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-heading font-medium text-[#6B7280] hover:text-[#F5F5F5] transition-colors"
        >
          GitHub →
        </a>
        <a
          href="https://chetanjogi.wordpress.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-heading font-medium text-[#6B7280] hover:text-[#F59E0B] transition-colors"
        >
          Original blog →
        </a>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/components/About.test.jsx
```

Expected: PASS

- [ ] **Step 5: Implement `src/components/Footer.jsx`**

```jsx
export default function Footer() {
  return (
    <footer className="border-t border-[#1F1F1F] py-8 px-6 text-center">
      <p className="text-xs text-[#6B7280] font-mono">
        © {new Date().getFullYear()} Chetan Jogi · Built with React + Vite
      </p>
    </footer>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/About.jsx src/components/About.test.jsx src/components/Footer.jsx
git commit -m "feat: About section and Footer"
```

---

## Task 14: Home Page Assembly

**Files:**
- Modify: `src/pages/Home.jsx`

- [ ] **Step 1: Replace placeholder Home with full assembled page**

```jsx
import Nav from '../components/Nav.jsx'
import Hero from '../components/Hero.jsx'
import ProjectsSection from '../components/projects/ProjectsSection.jsx'
import WritingSection from '../components/writing/WritingSection.jsx'
import MusingsSection from '../components/musings/MusingsSection.jsx'
import About from '../components/About.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <ProjectsSection />
      <WritingSection />
      <MusingsSection />
      <About />
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Verify full home page in browser**

```bash
npm run dev
```

Navigate to `http://localhost:5173`. Expected: all sections render top-to-bottom: Nav → Hero → Projects (with IPL Fan DNA card + filter chips) → Writing (list) → Musings (grid) → About → Footer.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Home.jsx
git commit -m "feat: assemble Home page with all sections"
```

---

## Task 15: WritingDetail Page

**Files:**
- Modify: `src/pages/WritingDetail.jsx`
- Create: `src/pages/WritingDetail.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/pages/WritingDetail.test.jsx`:

```jsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import WritingDetail from './WritingDetail.jsx'

vi.mock('../hooks/useContent.js', () => ({
  useContent: () => [
    {
      slug: 'mr-bull-interview',
      title: 'An Interview with Mr. Bull',
      date: '2021-04-15',
      persona: 'HumorousCJ',
      html: '<p>Mr. Bull finally speaks.</p>',
    },
  ],
}))

const renderAtSlug = (slug) =>
  render(
    <MemoryRouter initialEntries={[`/writing/${slug}`]}>
      <Routes>
        <Route path="/writing/:slug" element={<WritingDetail />} />
      </Routes>
    </MemoryRouter>
  )

describe('WritingDetail', () => {
  it('renders the article title', () => {
    renderAtSlug('mr-bull-interview')
    expect(screen.getByRole('heading', { name: /An Interview with Mr. Bull/i })).toBeInTheDocument()
  })

  it('renders the article body html', () => {
    renderAtSlug('mr-bull-interview')
    expect(screen.getByText(/Mr. Bull finally speaks/i)).toBeInTheDocument()
  })

  it('renders HumorousCJ tag', () => {
    renderAtSlug('mr-bull-interview')
    expect(screen.getByText(/HumorousCJ/i)).toBeInTheDocument()
  })

  it('renders a back link to writing section', () => {
    renderAtSlug('mr-bull-interview')
    expect(screen.getByRole('link', { name: /← writing/i })).toBeInTheDocument()
  })

  it('shows 404 message when slug not found', () => {
    renderAtSlug('does-not-exist')
    expect(screen.getByText(/not found/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/pages/WritingDetail.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/pages/WritingDetail.jsx`**

```jsx
import { useParams } from 'react-router-dom'
import { useContent } from '../hooks/useContent.js'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'

const writingModules = import.meta.glob('../content/writing/*.md', { as: 'raw', eager: true })

export default function WritingDetail() {
  const { slug } = useParams()
  const articles = useContent(writingModules)
  const article = articles.find(a => a.slug === slug)

  if (!article) {
    return (
      <>
        <Nav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#6B7280] font-body mb-4">Article not found.</p>
            <a href="/#writing" className="text-[#F59E0B] font-heading text-sm hover:underline">
              ← Writing
            </a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <Nav />
      <main className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
        {/* Back link */}
        <a
          href="/#writing"
          className="inline-block text-xs font-heading text-[#6B7280] hover:text-[#F59E0B] transition-colors mb-10"
        >
          ← Writing
        </a>

        {/* Article header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <time className="text-xs font-mono text-[#6B7280]">{formattedDate}</time>
            {article.persona === 'HumorousCJ' && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#F59E0B]/30 text-[#F59E0B]/70">
                HumorousCJ
              </span>
            )}
          </div>
          <h1 className="font-heading text-4xl font-bold text-[#F5F5F5] leading-tight">
            {article.title}
          </h1>
        </div>

        {/* Article body */}
        <div
          className="prose prose-invert prose-amber max-w-none prose-p:text-[#9CA3AF] prose-headings:text-[#F5F5F5] prose-headings:font-heading prose-a:text-[#F59E0B]"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/pages/WritingDetail.test.jsx
```

Expected: PASS

- [ ] **Step 5: Test in browser**

```bash
npm run dev
```

Navigate to `http://localhost:5173`. Click any writing card. Expected: navigates to `/writing/<slug>` with full article, back link, date, and HumorousCJ tag.

- [ ] **Step 6: Commit**

```bash
git add src/pages/WritingDetail.jsx src/pages/WritingDetail.test.jsx
git commit -m "feat: WritingDetail page with full article rendering"
```

---

## Task 16: MusingDetail Page

**Files:**
- Modify: `src/pages/MusingDetail.jsx`
- Create: `src/pages/MusingDetail.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/pages/MusingDetail.test.jsx`:

```jsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import MusingDetail from './MusingDetail.jsx'

vi.mock('../hooks/useContent.js', () => ({
  useContent: () => [
    {
      slug: 'on-attention',
      title: 'On Attention',
      date: '2023-12-01',
      html: '<p>We outsource our focus and wonder why we feel scattered.</p>',
    },
  ],
}))

const renderAtSlug = (slug) =>
  render(
    <MemoryRouter initialEntries={[`/musings/${slug}`]}>
      <Routes>
        <Route path="/musings/:slug" element={<MusingDetail />} />
      </Routes>
    </MemoryRouter>
  )

describe('MusingDetail', () => {
  it('renders the musing title', () => {
    renderAtSlug('on-attention')
    expect(screen.getByRole('heading', { name: /On Attention/i })).toBeInTheDocument()
  })

  it('renders the musing body', () => {
    renderAtSlug('on-attention')
    expect(screen.getByText(/outsource our focus/i)).toBeInTheDocument()
  })

  it('renders a back link to musings section', () => {
    renderAtSlug('on-attention')
    expect(screen.getByRole('link', { name: /← musings/i })).toBeInTheDocument()
  })

  it('shows 404 message when slug not found', () => {
    renderAtSlug('does-not-exist')
    expect(screen.getByText(/not found/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test -- src/pages/MusingDetail.test.jsx
```

Expected: FAIL

- [ ] **Step 3: Implement `src/pages/MusingDetail.jsx`**

```jsx
import { useParams } from 'react-router-dom'
import { useContent } from '../hooks/useContent.js'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'

const musingModules = import.meta.glob('../content/musings/*.md', { as: 'raw', eager: true })

export default function MusingDetail() {
  const { slug } = useParams()
  const musings = useContent(musingModules)
  const musing = musings.find(m => m.slug === slug)

  if (!musing) {
    return (
      <>
        <Nav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#6B7280] font-body mb-4">Musing not found.</p>
            <a href="/#musings" className="text-[#8B5CF6] font-heading text-sm hover:underline">
              ← Musings
            </a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const formattedDate = new Date(musing.date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <Nav />
      <main className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
        {/* Back link */}
        <a
          href="/#musings"
          className="inline-block text-xs font-heading text-[#6B7280] hover:text-[#8B5CF6] transition-colors mb-10"
        >
          ← Musings
        </a>

        {/* Musing header */}
        <div className="mb-10">
          <time className="text-xs font-mono text-[#6B7280] block mb-4">{formattedDate}</time>
          <h1 className="font-heading text-4xl font-bold text-[#F5F5F5] leading-tight">
            {musing.title}
          </h1>
        </div>

        {/* Musing body */}
        <div
          className="prose prose-invert prose-violet max-w-none prose-p:text-[#9CA3AF] prose-headings:text-[#F5F5F5] prose-headings:font-heading prose-a:text-[#8B5CF6]"
          dangerouslySetInnerHTML={{ __html: musing.html }}
        />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm run test -- src/pages/MusingDetail.test.jsx
```

Expected: PASS

- [ ] **Step 5: Run all tests**

```bash
npm run test
```

Expected: All tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/pages/MusingDetail.jsx src/pages/MusingDetail.test.jsx
git commit -m "feat: MusingDetail page with full musing rendering"
```

---

## Task 17: Vercel Deployment

**Files:**
- `vercel.json` already created in Task 6

- [ ] **Step 1: Build and verify no errors**

```bash
npm run build
```

Expected: `dist/` folder created with no errors.

- [ ] **Step 2: Install Vercel CLI**

```bash
npm install -g vercel
```

- [ ] **Step 3: Deploy preview**

```bash
vercel
```

When prompted:
- Set up and deploy: **Y**
- Which scope: select your account
- Link to existing project: **N**
- Project name: **cjogi-portfolio**
- Directory: **.** (current)
- Override settings: **N**

Expected: Preview URL returned (e.g. `https://cjogi-portfolio-xyz.vercel.app`)

- [ ] **Step 4: Verify preview URL**

Open the preview URL. Test:
- All sections render
- Filter chips work
- Clicking a writing card navigates to detail page
- Back link returns to home
- Clicking a musing card navigates to musing detail page

- [ ] **Step 5: Configure custom domain**

```bash
vercel domains add chetanjogi.com
```

Follow the DNS instructions Vercel provides. Point your domain registrar's DNS to Vercel's nameservers or add the CNAME/A record as instructed.

- [ ] **Step 6: Deploy to production**

```bash
vercel --prod
```

Expected: `https://chetanjogi.com` live.

- [ ] **Step 7: Final commit**

```bash
git add .
git commit -m "chore: production deploy to chetanjogi.com"
```

---

## Self-Review

### Spec Coverage

| Requirement | Task |
|---|---|
| React + Vite scaffold | 1 |
| Tailwind with design tokens | 1 |
| Google Fonts (Space Grotesk, Inter, JetBrains Mono) | 1 |
| React Router with `/writing/:slug` and `/musings/:slug` | 6 |
| `vercel.json` for SPA routing | 6 |
| Markdown utilities (gray-matter + marked) | 2 |
| `useContent` hook with `import.meta.glob` | 2 |
| `sortByDateDesc` newest-first | 2 |
| IPL Fan DNA project entry | 3 |
| WordPress articles migrated to markdown | 4 |
| Notion musings migrated to markdown | 5 |
| Nav with section anchor links | 7 |
| Hero — "I build things that work. I write things that sting." | 8 |
| Hero — HumorousCJ in subheadline | 8 |
| Hero — dual CTA buttons (blue + amber) | 8 |
| FilterChips — dynamic from frontmatter tags | 9 |
| FilterChips — auto-register new tags | 10 |
| ProjectCard — problem statement, tags, stack, links | 9 |
| ProjectsSection — filter state, grid layout | 10 |
| WritingCard — editorial list, HumorousCJ subtle tag | 11 |
| WritingCard — links to `/writing/:slug` | 11 |
| WritingSection — amber divider | 11 |
| MusingCard — card grid, links to `/musings/:slug` | 12 |
| MusingsSection — violet divider | 12 |
| About — dual identity copy | 13 |
| Footer | 13 |
| Home page assembly | 14 |
| WritingDetail — full article, prose styles, back link | 15 |
| WritingDetail — 404 handling | 15 |
| MusingDetail — full musing, prose styles, back link | 16 |
| MusingDetail — 404 handling | 16 |
| Vercel deploy + `chetanjogi.com` domain | 17 |
| Dark base `#0A0A0A` throughout | 1, 7, 8, 9, 10, 11, 12 |
| Blue accent for projects | 9, 10 |
| Amber accent for writing | 8, 11, 15 |
| Violet accent for musings | 12, 16 |
| HumorousCJ woven in subtly (not a branded section) | 11, 15 |
| Markdown content is renderer-independent (portable) | 2, 3, 4, 5 |
| Adding new project tags requires no code change | 10 |

No gaps found.

### Placeholder Scan
No TBD, TODO, or placeholder steps. All code blocks contain complete implementation.

### Type Consistency
- `useContent(modules)` → returns `Array<{ slug, html, ...frontmatter }>` — consistent in Tasks 2, 10, 11, 12, 15, 16
- `parseMarkdown(raw)` → returns `{ html, ...data }` — consumed consistently
- `FilterChips` props: `{ tags, activeTag, onSelect }` — consistent Tasks 9 and 10
- `ProjectCard` prop: `{ project }` — consistent Tasks 9 and 10
- `WritingCard` prop: `{ article }` — consistent Tasks 11 and 15
- `MusingCard` prop: `{ musing }` — consistent Tasks 12 and 16
- `article.persona === 'HumorousCJ'` check — consistent Tasks 11 and 15
