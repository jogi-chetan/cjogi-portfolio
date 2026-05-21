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
