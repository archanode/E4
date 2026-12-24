// Shape of the /api/my-courses response, shared by the function and the portal.
import type { NumberedModule } from './curriculum'

/** The full write-up shown when a lesson card is opened. */
export interface LessonDetails {
  overview: string
  topics: string[]
  theory: string
  preparation: string
  homework: string
}

/** A field that is left out is shown as "To be announced". */
export interface LessonSchedule {
  date?: string
  time?: string
  location?: string
}

export interface PortalLesson {
  number: number
  title: string
  /** Short summary on the closed card. */
  description: string
  details: LessonDetails | null
  schedule: LessonSchedule
}

export interface PortalModule extends Omit<NumberedModule, 'lessons'> {
  lessons: PortalLesson[]
}

export interface PortalCourse {
  id: string
  modules: PortalModule[]
}

export interface PortalData {
  name: string
  email: string
  courses: PortalCourse[]
}
