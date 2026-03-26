import { Phone, ArrowRight, Star, Shield } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(8,145,178,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(6,182,212,0.08),transparent)]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full bg-brand-600/10 border border-brand-500/20 px-4 py-2 mb-8"
            style={{ animation: 'fade-in-up 0.6s ease both' }}
          >
            <Star className="h-4 w-4 text-brand-400 fill-brand-400" />
            <span className="text-sm font-medium text-brand-300">
              252 Nextdoor Faves · Phoenix, AZ
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
            style={{ animation: 'fade-in-up 0.6s ease 0.1s both' }}
          >
            Phoenix's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">
              Trusted
            </span>{' '}
            Plumber
          </h1>

          {/* Subheadline */}
          <p
            className="mt-6 text-lg sm:text-xl text-dark-300 max-w-2xl leading-relaxed"
            style={{ animation: 'fade-in-up 0.6s ease 0.2s both' }}
          >
            Family-owned &amp; operated for over 12 years. From emergency repairs
            to full repiping, MGK Plumbing delivers fast, honest, and affordable
            service — guaranteed same-day.
          </p>

          {/* CTAs */}
          <div
            className="mt-10 flex flex-col sm:flex-row gap-4"
            style={{ animation: 'fade-in-up 0.6s ease 0.3s both' }}
          >
            <a
              href="tel:+16028142878"
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-brand-600 px-8 py-4 text-lg font-semibold text-white shadow-2xl shadow-brand-600/25 hover:bg-brand-500 hover:shadow-brand-500/30 hover:-translate-y-0.5 transition-all duration-200"
            >
              <Phone className="h-5 w-5" />
              Call Now — Free Quote
            </a>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white/5 border border-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
            >
              View Services
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Trust Strip */}
          <div
            className="mt-14 flex flex-wrap gap-x-8 gap-y-4"
            style={{ animation: 'fade-in-up 0.6s ease 0.4s both' }}
          >
            {[
              { icon: Shield, text: 'Licensed & Insured' },
              { icon: Star, text: '5-Star Rated' },
              { icon: Phone, text: 'Same-Day Service' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-dark-400">
                <Icon className="h-4 w-4 text-brand-500" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
