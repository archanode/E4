import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon'

const actions = [
  { label: 'Book a Session', to: '/coaching' },
  { label: 'Browse Courses', to: '/courses' },
  { label: 'View Schedule', to: '/schedule' },
  { label: 'Tournament Entry', to: '/events#tournament-entry' },
  { label: 'Contact a Coach', to: '/contact' },
]

export default function QuickActions(): React.JSX.Element {
  return (
    <aside className="card-luxury p-6 self-start">
      <h2 className="font-serif text-lg font-bold text-gold-100 mb-5">Quick Actions</h2>
      <div className="space-y-2">
        {actions.map((a) => (
          <Link
            key={a.label}
            to={a.to}
            className="flex justify-between items-center py-2.5 px-4 rounded-lg border border-gold-400/25 text-sm font-body text-gold-100/80 hover:text-gold-400 hover:border-gold-400/50 transition-all"
          >
            {a.label}
            <Icon name="arrowRight" className="w-4 h-4 text-gold-400" />
          </Link>
        ))}
      </div>
    </aside>
  )
}
