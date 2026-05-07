const steps = [
  {
    number: '01',
    title: 'Discovery',
    desc: 'We start with a free call to understand your program, timeline, and technical requirements. No commitment required.',
    detail: 'Program scope · Schedule · Deliverable format · Standards compliance needs',
  },
  {
    number: '02',
    title: 'Proposal & Scope',
    desc: 'I provide a clear statement of work with defined deliverables, schedule, and fixed or hourly pricing — no surprises.',
    detail: 'SOW · Deliverable list · Schedule · Pricing',
  },
  {
    number: '03',
    title: 'Design & Development',
    desc: 'Engineering work begins with regular check-ins. You get visibility into progress without micromanaging.',
    detail: 'Schematic capture · Routing · Analysis · Drawing packages',
  },
  {
    number: '04',
    title: 'Review & Iteration',
    desc: 'Formal design reviews at key milestones. I incorporate feedback and document all changes with revision control.',
    detail: 'PDR / CDR support · Redlines · Rev control',
  },
  {
    number: '05',
    title: 'Delivery',
    desc: 'Final deliverables handed off in your preferred format — native CAD files, PDFs, or integrated into your PLM system.',
    detail: 'Drawing release · BOM · ICD · Test procedures',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-28 bg-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-electric-400 text-xs font-mono tracking-widest uppercase mb-4">
            How It Works
          </p>
          <h2 className="text-4xl font-bold text-white mb-4">
            A straightforward process
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Designed to fit into your existing program flow — not add overhead to it.
          </p>
        </div>

        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-electric-500/60 via-electric-500/20 to-transparent hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={step.number} className="relative flex gap-8 items-start group">
                {/* Step number bubble */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl bg-navy-900 border-2 border-electric-500/40 group-hover:border-electric-400 flex items-center justify-center transition-colors">
                  <span className="font-mono text-electric-400 font-bold text-sm">{step.number}</span>
                </div>

                {/* Content */}
                <div className="flex-1 pb-2 pt-3">
                  <h3 className="text-white font-bold text-xl mb-2">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-3">{step.desc}</p>
                  <p className="text-xs font-mono text-electric-500/70 tracking-wide">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
