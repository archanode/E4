// Price helpers and private-lesson prices (group course prices live in courses.ts).

/** Formats a whole-euro amount, e.g. 460 -> "€460". */
export function formatEuro(amount: number): string {
  return `€${amount}`
}

/** Whole-number discount of `price` against `fullPrice`, e.g. (460, 500) -> 8. */
export function discountPercent(price: number, fullPrice: number | undefined): number {
  if (!fullPrice || fullPrice <= price) return 0
  return Math.round((1 - price / fullPrice) * 100)
}

/** One private lesson. Only bookable once a student has bought a course or the 4-lesson package. */
export const PRIVATE_LESSON_PRICE = 35

/** The private 4-lesson package, the entry point for private coaching. */
export const PRIVATE_PACKAGE = {
  name: 'Private 4-Lesson Package',
  lessons: 4,
  price: 120,
  // What the same lessons cost one by one; the difference is the package discount.
  fullPrice: 4 * PRIVATE_LESSON_PRICE,
}

/** A short paid first lesson for anyone, to meet the teacher and check their level. */
export const TRIAL_LESSON = {
  name: 'Trial Lesson',
  minutes: 30,
  price: 20,
}
