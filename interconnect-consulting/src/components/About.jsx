const highlights = [
  {
    icon: '🛰️',
    title: 'Spacecraft Harness',
    desc: 'End-to-end wire harness design for satellite and launch vehicle programs — from schematic to ICD.',
  },
  {
    icon: '✈️',
    title: 'Aircraft Systems',
    desc: 'Avionics and airframe harness design with deep knowledge of DO-160 and MIL-spec environments.',
  },
  {
    icon: '⚡',
    title: 'Power Electronics',
    desc: 'Board-level power distribution, EMI/EMC design, and PCB layout for demanding aerospace environments.',
  },
  {
    icon: '📋',
    title: 'Project Engineering',
    desc: 'Requirements management, design reviews, and vendor coordination at the systems level.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <p className="text-electric-400 text-xs font-mono tracking-widest uppercase mb-4">
              About
            </p>
            <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
              Engineering experience where{' '}
              <span className="text-gradient">margins are zero</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              With over a decade of hands-on experience designing wire harnesses for spacecraft
              and aircraft programs, I bring systems-level thinking to every engagement. I've
              worked inside smaller space and aviation companies where engineers wear multiple
              hats — so I understand how to deliver quality work within real-world constraints.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              From connector selection and routing packages to power electronics and PCB design,
              Interconnect Consulting LLC provides the kind of focused, experienced engineering
              support that small and mid-size aerospace companies need — without the overhead of
              a large firm.
            </p>
            <div className="flex flex-wrap gap-3">
              {['IPC/WHMA-A-620', 'MIL-SPEC', 'DO-160', 'AS9100', 'EMI/EMC', 'CCA Design'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-navy-700 border border-navy-600 text-electric-400 text-xs font-mono"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right — highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="p-6 rounded-2xl bg-navy-800 border border-navy-700 hover:border-electric-500/40 transition-colors border-glow group"
              >
                <div className="text-3xl mb-3">{h.icon}</div>
                <h3 className="text-white font-semibold mb-2">{h.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
