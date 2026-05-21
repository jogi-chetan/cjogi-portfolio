import { useParams } from 'react-router-dom'
import { useContent } from '../hooks/useContent.js'
import Nav from '../components/Nav.jsx'
import Footer from '../components/Footer.jsx'

const musingModules = import.meta.glob('../content/musings/*.md', { query: '?raw', eager: true, import: 'default' })

export default function MusingDetail() {
  const { slug } = useParams()
  const musings = useContent(musingModules)
  const musing = musings.find(m => m.slug === slug)

  if (!musing) {
    return (
      <>
        <Nav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#6B7280] font-body mb-4">Musing not found.</p>
            <a href="/#musings" className="text-[#8B5CF6] font-heading text-sm hover:underline">
              ← Musings
            </a>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const formattedDate = new Date(musing.date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <Nav />
      <main className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
        <a
          href="/#musings"
          className="inline-block text-xs font-heading text-[#6B7280] hover:text-[#8B5CF6] transition-colors mb-10"
        >
          ← Musings
        </a>

        <div className="mb-10">
          <time className="text-xs font-mono text-[#6B7280] block mb-4">{formattedDate}</time>
          <h1 className="font-heading text-4xl font-bold text-[#F5F5F5] leading-tight">
            {musing.title}
          </h1>
        </div>

        <div
          className="prose prose-invert prose-violet max-w-none prose-p:text-[#9CA3AF] prose-headings:text-[#F5F5F5] prose-headings:font-heading prose-a:text-[#8B5CF6]"
          dangerouslySetInnerHTML={{ __html: musing.html }}
        />
      </main>
      <Footer />
    </>
  )
}
