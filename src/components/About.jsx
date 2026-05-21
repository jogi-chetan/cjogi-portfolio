export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-2xl mx-auto">
      <div className="h-px w-16 bg-[#1F1F1F] mb-12" />

      <h2 className="font-heading text-3xl font-bold text-[#F5F5F5] mb-6">About</h2>

      <div className="space-y-4 text-[#9CA3AF] font-body leading-relaxed">
        <p>
          I'm Chetan Jogi — Senior Account Solution Engineer at{' '}
          <span className="text-[#00A1E0]">Salesforce</span>, building Agentforce and AI demos
          that show what's actually possible.
        </p>
        <p>
          When I'm not in demo mode, I write satire as{' '}
          <span className="text-[#F59E0B] italic">HumorousCJ</span> — personifying economic forces,
          tech companies, and geopolitical abstractions as interview subjects.
        </p>
        <p>
          This site is a living record of both: the things I build, and the things I think.
        </p>
      </div>

      <div className="flex gap-4 mt-10">
        <a
          href="https://github.com/jogi-chetan"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-heading font-medium text-[#6B7280] hover:text-[#F5F5F5] transition-colors"
        >
          GitHub →
        </a>
        <a
          href="https://chetanjogi.wordpress.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-heading font-medium text-[#6B7280] hover:text-[#F59E0B] transition-colors"
        >
          Original blog →
        </a>
      </div>
    </section>
  )
}
