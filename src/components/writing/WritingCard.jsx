import { Link } from 'react-router-dom'

export default function WritingCard({ article }) {
  const { slug, title, date, excerpt, persona } = article

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      to={`/writing/${slug}`}
      className="block border-b border-[#1F1F1F] py-6 flex gap-6 group hover:bg-[#111111]/50 px-2 -mx-2 rounded-lg transition-colors no-underline"
    >
      {/* Date column */}
      <div className="shrink-0 w-20 text-right">
        <time className="text-xs text-[#6B7280] font-mono">{formattedDate}</time>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-heading font-semibold text-[#F5F5F5] group-hover:text-[#F59E0B] transition-colors">
            {title}
          </h3>
          {persona === 'HumorousCJ' && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#F59E0B]/30 text-[#F59E0B]/70">
              HumorousCJ
            </span>
          )}
        </div>
        {excerpt && (
          <p className="text-sm text-[#6B7280] leading-relaxed">{excerpt}</p>
        )}
      </div>
    </Link>
  )
}
