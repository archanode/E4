import { useState } from 'react'
import PriceTag from '../components/ui/PriceTag'
import { Link } from 'react-router-dom'
import { courses } from '../data/courses'
import PageHero from '../components/ui/PageHero'
import { Diamond } from '../components/ui/Icon'
import { IconBadge } from '../components/ui/Icon'

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

export default function Courses() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All' ? courses : courses.filter((c) => c.level === filter)

  return (
    <div>
      <PageHero label="Learn Chess" title="Our Programs">
        Structured curricula designed by Grandmasters for every level — from first moves to tournament glory.
      </PageHero>

      {/* Filters */}
      <section className="py-3 sm:py-5 px-5 border-b border-gold-400/15 sticky top-20 z-30 bg-dark-900/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex gap-2 sm:gap-3 justify-start sm:justify-center overflow-x-auto [scrollbar-width:none] -mx-5 px-5 sm:mx-auto sm:px-0">
          {levels.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={filter === l}
              onClick={() => setFilter(l)}
              className={`chip shrink-0 ${filter === l ? 'chip-active' : ''}`}
            >
              {l}
            </button>
          ))}
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-16 sm:py-20 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((c) => (
            <div key={c.id} className="card-luxury flex flex-col">
              <div className="p-8 border-b border-gold-400/10 flex items-start gap-4">
                <IconBadge name={c.icon} />
                <div>
                  <span className="section-label text-xs">{c.level}</span>
                  <h3 className="font-serif text-xl font-bold text-gold-100 mt-1">{c.title}</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <p className="text-sm text-gold-100/75 font-body leading-relaxed mb-6">{c.desc}</p>
                <ul className="space-y-2 mb-8">
                  {c.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gold-100/78 font-body">
                      <Diamond />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="grid grid-cols-3 gap-3 mb-8 text-xs font-body text-gold-100/72 border-t border-gold-400/10 pt-6">
                  <div><span className="text-gold-400 block mb-1">Duration</span>{c.duration}</div>
                  <div><span className="text-gold-400 block mb-1">Lessons</span>{c.lessons}</div>
                  <div><span className="text-gold-400 block mb-1">Format</span>{c.format}</div>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <PriceTag price={c.price} fullPrice={c.fullPrice} size="sm" />
                    {c.priceNote && <p className="text-xs text-gold-100/80 font-body mt-0.5">{c.priceNote}</p>}
                  </div>
                  <Link to={`/courses/${c.id}`} className="btn-primary text-xs py-2.5 px-5">
                    Enroll
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-dark-800 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="section-label mb-4">Not Sure Where to Start?</p>
          <h2 className="section-title mb-6">Book a Free First Lesson</h2>
          <div className="divider-gold mb-8" />
          <p className="text-gold-100/75 font-body mb-8 leading-relaxed">
            Your first lesson is on us. We'll get to know your level and find the perfect program for your goals.
          </p>
          <Link to="/contact" className="btn-primary">Book a Free First Lesson</Link>
        </div>
      </section>
    </div>
  )
}
