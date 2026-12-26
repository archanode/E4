// Gives a paying student access to a course in Netlify Identity.
import { randomBytes } from 'node:crypto'
import { admin, getIdentityConfig, type User } from '@netlify/identity'
import { setupExpiry } from './setupLink'

const PAGE_SIZE = 100

export interface CourseAccess {
  student: User
  /** True until the student has chosen a password. */
  needsPassword: boolean
}

export async function findStudent(email: string): Promise<User | undefined> {
  for (let page = 1; ; page += 1) {
    const users = await admin.listUsers({ page, perPage: PAGE_SIZE })
    const match = users.find((user) => user.email?.toLowerCase() === email)
    if (match || users.length < PAGE_SIZE) return match
  }
}

/** Creates the account and has Netlify email its standard invitation. */
async function inviteStudent(email: string, name: string): Promise<string> {
  const identity = getIdentityConfig()
  if (!identity?.token) throw new Error('Identity admin access is not available')
  const response = await fetch(`${identity.url}/invite`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${identity.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, data: { full_name: name } }),
  })
  if (!response.ok) throw new Error(`Invite failed with status ${response.status}`)
  const user = (await response.json()) as { id: string }
  return user.id
}

/** Used only while our own purchase email is not set up. Safe to repeat. */
export async function grantCourseWithInvite(email: string, name: string, courseId: string): Promise<void> {
  const student = await findStudent(email)
  const roles = student?.roles ?? []
  if (roles.includes(courseId)) return
  const id = student?.id ?? (await inviteStudent(email, name))
  await admin.updateUser(id, { app_metadata: { ...student?.appMetadata, roles: [...roles, courseId] } })
}

function paymentsOf(student: User): string[] {
  const payments = student.appMetadata?.payments
  return Array.isArray(payments) ? payments.map(String) : []
}

/**
 * Unlocks the course without any email from Netlify; the caller sends the purchase
 * email and then calls markPaymentDone. Returns null when this payment was already
 * handled, because Stripe can deliver the same payment more than once.
 */
export async function grantCourse(email: string, name: string, courseId: string, paymentId: string): Promise<CourseAccess | null> {
  const existing = await findStudent(email)
  if (existing && paymentsOf(existing).includes(paymentId)) return null
  const student =
    existing ??
    (await admin.createUser({
      email,
      // Nobody knows this password; the student replaces it through the emailed link.
      password: randomBytes(32).toString('base64url'),
      data: { user_metadata: { full_name: name }, app_metadata: { setup_expires: setupExpiry() } },
    }))
  // Unconfirmed: invited earlier, but never chose a password.
  const needsPassword = !existing || !existing.confirmedAt || Boolean(existing.appMetadata?.setup_expires)
  const updated = await admin.updateUser(student.id, {
    app_metadata: {
      ...student.appMetadata,
      roles: [...new Set([...(student.roles ?? []), courseId])],
      ...(needsPassword && { setup_expires: setupExpiry() }),
    },
  })
  return { student: updated, needsPassword }
}

export async function markPaymentDone(student: User, paymentId: string): Promise<void> {
  await admin.updateUser(student.id, {
    app_metadata: { ...student.appMetadata, payments: [...paymentsOf(student), paymentId] },
  })
}
