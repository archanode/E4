// Single source of truth for the three structured courses.
// Used by the Courses list, the course detail pages, the student portal, route
// metadata and JSON-LD. Module and lesson titles live in curriculum.ts.

export interface Course {
  /** URL segment, and also the Netlify Identity role that unlocks the course in the portal. */
  id: string
  /** Shown as "Level 01". */
  number: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  title: string
  tagline: string
  desc: string
  /** Line under "Curriculum Overview". */
  overview: string
  duration: string
  lessons: string
  lessonLength: string
  /** Package price in whole euros. */
  price: number
  /** The same lessons at the Beginner per-lesson rate (€250 / 12); shown struck through when higher than price. */
  fullPrice?: number
  /** Gold outline chess-piece icon shown on the course cards. */
  icon: 'pawn' | 'knight' | 'queen'
  format: string
}

export const courses: Course[] = [
  {
    id: 'chess-foundations',
    number: '01',
    level: 'Beginner',
    title: 'Chess Foundations',
    tagline: 'Learn to Play',
    desc: 'Build a solid foundation in chess through a structured introduction to essential principles, tactical thinking and strategic decision-making. Develop the knowledge and confidence to play independently.',
    overview: 'A structured pathway towards independent chess thinking.',
    duration: '3 months',
    lessons: '12 lessons',
    lessonLength: '60 minutes',
    price: 250,
    icon: 'pawn',
    format: 'Online / In-person',
  },
  {
    id: 'intermediate-tactics',
    number: '02',
    level: 'Intermediate',
    title: 'Tactical & Strategic Development',
    tagline: 'Learn to Think',
    desc: 'Progress beyond the fundamentals and develop a deeper understanding of chess through tactical precision, positional evaluation and strategic planning. Make informed decisions and approach competitive play with confidence.',
    overview: 'Develop tactical awareness, positional understanding and strategic thinking.',
    duration: '6 months',
    lessons: '24 lessons',
    lessonLength: '60 minutes',
    price: 460,
    fullPrice: 500,
    icon: 'knight',
    format: 'Online / In-person',
  },
  {
    id: 'advanced-strategy',
    number: '03',
    level: 'Advanced',
    title: 'Advanced Chess Mastery',
    tagline: 'Learn to Compete',
    desc: 'Elevate your competitive performance through advanced calculation, strategic mastery, opening preparation and endgame technique. Refine your decision-making, develop mental resilience and build an independent approach to chess improvement.',
    overview: 'Advanced chess education for ambitious competitive players.',
    duration: '9 months',
    lessons: '36 lessons',
    lessonLength: '60 minutes',
    price: 675,
    fullPrice: 750,
    icon: 'queen',
    format: 'Online / In-person',
  },
]

export function findCourse(id: string | null | undefined): Course | undefined {
  return courses.find((c) => c.id === id)
}

/** Numeric price for structured data, e.g. 250 -> "250". */
export function coursePriceAmount(course: Course): string {
  return String(course.price)
}
