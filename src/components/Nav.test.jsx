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
