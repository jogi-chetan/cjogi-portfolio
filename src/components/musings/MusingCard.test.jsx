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
