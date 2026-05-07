const industries = [
  {
    icon: '🛰️',
    title: 'Small Satellites & CubeSats',
    desc: 'Harness and power design for smallsat programs where mass, volume, and schedule are always constrained.',
    tags: ['LEO/GEO', 'CubeSat', 'Smallsat'],
  },
  {
    icon: '🚀',
    title: 'Launch Vehicles',
    desc: 'High-reliability interconnect design for launch vehicle avionics, umbilicals, and stage separation systems.',
    tags: ['Avionics', 'Umbilical', 'Pyrotechnics'],
  },
  {
    icon: '✈️',
    title: 'Commercial & Military Aviation',
    desc: 'Airframe and avionics harness design compliant with DO-160 and MIL-W-22759 standards.',
    tags: ['DO-160', 'MIL-SPEC', 'Avionics'],
  },
  {
    icon: '🚁',
    title: 'UAV & eVTOL',
    desc: 'Lightweight harness and power electronics for unmanned and electric vertical takeoff platforms.',
    tags: ['UAV', 'eVTOL', 'Lightweight'],
  },
  {
    icon: '🛡️',
    title: 'Defense Systems',
    desc: 'Ruggedized interconnect and power solutions for defense electronics in harsh environments.',
    tags: ['MIL-STD', 'Ruggedized', 'ITAR'],
  },
  {
    icon: '🔬',
    title: 'R&D & Prototype Programs',
    desc: 'Fast-turn engineering support for early-stage programs that need experienced hands without long-term overhead.',
    tags: ['Prototype', 'R&D', 'Agile'],
  },
]

export default function Industries() {
  return (
    <section id="industries" className="py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-electric-400 text-xs font-mono tracking-widest uppercase mb-4">
            Industries
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            Programs I support
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From smallsat startups to established defense contractors — experience across the
            full spectrum of aerospace and defense programs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <div
              key={ind.title}
              className="p-6 rounded-2xl bg-navy-800 border border-navy-700 hover:border-electric-500/40 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4">{ind.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{ind.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{ind.desc}</p>
              <div className="flex flex-wrap gap-2">
                {ind.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-navy-700 text-electric-400 text-xs font-mono border border-navy-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
