// Date, time and location of each lesson, by course id and lesson number.
// PLACEHOLDER: empty for now, so the portal shows "To be announced".
//
// Example:
//   'chess-foundations': {
//     1: { date: 'Monday, 11 January 2027', time: '18:00 – 19:00', location: 'Online' },
//   },
//
// Every student of a course sees the same schedule. This repository is public,
// so do not put private addresses or meeting links here.
import type { LessonSchedule } from '../../src/data/portal'

export const lessonSchedule: Record<string, Record<number, LessonSchedule>> = {
  'chess-foundations': {},
  'intermediate-tactics': {},
  'advanced-strategy': {},
}
