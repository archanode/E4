// Everything a student can sign up for. Used by the enrolment form and by the
// checkout function, so the price charged is always the price shown.
import { courses } from './courses'
import { PRIVATE_LESSON_PRICE, PRIVATE_PACKAGE, TRIAL_LESSON } from './pricing'

export interface EnrolmentPlan {
  /** Sent to the checkout function. For a course, this is the course id. */
  id: string
  /** Sent to Netlify Forms as the "plan" field, so it must be unique. */
  name: string
  detail: string
  /** Whole euros. */
  price: number
  fullPrice?: number
  /** Set when buying this plan unlocks a course in the student portal. */
  courseId?: string
  /** False for plans the academy has to approve before the student pays. */
  payOnline: boolean
}

export interface PlanCategory {
  label: string
  plans: EnrolmentPlan[]
}

export const PLAN_CATEGORIES: PlanCategory[] = [
  {
    label: 'Group Courses',
    plans: courses.map((c) => ({
      id: c.id,
      name: c.title,
      detail: `${c.lessons} · ${c.duration}`,
      price: c.price,
      fullPrice: c.fullPrice,
      courseId: c.id,
      payOnline: true,
    })),
  },
  {
    // Matches the cards on /coaching.
    label: 'Private Lessons',
    plans: [
      {
        id: 'trial-lesson',
        name: TRIAL_LESSON.name,
        detail: `${TRIAL_LESSON.minutes}-minute first lesson`,
        price: TRIAL_LESSON.price,
        payOnline: true,
      },
      {
        // Only for enrolled students, which the site cannot check here.
        id: 'private-lesson',
        name: 'Single Private Lesson',
        detail: '60 minutes · for enrolled students',
        price: PRIVATE_LESSON_PRICE,
        payOnline: false,
      },
      {
        id: 'private-package',
        name: PRIVATE_PACKAGE.name,
        detail: `${PRIVATE_PACKAGE.lessons} × 60-minute private lessons`,
        price: PRIVATE_PACKAGE.price,
        fullPrice: PRIVATE_PACKAGE.fullPrice,
        payOnline: true,
      },
    ],
  },
]

export function findPlan(id: string | null | undefined): EnrolmentPlan | undefined {
  return PLAN_CATEGORIES.flatMap((category) => category.plans).find((plan) => plan.id === id)
}
