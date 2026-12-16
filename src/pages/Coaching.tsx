import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import PriceTag from '../components/ui/PriceTag'
import { PRIVATE_LESSON_PRICE, PRIVATE_PACKAGE } from '../data/pricing'
import { Diamond } from '../components/ui/Icon'
import { IconBadge, type IconName } from '../components/ui/Icon'

// The 4-lesson package is the entry point; single lessons are top-ups for
// students who already bought a course or the package.
const packages = [
  {
    title: '4-Lesson Package',
    icon: 'queen' as IconName,
    price: PRIVATE_PACKAGE.price,
    fullPrice: PRIVATE_PACKAGE.fullPrice,
    per: `${PRIVATE_PACKAGE.lessons} lessons`,
    desc: 'Four private lessons, the best way to start one-to-one coaching and improve your game consistently.',
    features: ['4 × 60-minute lessons', 'Custom study plan', 'Ongoing game analysis', 'Progress notes after each session', 'WhatsApp support'],
    cta: 'Get the Package',
    featured: true,
  },
  {
    title: 'Single Lesson',
    icon: 'pawn' as IconName,
    price: PRIVATE_LESSON_PRICE,
    per: 'lesson',
    desc: 'Extra private lessons for enrolled students. Available once you have bought a group course or the 4-lesson package.',
    features: ['60-minute session', 'Any topic of your choice', 'Game analysis included', 'Session recording available', 'Progress notes after each session'],
    cta: 'Book a Lesson',
    note: 'For enrolled students only',
  },
]

export default function Coaching() {
  return (
    <div>
      <PageHero label="One-on-One" title="Private Lessons">
        Individual lessons with titled players — tailored exactly to your level, goals, and schedule.
      </PageHero>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Simple Process</p>
            <h2 className="section-title mb-4">How It Works</h2>
            <div className="divider-gold" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Free First Lesson', desc: 'Your first lesson is on us — we get to know your level, discuss your goals, and start playing.' },
              { step: '02', title: 'Custom Plan', desc: 'Your teacher builds a personalised study plan targeting your specific weaknesses and goals.' },
              { step: '03', title: 'Start Improving', desc: 'Begin your lessons and track measurable progress with regular game analysis and feedback.' },
            ].map((s) => (
              <div key={s.step} className="card-luxury p-8 text-center relative">
                <div className="font-serif text-5xl font-bold text-gold-400/40 mb-4">{s.step}</div>
                <h3 className="font-serif text-lg font-bold text-gold-100 mb-3">{s.title}</h3>
                <p className="text-sm text-gold-100/72 font-body leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 px-6 bg-dark-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Choose Your Path</p>
            <h2 className="section-title mb-4">Lesson Packages</h2>
            <div className="divider-gold" />
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {packages.map((p) => (
              <div
                key={p.title}
                className={`relative flex flex-col ${p.featured ? 'card-luxury border-gold-400/50 shadow-[0_0_40px_rgba(223,192,128,0.14)]' : 'card-luxury'}`}
              >
                {p.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#ebd29a] via-gold-400 to-[#cda862] text-e4-ocean text-xs font-bold font-body px-6 py-1.5 tracking-widest uppercase shadow-md">
                    Best Value
                  </div>
                )}
                <div className="p-8 border-b border-gold-400/10 text-center">
                  <div className="flex justify-center mb-5"><IconBadge name={p.icon} /></div>
                  <h3 className="font-serif text-2xl font-bold text-gold-100 mb-2">{p.title}</h3>
                  <p className="text-sm text-gold-100/72 font-body mb-6">{p.desc}</p>
                  <PriceTag price={p.price} fullPrice={p.fullPrice} per={p.per} size="lg" align="center" />
                  {p.note && <p className="mt-3 text-xs uppercase tracking-widest text-e4-gold font-body">{p.note}</p>}
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <ul className="space-y-3 mb-8 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-gold-100/80 font-body">
                        <Diamond />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={p.featured ? 'btn-primary text-center' : 'btn-outline text-center'}>
                    {p.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Format */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-16">
            <p className="section-label mb-4">How We Meet</p>
            <h2 className="section-title mb-4">Session Format</h2>
            <div className="divider-gold" />
          </div>
          <div className="card-luxury p-10">
            <div className="flex justify-center mb-6"><IconBadge name="laptop" size="lg" /></div>
            <h3 className="font-serif text-2xl font-bold text-gold-100 mb-4">Online via Video</h3>
            <p className="text-gold-100/75 font-body leading-relaxed">
              All private lessons are conducted online via Zoom or Google Meet, using Lichess or Chess.com for the board.
              Train from anywhere in the world — all you need is a device and an internet connection.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-dark-800 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-title mb-6">Book Your Free First Lesson</h2>
          <div className="divider-gold mb-8" />
          <p className="text-gold-100/75 font-body mb-8">
            Your first lesson is completely free — no commitment, no pressure. Just chess.
          </p>
          <Link to="/contact" className="btn-primary">Book Free First Lesson</Link>
        </div>
      </section>
    </div>
  )
}
