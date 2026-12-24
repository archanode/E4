import { Link } from 'react-router-dom'
import { findCourse } from '../../data/courses'
import type { PortalCourse } from '../../data/portal'
import { Icon, IconBadge } from '../ui/Icon'

/** The student's courses. Each card opens that course's full lesson list. */
export default function MyCourses({ courses }: { courses: PortalCourse[] }): React.JSX.Element {
  return (
    <section>
      <h2 className="font-serif text-xl font-bold text-gold-100 mb-5 flex items-center gap-3">
        My Courses
        <Link to="/courses" className="text-xs text-gold-400 font-body font-normal hover:underline ml-auto">Browse more</Link>
      </h2>
      {courses.length === 0 && (
        <div className="card-luxury p-8 text-gold-100/80 font-body">
          <p className="mb-5">No course is linked to your account yet. If you have already enrolled, contact us and we will unlock it.</p>
          <Link to="/contact" className="btn-outline">Contact Us</Link>
        </div>
      )}
      <div className="space-y-4">
        {courses.map(({ id }) => {
          const course = findCourse(id)
          if (!course) return null
          return (
            <Link key={id} to={`/portal?course=${id}`} className="card-luxury p-6 flex items-center gap-5">
              <IconBadge name={course.icon} />
              <span className="flex-1 min-w-0">
                <span className="block font-body text-xs font-bold uppercase tracking-wide text-gold-400 mb-1">Level {course.number} · {course.level}</span>
                <span className="block font-serif text-lg font-bold text-gold-100">{course.title}</span>
                <span className="block text-sm text-gold-100/70 font-body">{course.lessons} · {course.duration}</span>
              </span>
              <Icon name="arrowRight" className="w-5 h-5 shrink-0 text-gold-400" />
            </Link>
          )
        })}
      </div>
    </section>
  )
}
