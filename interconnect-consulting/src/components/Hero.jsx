export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900"
    >
      {/* Animated grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-electric-500/10 via-transparent to-transparent" />

      {/* Floating circuit nodes */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-electric-400 opacity-60 animate-pulse" />
      <div className="absolute top-1/3 right-16 w-3 h-3 rounded-full bg-electric-500 opacity-40 animate-pulse delay-300" />
      <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-accent opacity-50 animate-pulse delay-700" />
      <div className="absolute bottom-1/4 right-1/3 w-2 h-2 rounded-full bg-electric-400 opacity-50 animate-pulse delay-500" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-electric-500/40 bg-electric-500/10 text-electric-400 text-xs font-mono tracking-widest uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-electric-400 animate-pulse" />
          Aerospace &amp; Defense Engineering
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Precision{' '}
          <span className="text-gradient">Interconnect</span>
          <br />
          Engineering
        </h1>

        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Spacecraft and aircraft harness design expertise — from wire routing and connector
          selection to power electronics and PCB design. Hands-on experience built at the
          systems level for space and aviation programs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="px-8 py-4 rounded-xl bg-electric-500 hover:bg-electric-400 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-electric-500/25 hover:shadow-electric-400/40"
          >
            Request a Consultation
          </a>
          <a
            href="#services"
            className="px-8 py-4 rounded-xl border border-electric-500/40 hover:border-electric-400 text-electric-400 hover:text-electric-300 font-semibold text-base transition-all duration-200"
          >
            View Services
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[
            { value: '15+', label: 'Years Experience' },
            { value: 'Space & Air', label: 'Dual Domain' },
            { value: 'Full Lifecycle', label: 'Design to Delivery' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-electric-400">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy-900 to-transparent" />
    </section>
  )
}
