import { Award, MapPin, Wrench } from 'lucide-react'

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_20%,rgba(8,145,178,0.06),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <div
            className="relative"
            style={{ animation: 'fade-in-up 0.6s ease both' }}
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-brand-600/20 to-brand-800/10 border border-brand-500/10 p-10 sm:p-14">
              <div className="absolute -top-3 -right-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-600 shadow-2xl shadow-brand-600/25">
                <Award className="h-10 w-10 text-white" />
              </div>
              <div className="space-y-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-dark-800 border border-white/10">
                  <span className="text-3xl font-extrabold text-brand-400">GR</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Gerson Razo</h3>
                  <p className="text-brand-400 font-medium">Owner & Master Plumber</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-sm text-dark-300">
                    <MapPin className="h-3.5 w-3.5 text-brand-400" /> Phoenix, AZ
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-sm text-dark-300">
                    <Wrench className="h-3.5 w-3.5 text-brand-400" /> 12+ Years
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div style={{ animation: 'fade-in-up 0.6s ease 0.15s both' }}>
            <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
              Family Values, Professional Results
            </h2>
            <div className="space-y-4 text-dark-300 leading-relaxed">
              <p>
                MGK Plumbing was founded by <strong className="text-white">Gerson Razo</strong> with
                a simple belief: every homeowner deserves honest, high-quality plumbing at a fair price.
                What started as a one-man operation has grown into one of Phoenix's most trusted plumbing
                companies.
              </p>
              <p>
                As a family-owned business, we take every job personally. We show up on time, explain
                the problem clearly, offer upfront pricing, and leave your home cleaner than we found it.
                That's the MGK standard.
              </p>
              <p>
                With <strong className="text-white">252 Nextdoor faves</strong> and over{' '}
                <strong className="text-white">12 years</strong> of experience, our reputation speaks
                for itself. We're not just plumbers — we're your neighbors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
