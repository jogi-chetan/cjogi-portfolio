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
