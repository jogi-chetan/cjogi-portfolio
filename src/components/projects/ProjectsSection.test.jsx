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
