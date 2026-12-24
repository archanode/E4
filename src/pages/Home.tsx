import { Link } from 'react-router-dom'
import Hero from '../components/home/Hero'
import PriceTag from '../components/ui/PriceTag'
import { findCourse } from '../data/courses'
import { Icon, IconBadge, Star, type IconName } from '../components/ui/Icon'

const courses = [
  {
    level: 'Beginner',
    title: 'Chess Foundations',
    desc: 'Master the rules, basic tactics, and fundamental strategies to start your chess journey.',
    courseId: 'chess-foundations',
    icon: 'pawn' as IconName,
  },
  {
    level: 'Intermediate',
    title: 'Tactical & Strategic Development',
    desc: 'Sharpen your tactics with patterns, combinations, and positional understanding.',
    courseId: 'intermediate-tactics',
    icon: 'knight' as IconName,
  },
  {
    level: 'Advanced',
    title: 'Advanced Chess Mastery',
    desc: 'Deep dive into advanced strategy, endgames, and opening theory at a high level.',
    courseId: 'advanced-strategy',
    icon: 'queen' as IconName,
  },
]

const testimonials = [
  {
    quote: 'E4 Chess Academy transformed my game completely. Within 6 months I gained 200 rating points and my confidence at the board has never been higher.',
    name: 'Marco Vella',
    title: 'Club Player · Malta',
    rating: 5,
  },
  {
    quote: 'The lessons here are world-class. Every session is insightful beyond measure — I understand chess at a completely different level now.',
    name: 'Isabelle Fontaine',
    title: 'Tournament Player · France',
    rating: 5,
  },
  {
    quote: 'My daughter went from a complete beginner to winning her school championship in one year. The junior program is simply outstanding.',
    name: 'John Camilleri',
    title: 'Parent · Malta',
    rating: 5,
  },
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />

      {/* ─── ABOUT SNIPPET ─── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-label mb-4">Who We Are</p>
            <h2 className="section-title mb-6">
              A Legacy of Chess<br />
              <span className="gold-gradient">Excellence</span>
            </h2>
            <div className="divider-gold mb-8" style={{ margin: '0 0 2rem 0' }} />
            <p className="text-gold-100/78 font-body leading-relaxed mb-6">
              E4 Chess Academy was founded on the belief that chess is more than a game — it is a discipline that builds
              focus, strategic thinking, and resilience. Our expert teachers bring
              world-class instruction to students of all ages and levels.
            </p>
            <p className="text-gold-100/78 font-body leading-relaxed mb-10">
              Whether you're picking up a chess piece for the first time or preparing for your next rated tournament,
              our structured programs and personalised coaching will take your game to the next level.
            </p>
            <Link to="/about" className="btn-outline">
              Our Story
            </Link>
          </div>

          {/* Chess board decoration */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Decorative chess board */}
              <div
                className="w-full h-full opacity-25 border border-gold-400/30 rounded-xl"
                style={{
                  backgroundImage: `repeating-conic-gradient(rgba(212,175,55,0.15) 0% 25%, transparent 0% 50%)`,
                  backgroundSize: '12.5% 12.5%',
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-e4-gold/45">
                <Icon name="queen" className="w-40 h-40" strokeWidth={1} />
              </div>
              <div className="absolute -inset-4 border border-gold-400/10" />
              <div className="absolute -inset-8 border border-gold-400/5" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── COURSES ─── */}
      <section className="py-24 px-6 bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Learn & Grow</p>
            <h2 className="section-title mb-4">Our Programs</h2>
            <div className="divider-gold mb-6" />
            <p className="text-gold-100/72 font-body max-w-2xl mx-auto">
              Structured curricula — from complete beginner to tournament competitor.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => {
              // Duration, lessons and price come from the shared course data.
              const course = findCourse(c.courseId)
              return (
              <div key={c.title} className="card-luxury p-6 flex flex-col">
                <div className="mb-5"><IconBadge name={c.icon} /></div>
                <span className="section-label text-xs mb-2">{c.level}</span>
                <h3 className="font-serif text-xl font-bold text-gold-100 mb-3">{c.title}</h3>
                <p className="text-sm text-gold-100/72 font-body leading-relaxed mb-6 flex-1">{c.desc}</p>
                {course && (
                  <div className="border-t border-gold-400/10 pt-4 mb-6">
                    <div className="flex justify-between text-xs text-gold-400/80 font-body mb-3">
                      <span>{course.duration}</span>
                      <span>{course.lessons}</span>
                    </div>
                    <PriceTag price={course.price} fullPrice={course.fullPrice} size="sm" />
                  </div>
                )}
                <Link to={`/courses/${c.courseId}`} className="btn-primary text-xs py-2.5 text-center">
                  Learn More
                </Link>
              </div>
              )
            })}
          </div>

          <div className="text-center mt-10">
            <Link to="/courses" className="btn-outline">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY E4 ─── */}
      <section className="py-24 px-6 bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Why Choose Us</p>
            <h2 className="section-title mb-4">The E4 Difference</h2>
            <div className="divider-gold" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: 'mortarboard' as IconName, title: 'Expert Instruction', desc: 'Learn directly from a titled player with years of competitive and teaching experience.' },
              { icon: 'book' as IconName, title: 'Structured Curriculum', desc: 'Every program follows a proven, GM-designed curriculum that builds skills systematically.' },
              { icon: 'trophy' as IconName, title: 'Tournament Pathway', desc: 'We prepare students for competitive play — from local club tournaments to FIDE-rated events.' },
              { icon: 'target' as IconName, title: 'Personalised Coaching', desc: 'Individual sessions tailored to your specific strengths, weaknesses, and goals.' },
              { icon: 'laptop' as IconName, title: 'Online / Offline Lessons', desc: 'Learn online from anywhere in the world or in person — whichever suits your schedule.' },
              { icon: 'chart' as IconName, title: 'Progress Tracking', desc: 'Monitor your improvement with detailed game analysis, performance reports, and milestone tracking.' },
            ].map((f) => (
              <div key={f.title} className="card-luxury p-7 flex gap-5">
                <IconBadge name={f.icon} />
                <div>
                  <h3 className="font-serif text-lg font-bold text-gold-100 mb-2">{f.title}</h3>
                  <p className="text-sm text-gold-100/72 font-body leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="section-label mb-4">Student Stories</p>
            <h2 className="section-title mb-4">What Our Students Say</h2>
            <div className="divider-gold" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="card-luxury p-8 flex flex-col">
                <div className="flex gap-1 mb-6" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} />
                  ))}
                </div>
                <p className="text-gold-100/80 font-body leading-relaxed italic flex-1 mb-8">"{t.quote}"</p>
                <div className="border-t border-gold-400/15 pt-6">
                  <div className="font-serif font-bold text-gold-100">{t.name}</div>
                  <div className="text-xs text-gold-400/60 font-body tracking-wide mt-1">{t.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 px-6 bg-dark-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06)_0%,transparent_70%)]" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="section-label mb-4">Begin Your Journey</p>
          <h2 className="section-title mb-6">
            Ready to Elevate<br />
            <span className="gold-gradient">Your Game?</span>
          </h2>
          <div className="divider-gold mb-8" />
          <p className="text-gold-100/75 font-body leading-relaxed mb-10 max-w-xl mx-auto">
            Join hundreds of students who have transformed their chess with E4 Academy's world-class coaching.
            Your first move starts here.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="btn-primary">
              Enroll Now
            </Link>
            <Link to="/contact" className="btn-outline">
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
