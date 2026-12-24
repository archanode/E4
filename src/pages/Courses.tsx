import { Link } from 'react-router-dom'
import CourseFacts from '../components/courses/CourseFacts'
import CourseFilter from '../components/courses/CourseFilter'
import PageHero from '../components/ui/PageHero'
import PriceTag from '../components/ui/PriceTag'
import { IconBadge } from '../components/ui/Icon'
import { courses } from '../data/courses'

export default function Courses(): React.JSX.Element {
  return (
    <div>
      <PageHero label="Learn Chess" title="Our Programs">
        Structured curricula for every level — from first moves to tournament glory.
      </PageHero>

      <section className="py-3 sm:py-4 px-5 border-b border-gold-400/15 sticky top-20 z-30 bg-dark-900/95 backdrop-blur-md">
        <CourseFilter />
      </section>

      {/* Short descriptions. The whole card opens the course overview. */}
      <section className="py-16 sm:py-20 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((c) => (
            <article key={c.id} className="card-luxury relative flex flex-col p-8">
              <IconBadge name={c.icon} />
              <p className="mt-6 mb-2 font-body text-[13px] font-bold uppercase tracking-wide text-gold-400">
                Level {c.number} <span aria-hidden="true" className="mx-1">·</span> {c.level}
              </p>
              <h2 className="font-serif text-2xl text-gold-100 mb-2">
                {/* The ::after layer stretches this link over the whole card. */}
                <Link to={`/courses/${c.id}`} className="after:absolute after:inset-0 after:rounded-xl after:content-['']">
                  {c.title}
                </Link>
              </h2>
              <p className="font-serif text-lg text-gold-400 mb-4">{c.tagline}</p>
              <p className="font-body text-[15px] leading-relaxed text-gold-100/80 mb-8">{c.desc}</p>
              <div className="mt-auto border-t border-gold-400/15 pt-6">
                <CourseFacts course={c} />
                <div className="mt-8 flex items-start justify-between gap-3">
                  <PriceTag price={c.price} fullPrice={c.fullPrice} size="sm" stacked />
                  <Link to="/register" className="btn-primary relative z-10 shrink-0 !text-sm !py-2.5 !px-5">Enroll Now</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-dark-800 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="section-label mb-4">Not Sure Where to Start?</p>
          <h2 className="section-title mb-6">Let Us Help You Choose</h2>
          <div className="divider-gold mb-8" />
          <p className="text-gold-100/75 font-body mb-8 leading-relaxed">
            Tell us about your level and goals, and we'll find the right program for you.
          </p>
          <Link to="/contact" className="btn-primary">Contact Us</Link>
        </div>
      </section>
    </div>
  )
}
