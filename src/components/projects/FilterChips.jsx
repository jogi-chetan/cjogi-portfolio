export default function FilterChips({ tags, activeTag, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by tag">
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          aria-pressed={activeTag === tag}
          className={[
            'px-3 py-1 rounded-full text-xs font-heading font-medium transition-colors border',
            activeTag === tag
              ? 'bg-[#00A1E0] border-[#00A1E0] text-white'
              : 'bg-transparent border-[#1F1F1F] text-[#6B7280] hover:border-[#00A1E0] hover:text-[#F5F5F5]',
          ].join(' ')}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
