import {
  Wrench,
  Flame,
  Pipette,
  CircleDot,
  Bath,
  Waves,
} from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Emergency Plumbing',
    desc: 'Burst pipes, major leaks, sewer backups — we respond fast when you need us most, 24/7.',
  },
  {
    icon: Flame,
    title: 'Water Heater Service',
    desc: 'Repair, replacement, and new installations for tank and tankless water heaters.',
  },
  {
    icon: Pipette,
    title: 'Drain Cleaning',
    desc: 'Professional drain clearing with hydro-jetting and camera inspections for lasting results.',
  },
  {
    icon: CircleDot,
    title: 'Pipe Repair',
    desc: 'Leak detection, slab leak repair, and trenchless pipe solutions to protect your property.',
  },
  {
    icon: Bath,
    title: 'Fixture Installation',
    desc: 'Faucets, toilets, sinks, showers — expert installation and upgrades for every room.',
  },
  {
    icon: Waves,
    title: 'Repiping',
    desc: 'Complete whole-home repiping with modern materials for improved water pressure and quality.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_0%,rgba(8,145,178,0.08),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Full-Service Plumbing Solutions
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            From quick fixes to complex projects, MGK Plumbing handles it all with skill and integrity.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-2xl bg-white/[0.03] border border-white/[0.06] p-7 hover:bg-white/[0.06] hover:border-brand-500/20 transition-all duration-300"
              style={{ animation: `fade-in-up 0.5s ease ${0.1 * i}s both` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 border border-brand-500/20 mb-5 group-hover:bg-brand-600/20 group-hover:border-brand-500/30 transition-colors duration-300">
                <s.icon className="h-6 w-6 text-brand-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
