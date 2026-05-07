export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 border-t border-navy-700 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-electric-500 flex items-center justify-center font-mono font-bold text-white text-xs">
            IC
          </div>
          <span className="text-gray-400 text-sm">
            Interconnect Consulting LLC
          </span>
        </div>

        <nav className="flex gap-6">
          {['About', 'Services', 'Industries', 'Process', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-500 hover:text-electric-400 text-xs transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <p className="text-gray-600 text-xs">
          © {year} Interconnect Consulting LLC. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
