export default function Footer() {
  return (
    <footer className="border-t border-[#1F1F1F] py-8 px-6 text-center">
      <p className="text-xs text-[#6B7280] font-mono">
        © {new Date().getFullYear()} Chetan Jogi · Built with React + Vite
      </p>
    </footer>
  )
}
