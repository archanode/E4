// Upcoming academy events shown on /events.
//
// PLACEHOLDER CONTENT: these events are samples until Master sends the real
// list (2026-12-16). Their details are hidden behind "Coming soon" on the page
// (detailsAnnounced: false). When real details arrive, replace an entry and set
// detailsAnnounced: true to show its date, venue, fee and Enter button.

import type { IconName } from '../components/ui/Icon'

export interface AcademyEvent {
  id: string
  title: string
  kind: 'Tournament' | 'Blitz' | 'Workshop' | 'Camp'
  icon: IconName
  /** Human-readable date, e.g. "Sat 6 – Sun 7 March 2027". */
  date: string
  location: string
  format: string
  /** Who can take part, e.g. "Under 14". */
  eligibility: string
  /** Entry fee in whole euros; 0 means free entry. */
  fee: number
  /** Last day to enter, human-readable. */
  entryDeadline: string
  desc: string
  /** false: the page shows only title, type and description, plus "Coming soon". */
  detailsAnnounced: boolean
}

export const events: AcademyEvent[] = [
  {
    id: 'junior-winter-cup-2027',
    title: 'E4 Junior Winter Cup',
    kind: 'Tournament',
    icon: 'trophy',
    date: 'Saturday 23 January 2027',
    location: 'Malta (venue to be confirmed)',
    format: 'Swiss, 6 rounds, 15+10 rapid',
    eligibility: 'Under 16',
    fee: 15,
    entryDeadline: '16 January 2027',
    desc: 'A friendly rapid tournament for young players, with trophies for the top three and medals for every age group.',
    detailsAnnounced: false,
  },
  {
    id: 'monthly-blitz-night',
    title: 'Monthly Blitz Night',
    kind: 'Blitz',
    icon: 'clock',
    date: 'Last Friday of every month, 19:00',
    location: 'Online (Lichess)',
    format: 'Arena, 5+3 blitz',
    eligibility: 'All E4 students',
    fee: 0,
    entryDeadline: 'Day of the event',
    desc: 'Fast, fun games against fellow students. A relaxed way to practise what you learn in class.',
    detailsAnnounced: false,
  },
  {
    id: 'spring-rapid-open-2027',
    title: 'E4 Spring Rapid Open',
    kind: 'Tournament',
    icon: 'trophy',
    date: 'Saturday 13 – Sunday 14 March 2027',
    location: 'Malta (venue to be confirmed)',
    format: 'Swiss, 7 rounds, 15+10 rapid',
    eligibility: 'Open to all',
    fee: 25,
    entryDeadline: '6 March 2027',
    desc: 'Our open rapid tournament for players of every level, with prizes in several rating categories.',
    detailsAnnounced: false,
  },
  {
    id: 'endgame-workshop-2027',
    title: 'Endgame Essentials Workshop',
    kind: 'Workshop',
    icon: 'book',
    date: 'Saturday 10 April 2027, 10:00 – 13:00',
    location: 'Online (Zoom)',
    format: 'Three-hour masterclass',
    eligibility: 'Intermediate and advanced players',
    fee: 30,
    entryDeadline: '7 April 2027',
    desc: 'King and pawn endings, Lucena and Philidor positions, and the techniques that turn good positions into wins.',
    detailsAnnounced: false,
  },
  {
    id: 'summer-chess-camp-2027',
    title: 'Summer Chess Camp',
    kind: 'Camp',
    icon: 'community',
    date: 'Monday 5 – Friday 9 July 2027',
    location: 'Malta (venue to be confirmed)',
    format: 'Five mornings of lessons, puzzles and games',
    eligibility: 'Ages 7 to 14',
    fee: 150,
    entryDeadline: '25 June 2027',
    desc: 'A week of chess, puzzles and friendly competition, finishing with a mini-tournament and prize-giving.',
    detailsAnnounced: false,
  },
]
