import { Link } from 'react-router-dom'
import type { Course } from '../../data/courses'
import { formatLessonNumber } from '../../data/curriculum'
import type { PortalCourse } from '../../data/portal'
import { Icon } from '../ui/Icon'

interface LessonListProps {
  course: Course
  modules: PortalCourse['modules']
}

/** Every lesson of a purchased course, grouped by module, with its full description. */
export default function LessonList({ course, modules }: LessonListProps): React.JSX.Element {
  return (
    <section>
      <Link to="/portal" className="inline-flex items-center gap-2 text-sm text-gold-400 font-body hover:underline mb-6">
        <Icon name="arrowLeft" className="w-4 h-4" /> My Courses
      </Link>
      <p className="font-body text-[13px] font-bold uppercase tracking-wide text-gold-400 mb-2">Level {course.number} · {course.level}</p>
      <h2 className="font-serif text-3xl text-gold-100 mb-2">{course.title}</h2>
      <p className="font-body text-gold-100/75 mb-8">{course.lessons} · {course.duration} · {course.lessonLength} per lesson</p>
      <div className="space-y-6">
        {modules.map((module) => (
          <div key={module.numeral} className="rounded-lg border border-[#8fa89a]/50 bg-[#17484e] px-5 sm:px-7 py-6">
            <h3 className="font-serif text-xl text-gold-400 mb-2">Module {module.numeral} — {module.title}</h3>
            <ol className="divide-y divide-gold-400/15">
              {module.lessons.map((lesson) => (
                <li key={lesson.number} className="flex gap-4 sm:gap-6 py-5 font-body">
                  <span className="w-6 shrink-0 pt-0.5 text-sm font-bold text-gold-400">{formatLessonNumber(lesson.number)}</span>
                  <div>
                    <h4 className="font-body text-[17px] font-bold text-gold-100 mb-1.5">{lesson.title}</h4>
                    <p className="text-[15px] leading-relaxed text-gold-100/80 max-w-3xl">{lesson.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}
