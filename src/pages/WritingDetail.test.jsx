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

  it('shows not found message when slug does not exist', () => {
    renderAtSlug('does-not-exist')
    expect(screen.getByText(/not found/i)).toBeInTheDocument()
  })
})
