import PageHero from '../components/ui/PageHero'
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const schedule = [
  { day: 'Monday', time: '09:00 – 10:30', title: 'Beginners Group', format: 'In-Person', level: 'Beginner', spots: 4 },
  { day: 'Monday', time: '18:00 – 19:30', title: 'Tactics Workshop', format: 'Online', level: 'Intermediate', spots: 6 },
  { day: 'Tuesday', time: '19:00 – 20:30', title: 'Advanced Strategy', format: 'In-Person', level: 'Advanced', spots: 2 },
  { day: 'Wednesday', time: '09:00 – 10:00', title: 'Endgame Masterclass', format: 'Online', level: 'Intermediate', spots: 5 },
  { day: 'Wednesday', time: '18:30 – 20:00', title: 'Opening Repertoire', format: 'In-Person', level: 'Advanced', spots: 0 },
  { day: 'Thursday', time: '10:00 – 11:30', title: 'Beginners Group', format: 'In-Person', level: 'Beginner', spots: 6 },
]

// Level tags in the brand palette: turquoise, champagne and ivory.
const levelColors: Record<string, string> = {
  Beginner: 'text-[#7fd8dd] border-[#7fd8dd]/50',
  Intermediate: 'text-gold-300 border-gold-300/50',
  Advanced: 'text-e4-ivory border-e4-ivory/50',
}

export default function Schedule() {
  return (
    <div>
      <PageHero label="Weekly Timetable" title="Class Schedule">
        Browse our weekly sessions and find the perfect class for your level and schedule.
      </PageHero>

      {/* Legend */}
      <section className="py-6 px-6 border-b border-gold-400/15">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 justify-center">
          {Object.entries(levelColors).map(([level, cls]) => (
            <span key={level} className={`text-xs font-body font-bold tracking-wide border rounded-full px-4 py-1.5 ${cls}`}>{level}</span>
          ))}
        </div>
      </section>

      {/* Schedule by day */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          {days.map((day) => {
            const daySessions = schedule.filter((s) => s.day === day)
            if (!daySessions.length) return null
            return (
              <div key={day}>
                <h2 className="font-serif text-2xl font-bold text-gold-400 mb-4 flex items-center gap-4">
                  {day}
                  <span className="flex-1 h-px bg-gradient-to-r from-gold-400/50 to-transparent" />
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {daySessions.map((s, i) => (
                    <div key={i} className="card-luxury p-6">
                      <div className="flex justify-between items-start mb-4">
                        <span className="font-body text-gold-400 text-sm font-bold">{s.time}</span>
                        <span className={`text-xs border rounded-full px-3 py-0.5 font-body font-bold ${levelColors[s.level] || 'text-gold-400 border-gold-400/30'}`}>
                          {s.level}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-gold-100 mb-1">{s.title}</h3>
                      <p className="text-xs text-gold-100/80 font-body mb-4">{s.format}</p>
                      <div className="flex justify-between items-center border-t border-gold-400/10 pt-4">
                        <span className={`text-xs font-body ${s.spots === 0 ? 'text-rose-300' : 'text-emerald-300'}`}>
                          {s.spots === 0 ? 'Full' : `${s.spots} spots left`}
                        </span>
                        <button
                          disabled={s.spots === 0}
                          className={`text-xs font-body font-bold px-5 py-2 rounded-full transition-colors ${
                            s.spots === 0
                              ? 'text-gold-100/50 border border-gold-100/20 cursor-not-allowed'
                              : 'border border-gold-400 text-e4-ivory hover:bg-gold-400/15'
                          }`}
                        >
                          {s.spots === 0 ? 'Full' : 'Reserve'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Note */}
      <section className="py-12 px-6 bg-dark-800 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-gold-100/72 font-body text-sm mb-4">
            Private lessons are arranged directly with your teacher at mutually convenient times.
          </p>
          <a href="/coaching" className="btn-outline">View Private Lessons</a>
        </div>
      </section>
    </div>
  )
}
