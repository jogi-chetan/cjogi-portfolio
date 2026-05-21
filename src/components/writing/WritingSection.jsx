import { useContent } from '../../hooks/useContent.js'
import WritingCard from './WritingCard.jsx'

const writingModules = import.meta.glob('../../content/writing/*.md', { query: '?raw', eager: true, import: 'default' })

export default function WritingSection() {
  const articles = useContent(writingModules)

  return (
    <section id="writing" className="py-24 px-6 max-w-3xl mx-auto">
      {/* Amber divider signals mood shift to writing */}
      <div className="h-px w-16 bg-[#F59E0B] mb-12" />

      <div className="mb-10">
        <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-2">Writing</h2>
        <p className="text-[#6B7280] text-sm font-body">
          Satire, social commentary, and the occasional absurdist take on the world.
        </p>
      </div>

      <div>
        {articles.map(article => (
          <WritingCard key={article.slug} article={article} />
        ))}
      </div>

      {articles.length === 0 && (
        <p className="text-[#6B7280] font-body py-12">No articles yet.</p>
      )}
    </section>
  )
}
