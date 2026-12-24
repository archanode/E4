import { useParams, Link } from 'react-router-dom'
import { findCourse } from '../data/courses'
import { getModules } from '../data/curriculum'
import NotFound from './NotFound'
import CourseFacts from '../components/courses/CourseFacts'
import CourseFilter from '../components/courses/CourseFilter'
import ModuleCard from '../components/courses/ModuleCard'
import PriceTag from '../components/ui/PriceTag'
import { Icon } from '../components/ui/Icon'

/** Course overview: short description on the left, curriculum overview on the right. */
export default function CourseDetail(): React.JSX.Element {
  const { id } = useParams()
  const course = findCourse(id)

  // Unknown course ids render the 404 page (no prerendered file exists for them,
  // so Netlify also answers with status 404).
  if (!course) return <NotFound />

  const modules = getModules(course.id)

  return (
    <div className="min-h-screen pt-20 pb-12 bg-[linear-gradient(90deg,#042d32_0%,#0a383d_40%,#10494e_100%)]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="border-t border-[#8fa89a]/50 pt-2 pb-2">
          <CourseFilter />
        </div>

        <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,8fr)]">
          <div className="lg:pr-7 pt-4 pb-10 lg:pb-0">
            <p className="font-body text-[13px] font-bold uppercase tracking-wide text-gold-400 mb-2">
              Level {course.number} <span aria-hidden="true" className="mx-1">·</span> {course.level}
            </p>
            <h1 className="font-serif text-4xl lg:text-[clamp(1.75rem,2.6vw,2.25rem)] font-normal leading-tight text-gold-100 mb-2">{course.title}</h1>
            <p className="font-serif text-lg text-gold-400 mb-4">{course.tagline}</p>
            <p className="font-body text-[17px] leading-relaxed lg:text-base text-gold-100/80 mb-7">{course.desc}</p>
            <CourseFacts course={course} />
            <div className="mt-7">
              <PriceTag price={course.price} fullPrice={course.fullPrice} />
            </div>
            <Link to="/register" className="btn-primary mt-5 !px-8">Enroll Now</Link>
          </div>

          <div className="lg:border-l border-[#8fa89a]/50 lg:pl-7">
            <h2 className="font-serif text-3xl font-normal leading-tight text-gold-100 mb-1">Curriculum Overview</h2>
            <p className="font-body text-[15px] text-gold-100/80 mb-3">{course.overview}</p>
            <div className="space-y-2">
              {modules.map((m) => <ModuleCard key={m.numeral} module={m} compact={modules.length > 4} />)}
            </div>
            <p className="mt-3 pt-3 border-t border-[#8fa89a]/40 flex items-center gap-2 font-body text-[13px] text-gold-400">
              <Icon name="lock" className="w-4 h-4 shrink-0" />
              Full curriculum and learning materials available to enrolled students.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
