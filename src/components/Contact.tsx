import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const info = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(602) 814-2878',
    href: 'tel:+16028142878',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'gersonrazo@gmail.com',
    href: 'mailto:gersonrazo@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Phoenix, AZ & Surrounding Areas',
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat 7 AM – 7 PM · Emergency 24/7',
    href: undefined,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-dark-900/50" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Reach out today for a free estimate. No job is too big or too small.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((item, i) => (
            <div
              key={item.label}
              className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-7 text-center hover:bg-white/[0.06] hover:border-brand-500/20 transition-all duration-300"
              style={{ animation: `fade-in-up 0.5s ease ${0.1 * i}s both` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/10 border border-brand-500/20 mx-auto mb-4 group-hover:bg-brand-600/20 transition-colors duration-300">
                <item.icon className="h-6 w-6 text-brand-400" />
              </div>
              <p className="text-sm font-medium text-dark-500 uppercase tracking-wider mb-1">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-white font-semibold hover:text-brand-400 transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-white font-semibold">{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
