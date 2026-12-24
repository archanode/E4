import type { PortalLesson } from '../../data/portal'
import { Diamond, Icon, type IconName } from '../ui/Icon'

const TO_BE_ANNOUNCED = 'To be announced'
const headingClass = 'font-body text-[13px] font-bold uppercase tracking-wide text-gold-400 mb-2'

/** The opened part of a lesson card: schedule, topics, theory, preparation and homework. */
export default function LessonDetail({ lesson }: { lesson: PortalLesson }): React.JSX.Element {
  const { details, schedule } = lesson
  const scheduleFacts: { label: string; icon: IconName; value?: string }[] = [
    { label: 'Date', icon: 'calendar', value: schedule.date },
    { label: 'Time', icon: 'clock', value: schedule.time },
    { label: 'Location', icon: 'pin', value: schedule.location },
  ]
  return (
    <div className="px-5 pb-6 sm:pl-[4.75rem] sm:pr-7 font-body text-[15px] leading-relaxed text-gold-100/85">
      <dl className="grid sm:grid-cols-3 gap-4 border-y border-gold-400/20 py-4 mb-6">
        {scheduleFacts.map((fact) => (
          <div key={fact.label} className="flex items-center gap-3">
            <Icon name={fact.icon} className="w-5 h-5 shrink-0 text-gold-400" />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wide text-gold-400">{fact.label}</dt>
              <dd className={fact.value ? 'text-gold-100' : 'text-gold-100/65 italic'}>{fact.value ?? TO_BE_ANNOUNCED}</dd>
            </div>
          </div>
        ))}
      </dl>
      {details ? (
        <div className="space-y-6 max-w-4xl">
          <p>{details.overview}</p>
          <div>
            <h5 className={headingClass}>Lesson topics</h5>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
              {details.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-3"><Diamond />{topic}</li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className={headingClass}>Theory covered</h5>
            <p>{details.theory}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h5 className={headingClass}>Suggested preparation</h5>
              <p>{details.preparation}</p>
            </div>
            <div>
              <h5 className={headingClass}>Suggested homework</h5>
              <p>{details.homework}</p>
            </div>
          </div>
        </div>
      ) : (
        <p>{lesson.description}</p>
      )}
    </div>
  )
}
