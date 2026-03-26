import { Droplets, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-dark-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600">
                <Droplets className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                MGK <span className="text-brand-400">Plumbing</span>
              </span>
            </a>
            <p className="text-sm text-dark-400 max-w-sm leading-relaxed">
              Phoenix's trusted family-owned plumber. 12+ years of honest, reliable service.
              Licensed, insured, and dedicated to our community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {['Services', 'About', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-dark-400 hover:text-brand-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+16028142878"
                  className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" /> (602) 814-2878
                </a>
              </li>
              <li>
                <a
                  href="mailto:gersonrazo@gmail.com"
                  className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" /> gersonrazo@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-dark-500">
            &copy; {year} MGK Plumbing. All rights reserved.
          </p>
          <p className="text-xs text-dark-600">
            Phoenix, AZ · Licensed &amp; Insured
          </p>
        </div>
      </div>
    </footer>
  )
}
