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

  it('shows not found message when slug does not exist', () => {
    renderAtSlug('does-not-exist')
    expect(screen.getByText(/not found/i)).toBeInTheDocument()
  })
})
