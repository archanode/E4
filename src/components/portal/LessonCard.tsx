import { useId, useState } from 'react'
import { formatLessonNumber } from '../../data/curriculum'
import type { PortalLesson } from '../../data/portal'
import { Icon } from '../ui/Icon'
import LessonDetail from './LessonDetail'

/** One lesson on its own card. Clicking the summary opens the full description below it. */
export default function LessonCard({ lesson }: { lesson: PortalLesson }): React.JSX.Element {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  return (
    <li className={`rounded-lg border bg-[#17484e] transition-colors ${open ? 'border-gold-400/70' : 'border-[#8fa89a]/50 hover:border-gold-400/70'}`}>
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="w-full flex items-start gap-4 sm:gap-6 p-5 sm:px-7 text-left font-body cursor-pointer"
        >
          <span className="w-6 shrink-0 pt-0.5 text-sm font-bold text-gold-400">{formatLessonNumber(lesson.number)}</span>
          <span className="flex-1 min-w-0">
            <span className="block text-[17px] font-bold text-gold-100">{lesson.title}</span>
            {!open && <span className="block mt-1.5 text-[15px] font-normal leading-relaxed text-gold-100/80 max-w-4xl">{lesson.description}</span>}
          </span>
          <Icon name="chevronDown" className={`w-5 h-5 shrink-0 mt-0.5 text-gold-400 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </h4>
      <div id={panelId} hidden={!open}>
        {open && <LessonDetail lesson={lesson} />}
      </div>
    </li>
  )
}
