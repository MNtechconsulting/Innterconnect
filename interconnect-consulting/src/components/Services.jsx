const services = [
  {
    category: 'Interconnect & Harness Design',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'from-electric-500 to-electric-600',
    items: [
      'Wire harness design & routing packages',
      'Connector selection & interface control documents (ICD)',
      'Schematic capture & wiring diagrams',
      'IPC/WHMA-A-620 & MIL-spec compliance',
      'Harness drawing packages (formboard, assembly)',
      'Shielding, grounding & bonding analysis',
      'Weight & length optimization',
      'Vendor coordination & BOM generation',
    ],
  },
  {
    category: 'Power Electronics & PCB Design',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    color: 'from-amber-500 to-orange-500',
    items: [
      'Power distribution architecture & analysis',
      'DC/DC converter & regulator design',
      'EMI/EMC design & filtering',
      'PCB layout for high-reliability environments',
      'Thermal analysis & derating review',
      'Fault protection & current limiting',
      'Board-level power budgets',
      'Design for manufacturability (DFM) review',
    ],
  },
  {
    category: 'Project & Systems Engineering',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    color: 'from-violet-500 to-purple-600',
    items: [
      'Requirements capture & traceability',
      'Preliminary & critical design reviews (PDR/CDR)',
      'Technical documentation & drawing packages',
      'Supplier & subcontractor technical oversight',
      'Risk identification & mitigation',
      'AS9100 process support',
      'Design-to-cost analysis',
      'Failure mode & effects analysis (FMEA)',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-electric-400 text-xs font-mono tracking-widest uppercase mb-4">
            Services
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            What I deliver
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Focused engineering services for space and aviation programs — from a single
            harness drawing package to full power electronics design.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <div
              key={svc.category}
              className="rounded-2xl bg-navy-900 border border-navy-700 hover:border-electric-500/30 transition-all duration-300 overflow-hidden group"
            >
              {/* Card header */}
              <div className={`p-6 bg-gradient-to-br ${svc.color} bg-opacity-10`}>
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${svc.color} text-white mb-4`}>
                  {svc.icon}
                </div>
                <h3 className="text-white font-bold text-lg">{svc.category}</h3>
              </div>

              {/* Card body */}
              <ul className="p-6 space-y-3">
                {svc.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-400 text-sm">
                    <span className="mt-1 w-1.5 h-1.5 rounded-full bg-electric-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <p className="text-gray-400 mb-5">
            Not sure which service fits your project? Let's talk through it.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 rounded-xl bg-electric-500 hover:bg-electric-400 text-white font-semibold transition-colors shadow-lg shadow-electric-500/20"
          >
            Schedule a Free Discovery Call
          </a>
        </div>
      </div>
    </section>
  )
}
