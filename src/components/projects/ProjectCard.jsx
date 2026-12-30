import { useEffect, useRef } from 'react'

const endpoint = 'https://aster-house-analytics.companionablebasket1024.chatgpt.site/event'
const seenEvents = new Set()
function track(event, once = false) {
  if (typeof window === 'undefined' || navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1') return
  if (once && seenEvents.has(event)) return
  if (once) seenEvents.add(event)
  fetch(endpoint, { method: 'POST', mode: 'cors', credentials: 'omit', keepalive: true,
    headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify([event]) }).catch(() => {})
}

export default function ProjectCard({ project }) {
  const { title, problem, tags = [], stack = [], liveUrl, githubUrl, date } = project
  const cardRef = useRef(null)
  const isAster = project.slug === 'aster-house'
  useEffect(() => {
    if (!isAster) return
    track('portfolio_page_view', true)
    try {
      if (!sessionStorage.getItem('aster-portfolio-session')) {
        sessionStorage.setItem('aster-portfolio-session', '1')
        track('portfolio_session_start', true)
      }
    } catch { track('portfolio_session_start', true) }
    if (!('IntersectionObserver' in window) || !cardRef.current) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= 0.5)) {
        track('project_card_view', true)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [isAster])

  return (
    <article ref={cardRef} className="bg-[#111111] border border-[#1F1F1F] rounded-xl p-6 flex flex-col gap-4 hover:border-[#00A1E0]/40 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-heading font-semibold text-lg text-[#F5F5F5] leading-tight">{title}</h3>
        <span className="text-xs text-[#6B7280] font-mono shrink-0 pt-1">
          {new Date(date).getFullYear()}
        </span>
      </div>

      {/* Problem statement */}
      <p className="text-sm text-[#9CA3AF] leading-relaxed">{problem}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map(tag => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md text-xs font-mono bg-[#00A1E0]/10 text-[#00A1E0] border border-[#00A1E0]/20"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stack */}
      {stack.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {stack.filter(tech => !tags.includes(tech)).map(tech => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-xs font-mono bg-[#1F1F1F] text-[#6B7280]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Links */}
      <div className="flex gap-3 mt-auto pt-2">
        {liveUrl && (
          <a
            href={liveUrl}
            onClick={isAster ? () => track('demo_link_click') : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-heading font-medium text-[#00A1E0] hover:underline"
          >
            Live Demo →
          </a>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-heading font-medium text-[#6B7280] hover:text-[#F5F5F5] hover:underline"
          >
            GitHub →
          </a>
        )}
      </div>
      {isAster && <p className="text-xs text-[#6B7280] font-mono">Anonymous usage counts · no cookies</p>}
    </article>
  )
}
