const reasons = [
  {
    icon: '🎯',
    title: 'Hands-on, not hands-off',
    desc: 'You work directly with the engineer doing the work — not a project manager passing notes to a junior team.',
  },
  {
    icon: '🏗️',
    title: 'Built for smaller programs',
    desc: 'I understand the constraints of smaller space and aviation companies: tight budgets, lean teams, and fast schedules.',
  },
  {
    icon: '🔗',
    title: 'Systems-level thinking',
    desc: 'Interconnect touches everything. I design with the full system in mind — mechanical, thermal, EMI, and power.',
  },
  {
    icon: '📐',
    title: 'Deliverables that work',
    desc: 'Drawing packages, ICDs, and BOMs that your manufacturing team can actually build from — first time.',
  },
  {
    icon: '⚙️',
    title: 'Dual domain expertise',
    desc: 'Spacecraft and aircraft experience means I bring cross-domain solutions that single-domain engineers miss.',
  },
  {
    icon: '🤝',
    title: 'Flexible engagement',
    desc: 'Fixed-price projects, hourly consulting, or embedded support — structured around what your program needs.',
  },
]

export default function WhyUs() {
  return (
    <section id="why" className="py-28 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-electric-400 text-xs font-mono tracking-widest uppercase mb-4">
            Why Interconnect Consulting
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            The right fit for your program
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            There are a lot of engineering consultants. Here's what makes this engagement different.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="p-6 rounded-2xl bg-navy-800 border border-navy-700 hover:border-electric-500/30 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{r.icon}</div>
              <h3 className="text-white font-semibold mb-2">{r.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
