// Shape of the /api/my-courses response, shared by the function and the portal.
import type { NumberedModule } from './curriculum'

export interface PortalLesson {
  number: number
  title: string
  description: string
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
