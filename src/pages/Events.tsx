import type { JSX } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import { IconBadge } from '../components/ui/Icon'
import { events, type AcademyEvent } from '../data/events'
import { formatEuro } from '../data/pricing'

const kindColors: Record<AcademyEvent['kind'], string> = {
  Tournament: 'text-e4-gold border-e4-gold/50',
  Blitz: 'text-[#7fd8dd] border-[#7fd8dd]/50',
  Workshop: 'text-e4-ivory border-e4-ivory/50',
  Camp: 'text-gold-300 border-gold-300/50',
}

function EventCard({ event }: { event: AcademyEvent }): JSX.Element {
  const facts = [
    { label: 'Date', value: event.date },
    { label: 'Location', value: event.location },
    { label: 'Format', value: event.format },
    { label: 'Who can play', value: event.eligibility },
  ]
  return (
    <article id={event.id} className="card-luxury grid md:grid-cols-4 overflow-hidden scroll-mt-28">
      <div className="md:col-span-3 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-gold-400/10">
        <div className="flex items-start gap-4 mb-4">
          <IconBadge name={event.icon} />
          <div>
            <span className={`inline-block text-[11px] font-body font-bold uppercase tracking-wider border rounded-full px-3 py-0.5 mb-2 ${kindColors[event.kind]}`}>
              {event.kind}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-100">{event.title}</h3>
          </div>
        </div>
        <p className={`text-sm text-gold-100/75 font-body leading-relaxed ${event.detailsAnnounced ? 'mb-6' : ''}`}>{event.desc}</p>
        {event.detailsAnnounced && (
        <dl className="grid sm:grid-cols-2 gap-4 text-sm font-body">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-gold-400 text-xs mb-1 uppercase tracking-widest">{f.label}</dt>
              <dd className="text-gold-100/80">{f.value}</dd>
            </div>
          ))}
        </dl>
        )}
      </div>
      {event.detailsAnnounced ? (
      <div className="p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-1">
        <p className="text-xs text-gold-100/70 font-body uppercase tracking-widest">Entry fee</p>
        <p className="font-serif text-3xl font-bold gold-gradient mb-3">{event.fee === 0 ? 'Free' : formatEuro(event.fee)}</p>
        <p className="text-xs text-gold-100/70 font-body uppercase tracking-widest">Enter by</p>
        <p className="text-sm text-gold-100/85 font-body mb-5">{event.entryDeadline}</p>
        <Link to="/contact" className="btn-primary w-full justify-center">Enter Event</Link>
      </div>
      ) : (
      <div className="p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-3">
        <span className="rounded-full border border-e4-gold/60 bg-e4-gold/10 px-5 py-1.5 text-sm font-bold font-body uppercase tracking-widest text-e4-gold">
          Coming soon
        </span>
        <p className="text-xs text-gold-100/70 font-body">Dates and details will be announced here.</p>
      </div>
      )}
    </article>
  )
}

export default function Events(): JSX.Element {
  return (
    <div>
      <PageHero label="Compete & Learn" title="Events">
        Tournaments, blitz nights, workshops and camps for E4 students and the wider chess community.
      </PageHero>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-label mb-4">Coming Up</p>
            <h2 className="section-title mb-4">Upcoming Events</h2>
            <div className="divider-gold" />
          </div>
          <div className="space-y-6">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
          <p className="text-center text-xs text-gold-100/70 font-body mt-8">
            Event dates, venues and entry fees will be announced soon. Contact us to register your interest.
          </p>
        </div>
      </section>

      {/* Linked from the Student Portal's "Tournament Entry" quick action. */}
      <section id="tournament-entry" className="py-20 px-6 bg-dark-800 scroll-mt-24">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label mb-4">Tournament Entry</p>
          <h2 className="section-title mb-6">How to Enter</h2>
          <div className="divider-gold mb-10" />
          <ol className="grid sm:grid-cols-3 gap-6 text-left mb-10">
            {[
              { step: '01', title: 'Choose an event', desc: 'Pick an event above once its dates and details are announced.' },
              { step: '02', title: 'Send your entry', desc: 'Contact us with the event name, the player’s name and age, and any rating.' },
              { step: '03', title: 'Get confirmation', desc: 'We confirm your place by email with payment and venue details.' },
            ].map((s) => (
              <li key={s.step} className="card-luxury p-6">
                <span className="font-serif text-3xl font-bold gold-gradient block mb-3">{s.step}</span>
                <h3 className="font-serif text-lg font-bold text-gold-100 mb-2">{s.title}</h3>
                <p className="text-sm text-gold-100/75 font-body leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
          <Link to="/contact" className="btn-primary">Register Your Interest</Link>
        </div>
      </section>
    </div>
  )
}
