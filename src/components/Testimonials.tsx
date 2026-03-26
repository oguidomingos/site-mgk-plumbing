import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Maria G.',
    location: 'Laveen, AZ',
    text: "Gerson came out the same day I called. Fixed our kitchen leak fast and even checked the rest of our pipes to make sure everything was fine. Best plumber we've ever used!",
  },
  {
    name: 'David T.',
    location: 'Glendale, AZ',
    text: "Our water heater went out on a Saturday night. MGK Plumbing was here first thing Sunday. Fair price, great work, and super friendly. Can't recommend them enough.",
  },
  {
    name: 'Sarah L.',
    location: 'Tempe, AZ',
    text: 'We had MGK repipe our entire house. Gerson and his team were professional, neat, and finished ahead of schedule. Our water pressure is amazing now. 10/10.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-dark-900/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(8,145,178,0.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-brand-400 text-sm font-semibold tracking-widest uppercase mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What Our Neighbors Say
          </h2>
          <p className="mt-4 text-lg text-dark-400">
            Real feedback from real Phoenix homeowners.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="relative rounded-2xl bg-white/[0.03] border border-white/[0.06] p-7 hover:bg-white/[0.06] hover:border-brand-500/20 transition-all duration-300"
              style={{ animation: `fade-in-up 0.5s ease ${0.1 * i}s both` }}
            >
              <Quote className="h-8 w-8 text-brand-600/30 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 text-brand-400 fill-brand-400" />
                ))}
              </div>
              <p className="text-dark-300 leading-relaxed mb-6">"{t.text}"</p>
              <div className="border-t border-white/5 pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-dark-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
