import { Link } from 'react-router-dom'

export default function MusingCard({ musing }) {
  const { slug, title, date, excerpt } = musing

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <Link
      to={`/musings/${slug}`}
      className="block bg-[#111111] border border-[#1F1F1F] rounded-xl p-5 hover:border-[#8B5CF6]/40 transition-colors group no-underline"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-heading font-semibold text-[#F5F5F5] group-hover:text-[#8B5CF6] transition-colors text-sm leading-snug">
          {title}
        </h3>
        <time className="text-[10px] font-mono text-[#6B7280] shrink-0 pt-0.5">{formattedDate}</time>
      </div>
      {excerpt && (
        <p className="text-xs text-[#6B7280] leading-relaxed">{excerpt}</p>
      )}
    </Link>
  )
}
