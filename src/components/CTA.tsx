import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-dark-950 to-dark-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(8,145,178,0.15),transparent)]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div
          className="rounded-3xl bg-white/[0.03] border border-white/[0.08] p-10 sm:p-16"
          style={{ animation: 'scale-in 0.6s ease both' }}
        >
          <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Ready to Get Started?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
            Plumbing Problem?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">
              We're On It.
            </span>
          </h2>
          <p className="text-lg text-dark-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Don't let a plumbing issue ruin your day. Call MGK Plumbing for fast, affordable,
            same-day service. Free estimates — no surprises.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+16028142878"
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-brand-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-brand-600/25 hover:bg-brand-500 hover:shadow-brand-500/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Phone className="h-5 w-5" />
              (602) 814-2878
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white/5 border border-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
            >
              Send a Message
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
