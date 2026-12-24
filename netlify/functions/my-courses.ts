// GET /api/my-courses
// Returns the signed-in student's courses with the full lesson descriptions.
//
// Access is granted per student in Netlify (Project > Identity > Users > edit
// roles). Each role is a course id from src/data/courses.ts, for example
// "chess-foundations". Roles can only be set by the academy, never by the user.
import { getUser } from '@netlify/identity'
import { courses } from '../../src/data/courses'
import { getModules } from '../../src/data/curriculum'
import type { LessonDetails, PortalCourse, PortalData } from '../../src/data/portal'
import { beginnerLessons } from '../curriculum/beginner'
import { intermediateLessons } from '../curriculum/intermediate'
import { advancedLessons } from '../curriculum/advanced'
import { beginnerDetails } from '../curriculum/details/beginner'
import { intermediateDetails1 } from '../curriculum/details/intermediate1'
import { intermediateDetails2 } from '../curriculum/details/intermediate2'
import { advancedDetails1 } from '../curriculum/details/advanced1'
import { advancedDetails2 } from '../curriculum/details/advanced2'
import { advancedDetails3 } from '../curriculum/details/advanced3'
import { lessonSchedule } from '../curriculum/schedule'

const lessonDescriptions: Record<string, string[]> = {
  'chess-foundations': beginnerLessons,
  'intermediate-tactics': intermediateLessons,
  'advanced-strategy': advancedLessons,
}

const lessonDetails: Record<string, Record<string, LessonDetails>> = {
  'chess-foundations': beginnerDetails,
  'intermediate-tactics': { ...intermediateDetails1, ...intermediateDetails2 },
  'advanced-strategy': { ...advancedDetails1, ...advancedDetails2, ...advancedDetails3 },
}

// Personal data: must never be stored by the browser or Netlify's CDN.
const NO_STORE = { 'Cache-Control': 'private, no-store' }

function toPortalCourse(courseId: string): PortalCourse {
  const descriptions = lessonDescriptions[courseId] ?? []
  return {
    id: courseId,
    modules: getModules(courseId).map((module) => ({
      ...module,
      lessons: module.lessons.map((lesson) => ({
        ...lesson,
        description: descriptions[lesson.number - 1] ?? '',
        details: lessonDetails[courseId]?.[lesson.title] ?? null,
        schedule: lessonSchedule[courseId]?.[lesson.number] ?? {},
      })),
    })),
  }
}

export default async function handler(): Promise<Response> {
  const user = await getUser()
  if (!user) return Response.json({ error: 'Not signed in' }, { status: 401, headers: NO_STORE })

  const roles = user.roles ?? []
  const data: PortalData = {
    name: user.name ?? '',
    email: user.email ?? '',
    courses: courses.filter((c) => roles.includes(c.id)).map((c) => toPortalCourse(c.id)),
  }
  return Response.json(data, { headers: NO_STORE })
}

export const config = { path: '/api/my-courses', method: 'GET' }
