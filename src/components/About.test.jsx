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
