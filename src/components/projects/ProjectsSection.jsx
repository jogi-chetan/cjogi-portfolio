import { useState, useMemo } from 'react'
import { useContent } from '../../hooks/useContent.js'
import FilterChips from './FilterChips.jsx'
import ProjectCard from './ProjectCard.jsx'

const projectModules = import.meta.glob('../../content/projects/*.md', { query: '?raw', eager: true, import: 'default' })

export default function ProjectsSection() {
  const projects = useContent(projectModules)
  const [activeTag, setActiveTag] = useState('All')

  const tags = useMemo(() => {
    const allTags = projects.flatMap(p => p.tags ?? [])
    return ['All', ...Array.from(new Set(allTags)).sort()]
  }, [projects])

  const filtered = useMemo(
    () => (activeTag === 'All' ? projects : projects.filter(p => p.tags?.includes(activeTag))),
    [projects, activeTag]
  )

  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="mb-12">
        <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-2">Projects</h2>
        <p className="text-[#6B7280] text-sm font-body">
          Side projects built with Agentforce + Claude Code. One new project, every month.
        </p>
      </div>

      <div className="mb-8">
        <FilterChips tags={tags} activeTag={activeTag} onSelect={setActiveTag} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(project => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-[#6B7280] font-body py-12">No projects with this tag yet.</p>
      )}
    </section>
  )
}
