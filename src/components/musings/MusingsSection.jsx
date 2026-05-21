import { useContent } from '../../hooks/useContent.js'
import MusingCard from './MusingCard.jsx'

const musingModules = import.meta.glob('../../content/musings/*.md', { query: '?raw', eager: true, import: 'default' })

export default function MusingsSection() {
  const musings = useContent(musingModules)

  return (
    <section id="musings" className="py-24 px-6 max-w-5xl mx-auto">
      {/* Violet divider signals musings section */}
      <div className="h-px w-16 bg-[#8B5CF6] mb-12" />

      <div className="mb-10">
        <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-2">Musings</h2>
        <p className="text-[#6B7280] text-sm font-body">
          Thoughts that didn't fit anywhere else.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {musings.map(musing => (
          <MusingCard key={musing.slug} musing={musing} />
        ))}
      </div>

      {musings.length === 0 && (
        <p className="text-[#6B7280] font-body py-12">No musings yet — check back soon.</p>
      )}
    </section>
  )
}
