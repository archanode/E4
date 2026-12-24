// Public curriculum outline: module and lesson titles only. The full lesson
// descriptions live in netlify/curriculum and are served to enrolled students
// by netlify/functions/my-courses.ts, so never import them from src/.

export interface CurriculumModule {
  numeral: string
  title: string
  lessons: string[]
}

export interface NumberedModule extends Omit<CurriculumModule, 'lessons'> {
  lessons: { number: number; title: string }[]
}

const curriculum: Record<string, CurriculumModule[]> = {
  'chess-foundations': [
    {
      numeral: 'I',
      title: 'Fundamental Chess Principles',
      lessons: ['The Chessboard & Piece Movement', 'Material Value & Piece Interaction', 'Special Rules & King Safety', 'Checkmate & Game Outcomes'],
    },
    {
      numeral: 'II',
      title: 'Tactical & Strategic Foundations',
      lessons: ['Essential Opening Principles', 'Threat Recognition & Defence', 'Fundamental Tactical Patterns', 'Checkmating Patterns & Coordination'],
    },
    {
      numeral: 'III',
      title: 'Positional Play & Endgame Foundations',
      lessons: ['Introduction to Positional Thinking', 'Essential Endgame Technique', 'Pawn Endgame Fundamentals', 'Practical Play & Performance Assessment'],
    },
  ],
  'intermediate-tactics': [
    {
      numeral: 'I',
      title: 'Tactical Development & Attacking Play',
      lessons: ['Tactical Pattern Recognition', 'Principles of Attack', 'Exploiting King Weaknesses', 'Opposite-Wing Attacks', 'Advanced Tactical Motifs', 'Defence & Counterattack'],
    },
    {
      numeral: 'II',
      title: 'Positional Understanding',
      lessons: ['Space, Activity & Initiative', 'Strong Squares & Outposts', 'Pawn Structure Fundamentals', 'Bishop Activity', 'Knight Manoeuvring', 'Major Piece Coordination'],
    },
    {
      numeral: 'III',
      title: 'Strategic Planning & Decision-Making',
      lessons: ['Strategic Exchanges', 'Central Structures', 'Pawn Breaks & Dynamic Play', 'Positional Evaluation', 'Strategic Planning', 'Calculation & Decision-Making'],
    },
    {
      numeral: 'IV',
      title: 'Opening Preparation & Endgame Technique',
      lessons: ['Opening Repertoire', 'Passed Pawn Strategy', 'Pawn Endgame Technique', 'Essential Rook Endgames', 'Minor Piece & Queen Endgames', 'Performance Assessment'],
    },
  ],
  'advanced-strategy': [
    {
      numeral: 'I',
      title: 'Advanced Tactical Mastery',
      lessons: ['Tactical Restriction & Interference', 'Hidden Threats & X-Ray Tactics', 'Tactical Manipulation', 'Forcing Sequences & Combinations', 'Sacrificial Attacks', 'Tactical Accuracy & Hidden Resources'],
    },
    {
      numeral: 'II',
      title: 'Calculation & Decision-Making',
      lessons: ['The E4 Thinking Process', 'Calculation Trees', 'Deep Calculation & Visualisation', 'Evaluation of Resulting Positions', 'Intuition & Calculated Risk', 'Critical Moments & Time Management'],
    },
    {
      numeral: 'III',
      title: 'Positional & Strategic Mastery',
      lessons: ['Strategic Imbalances', 'Minor Piece Strategy', 'Pawn Structures I', 'Pawn Structures II', 'Closed Positions', 'Prophylaxis & Defence', 'Positional Sacrifices', 'Converting Advantages'],
    },
    {
      numeral: 'IV',
      title: 'Competitive Opening Preparation',
      lessons: ['Competitive Opening Repertoire', 'Opening-to-Middlegame Transition', 'Opponent Analysis & Preparation'],
    },
    {
      numeral: 'V',
      title: 'Advanced Endgame Technique',
      lessons: ['Complex Pawn Endgames', 'Tempo & Zugzwang', 'Endgame Defence', 'Bishop Endgames', 'Knight Endgames', 'Advanced Rook Endgames', 'Multi-Pawn Rook Endgames', 'Queen Endgames', 'Endgame Conversion'],
    },
    {
      numeral: 'VI',
      title: 'Competitive Performance & Chess Psychology',
      lessons: ['Master Game Analysis', 'Psychology of Competitive Chess', 'Independent Game Analysis & Creative Thinking', 'Advanced Performance Assessment'],
    },
  ],
}

/** The modules of a course, with lessons numbered straight through all modules. */
export function getModules(courseId: string): NumberedModule[] {
  let number = 0
  return (curriculum[courseId] ?? []).map((module) => ({
    ...module,
    lessons: module.lessons.map((title) => ({ number: ++number, title })),
  }))
}

/** "1" -> "01" */
export function formatLessonNumber(number: number): string {
  return String(number).padStart(2, '0')
}
