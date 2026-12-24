import type { Course } from '../../data/courses'

/** Duration, lessons, format and lesson length in a two-by-two grid. */
export default function CourseFacts({ course }: { course: Course }): React.JSX.Element {
  const facts = [
    { label: 'Duration', value: course.duration },
    { label: 'Lessons', value: course.lessons },
    { label: 'Format', value: course.format },
    { label: 'Lesson length', value: course.lessonLength },
  ]
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-6 font-body">
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="text-[11px] font-bold uppercase tracking-wide text-gold-400 mb-1">{f.label}</dt>
          <dd className="text-[15px] text-gold-100">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}
