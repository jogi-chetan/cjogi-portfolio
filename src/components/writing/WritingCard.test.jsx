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
