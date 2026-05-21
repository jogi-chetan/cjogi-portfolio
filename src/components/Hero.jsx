export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      {/* Subtle dual-color radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#00A1E0]/8 via-[#F59E0B]/4 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl">
        {/* Headline */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6">
          <span className="text-[#F5F5F5]">I build things that work.</span>
          <br />
          <span className="text-[#F59E0B]">I write things that sting.</span>
        </h1>

        {/* Subheadline */}
        <p className="font-body text-lg sm:text-xl text-[#6B7280] mb-10 leading-relaxed">
          Agentforce + AI demos by day.{' '}
          <span className="text-[#F5F5F5]/70 italic">HumorousCJ</span> by night.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/#projects"
            className="px-6 py-3 rounded-lg bg-[#00A1E0] text-white font-heading font-semibold text-sm hover:bg-[#00A1E0]/90 transition-colors"
          >
            See my projects
          </a>
          <a
            href="/#writing"
            className="px-6 py-3 rounded-lg border border-[#F59E0B] text-[#F59E0B] font-heading font-semibold text-sm hover:bg-[#F59E0B]/10 transition-colors"
          >
            Read my writing
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6B7280]">
        <span className="text-xs font-body tracking-widest uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#6B7280] to-transparent" />
      </div>
    </section>
  )
}
