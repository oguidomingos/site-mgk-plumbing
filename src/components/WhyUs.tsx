import { Clock, Users, Heart, Star } from 'lucide-react'

const reasons = [
  {
    icon: Clock,
    title: '12+ Years Experience',
    desc: 'Over a decade of solving Phoenix plumbing challenges — from simple fixes to complex projects.',
    stat: '12+',
    unit: 'years',
  },
  {
    icon: Star,
    title: 'Same-Day Service',
    desc: "We show up when we say we will. Same-day appointments so you're never left waiting.",
    stat: 'Same',
    unit: 'day',
  },
  {
    icon: Heart,
    title: 'Family-Owned',
    desc: 'Run by Gerson Razo and family. We treat your home like our own — every single time.',
    stat: '100%',
    unit: 'family',
  },
  {
    icon: Users,
    title: '252 Nextdoor Faves',
    desc: "Our neighbors trust us. 252 faves on Nextdoor prove we're Phoenix's go-to plumber.",
    stat: '252',
    unit: 'faves',
  },
]

export default function WhyUs() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-dark-900/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_20%_50%,rgba(8,145,178,0.06),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Why MGK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Why Phoenix Chooses Us
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            We combine decades of expertise with genuine care for our community.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="group relative rounded-2xl bg-white/[0.03] border border-white/[0.06] p-7 text-center hover:bg-white/[0.06] hover:border-brand-500/20 transition-all duration-300"
              style={{ animation: `fade-in-up 0.5s ease ${0.1 * i}s both` }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600/10 border border-brand-500/20 mx-auto mb-5 group-hover:bg-brand-600/20 transition-colors duration-300">
                <r.icon className="h-7 w-7 text-brand-400" />
              </div>
              <div className="mb-3">
                <span className="text-3xl font-extrabold text-white">{r.stat}</span>
                <span className="text-sm font-medium text-brand-400 ml-1">{r.unit}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-2">{r.title}</h3>
              <p className="text-sm leading-relaxed text-dark-400">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
