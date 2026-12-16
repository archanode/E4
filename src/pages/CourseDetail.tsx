import { useParams, Link } from 'react-router-dom'
import { findCourse } from '../data/courses'
import NotFound from './NotFound'
import PriceTag from '../components/ui/PriceTag'
import PageHero from '../components/ui/PageHero'
import { Diamond } from '../components/ui/Icon'
import { IconBadge } from '../components/ui/Icon'

export default function CourseDetail() {
  const { id } = useParams()
  const course = findCourse(id)

  // Unknown course ids render the 404 page (no prerendered file exists for them,
  // so Netlify also answers with status 404).
  if (!course) return <NotFound />

  const facts = [
    { label: 'Duration', value: course.duration },
    { label: 'Lessons', value: course.lessons },
    { label: 'Price', value: <PriceTag price={course.price} fullPrice={course.fullPrice} size="sm" align="center" /> },
    { label: 'Format', value: course.format },
    { label: 'Age Group', value: course.ageGroup },
  ]

  return (
    <div>
      <PageHero top={<IconBadge name={course.icon} size="lg" />} label={course.level} title={course.title}>
        {course.desc}
      </PageHero>

      {/* Key facts */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {facts.map((f) => (
            <div key={f.label} className="card-luxury p-6 text-center">
              <span className="text-xs text-gold-400 uppercase tracking-widest font-body block mb-2">{f.label}</span>
              <div className="text-sm text-gold-100/70 font-body">{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 px-6 bg-dark-800">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-label mb-4">Curriculum</p>
            <h2 className="section-title mb-4">What You Will Learn</h2>
            <div className="divider-gold" />
          </div>
          <ul className="card-luxury p-8 space-y-3">
            {course.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-gold-100/80 font-body">
                <Diamond />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="section-label mb-4">Not Sure Where to Start?</p>
          <h2 className="section-title mb-6">Book a Free First Lesson</h2>
          <div className="divider-gold mb-8" />
          <p className="text-gold-100/75 font-body mb-8 leading-relaxed">
            Your first lesson is on us. We'll get to know your level and find the perfect program for your goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary">Book a Free First Lesson</Link>
            <Link to="/courses" className="btn-outline">Back to Courses</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
