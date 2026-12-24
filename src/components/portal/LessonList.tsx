import { Link } from 'react-router-dom'
import type { Course } from '../../data/courses'
import type { PortalCourse } from '../../data/portal'
import { Icon } from '../ui/Icon'
import LessonCard from './LessonCard'

interface LessonListProps {
  course: Course
  modules: PortalCourse['modules']
}

/** Every lesson of a purchased course, grouped by module, each on its own card. */
export default function LessonList({ course, modules }: LessonListProps): React.JSX.Element {
  return (
    <section>
      <Link to="/portal" className="inline-flex items-center gap-2 text-sm text-gold-400 font-body hover:underline mb-6">
        <Icon name="arrowLeft" className="w-4 h-4" /> My Courses
      </Link>
      <p className="font-body text-[13px] font-bold uppercase tracking-wide text-gold-400 mb-2">Level {course.number} · {course.level}</p>
      <h2 className="font-serif text-3xl text-gold-100 mb-2">{course.title}</h2>
      <p className="font-body text-gold-100/75 mb-8">{course.lessons} · {course.duration} · {course.lessonLength} per lesson</p>
      <div className="space-y-10">
        {modules.map((module) => (
          <div key={module.numeral}>
            <h3 className="font-serif text-xl text-gold-400 mb-4">Module {module.numeral} — {module.title}</h3>
            <ol className="space-y-3">
              {module.lessons.map((lesson) => <LessonCard key={lesson.number} lesson={lesson} />)}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
