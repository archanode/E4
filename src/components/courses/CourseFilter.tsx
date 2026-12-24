import { NavLink } from 'react-router-dom'
import { courses } from '../../data/courses'

/** All / Beginner / Intermediate / Advanced pills. Each level opens its course overview. */
export default function CourseFilter(): React.JSX.Element {
  const pills = [
    { label: 'All', to: '/courses' },
    ...courses.map((c) => ({ label: c.level, to: `/courses/${c.id}` })),
  ]
  return (
    <nav aria-label="Course level" className="flex gap-2 justify-start sm:justify-center overflow-x-auto [scrollbar-width:none] -mx-5 px-5 py-1">
      {pills.map((p) => (
        <NavLink key={p.to} to={p.to} end className={({ isActive }) => `chip shrink-0 !px-6 lg:!min-h-9 lg:!py-1 ${isActive ? 'chip-active' : ''}`}>
          {p.label}
        </NavLink>
      ))}
    </nav>
  )
}
