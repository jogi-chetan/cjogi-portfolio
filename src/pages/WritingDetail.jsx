import { useParams } from 'react-router-dom'
import { useContent } from '../hooks/useContent.js'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'

const writingModules = import.meta.glob('../content/writing/*.md', { query: '?raw', eager: true, import: 'default' })

export default function WritingDetail() {
  const { slug } = useParams()
  const articles = useContent(writingModules)
  const article = articles.find(a => a.slug === slug)

  if (!article) {
    return (
      <>
        <Nav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#6B7280] font-body mb-4">Article not found.</p>
            <a href="/#writing" className="text-[#F59E0B] font-heading text-sm hover:underline">
              ← Writing
            </a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <Nav />
      <main className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
        <a
          href="/#writing"
          className="inline-block text-xs font-heading text-[#6B7280] hover:text-[#F59E0B] transition-colors mb-10"
        >
          ← Writing
        </a>

        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <time className="text-xs font-mono text-[#6B7280]">{formattedDate}</time>
            {article.persona === 'HumorousCJ' && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#F59E0B]/30 text-[#F59E0B]/70">
                HumorousCJ
              </span>
            )}
          </div>
          <h1 className="font-heading text-4xl font-bold text-[#F5F5F5] leading-tight">
            {article.title}
          </h1>
        </div>

        <div
          className="prose prose-invert prose-amber max-w-none prose-p:text-[#9CA3AF] prose-headings:text-[#F5F5F5] prose-headings:font-heading prose-a:text-[#F59E0B]"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />
      </main>
      <Footer />
    </>
  )
}
