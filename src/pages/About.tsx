import { Link } from 'react-router-dom'
import elenaPhoto from '../../elena.jpg'
import PageHero from '../components/ui/PageHero'
import { Icon, IconBadge, type IconName } from '../components/ui/Icon'

const values = [
  { icon: 'queen' as IconName, title: 'Excellence', desc: 'We hold ourselves to the highest standard in everything — coaching quality, student care, and results.' },
  { icon: 'pawn' as IconName, title: 'Integrity', desc: 'We value fairness, respect and personal responsibility, both on and beyond the chessboard.' },
  { icon: 'mortarboard' as IconName, title: 'Education', desc: 'We are educators first. Chess is our medium for teaching focus, discipline, and strategic thinking.' },
  { icon: 'community' as IconName, title: 'Community', desc: 'We foster a warm, welcoming community where players of all levels belong and thrive together.' },
]

export default function About() {
  return (
    <div>
      <PageHero label="Our Story" title="About E4 Chess Academy" nextBg="#003c44" />

      {/* Story */}
      <section className="py-20 px-6 bg-dark-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-4">How It Started</p>
            <h2 className="font-serif text-4xl font-bold text-gold-100 mb-6">A Vision for Chess Excellence</h2>
            <div className="space-y-4 text-gold-100/78 font-body leading-relaxed">
              <p>
                E4 Chess Academy was founded on the belief that structured, high-quality chess education
                can unlock potential in students far beyond the chessboard.
              </p>
              <p>
                What began as a small group of dedicated students has grown into a thriving academy serving
                players of all ages — from children taking their first steps in chess to competitive adults aiming for titles.
              </p>
              <p>
                Our approach combines a rigorous, structured curriculum with personalised mentoring — ensuring every
                student gets the guidance they need to progress at their own pace while being held to the highest standards.
              </p>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-2xl border border-gold-400/25 flex items-center justify-center bg-dark-700 relative text-e4-gold/40">
              <Icon name="king" className="w-36 h-36" strokeWidth={1} />
              <div className="absolute top-4 left-4 w-full h-full rounded-2xl border border-gold-400/15" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">What We Stand For</p>
            <h2 className="section-title mb-4">Our Values</h2>
            <div className="divider-gold" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card-luxury p-8 text-center">
                <div className="flex justify-center mb-5"><IconBadge name={v.icon} /></div>
                <h3 className="font-serif text-xl font-bold text-gold-100 mb-3">{v.title}</h3>
                <p className="text-sm text-gold-100/72 font-body leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teacher */}
      <section className="py-24 px-6 bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Who You'll Learn From</p>
            <h2 className="section-title mb-4">Meet Your Teacher</h2>
            <div className="divider-gold" />
          </div>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="border-2 border-gold-400/40 overflow-hidden rounded-2xl">
                  <img src={elenaPhoto} alt="Elena Ghitza" className="w-64 sm:w-72 md:w-96 object-contain" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border border-gold-400/15 -z-10" />
                <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl border border-gold-400/10 -z-10" />
              </div>
            </div>
            {/* Bio */}
            <div>
              <p className="section-label mb-3">FIDE Lead School Instructor · National Arbiter · Educator</p>
              <h3 className="font-serif text-4xl font-bold text-gold-100 mb-2">Elena Ghitza</h3>
              <p className="text-gold-400 font-body tracking-wide mb-6">Founder &amp; Lead Instructor · E4 Chess Academy</p>
              <div className="divider-gold mb-8" style={{ margin: '0 0 2rem 0' }} />
              <div className="space-y-4 text-gold-100/78 font-body leading-relaxed mb-8">
                <p>
                  Elena Ghitza is a FIDE Lead School Instructor and National Chess Arbiter with extensive national and
                  international competitive experience. She has proudly represented Malta at two Chess Olympiads —
                  Budapest 2024 and Samarkand 2026.
                </p>
                <p>
                  Combining her background in psychology with her expertise in chess education, Elena brings a
                  structured, personalised and thoughtful approach to teaching.
                </p>
                <p>
                  She believes that chess is far more than a game — it is a universal language that connects people
                  across cultures, generations and borders. Rooted in centuries of history and intellectual tradition,
                  chess creates meaningful human connections and opportunities for learning, personal growth and
                  cultural exchange that extend far beyond the 64 squares of the chessboard.
                </p>
                <p>
                  Her educational philosophy focuses on developing strategic thinking, independent decision-making,
                  confidence and emotional resilience.
                </p>
                <p>
                  At E4 Chess Academy, her mission is to develop not only stronger chess players, but also more
                  thoughtful, curious and independent minds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-title mb-6">Ready to Join Our Community?</h2>
          <div className="divider-gold mb-8" />
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn-primary">Enroll Today</Link>
            <Link to="/contact" className="btn-outline">Get in Touch</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
