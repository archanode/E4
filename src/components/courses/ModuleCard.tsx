import type { CSSProperties } from 'react'
import { formatLessonNumber, type NumberedModule } from '../../data/curriculum'

interface ModuleCardProps {
  module: NumberedModule
  /** Tighter rows, so a course with many modules still fits on one desktop screen. */
  compact: boolean
}

/** One curriculum module: gold title, then its lessons side by side in a single row on wide screens. */
export default function ModuleCard({ module, compact }: ModuleCardProps): React.JSX.Element {
  const lessonCount = module.lessons.length
  // Many lessons in a row need smaller type.
  const titleSize = compact ? 'xl:text-[13px]' : lessonCount > 4 ? 'xl:text-[15px]' : 'xl:text-[17px]'
  return (
    <section className={`rounded-lg border border-[#8fa89a]/50 bg-[#17484e] px-4 pt-3 pb-5 ${compact ? 'xl:pt-1 xl:pb-2' : 'xl:pt-2 xl:pb-3'}`}>
      <h3 className={`font-serif text-lg sm:text-xl text-gold-400 mb-3 ${compact ? 'xl:text-base xl:mb-0' : 'xl:mb-2'}`}>
        Module {module.numeral} — {module.title}
      </h3>
      <ol
        className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4 xl:gap-x-3 xl:grid-cols-[repeat(var(--lesson-columns),minmax(0,1fr))]"
        style={{ '--lesson-columns': lessonCount } as CSSProperties}
      >
        {module.lessons.map((lesson) => (
          <li key={lesson.number} className="font-body">
            <span className="block text-[11px] font-bold text-gold-400 mb-1 xl:mb-0">{formatLessonNumber(lesson.number)}</span>
            <span className={`block text-[15px] leading-tight text-gold-100 ${titleSize}`}>{lesson.title}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
