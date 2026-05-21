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
