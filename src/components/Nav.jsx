const links = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Writing', href: '/#writing' },
  { label: 'Musings', href: '/#musings' },
  { label: 'About', href: '/#about' },
]

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0A0A0A]/80 backdrop-blur-sm border-b border-[#1F1F1F]">
      <a
        href="/"
        className="font-heading font-semibold text-[#F5F5F5] tracking-tight hover:text-[#00A1E0] transition-colors"
      >
        Chetan Jogi
      </a>
      <ul className="flex gap-6 list-none m-0 p-0">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="text-sm text-[#6B7280] hover:text-[#F5F5F5] transition-colors font-body"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
