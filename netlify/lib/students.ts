// Gives a paying student access to a course in Netlify Identity.
import { admin, getIdentityConfig, type User } from '@netlify/identity'

const PAGE_SIZE = 100

async function findStudent(email: string): Promise<User | undefined> {
  for (let page = 1; ; page += 1) {
    const users = await admin.listUsers({ page, perPage: PAGE_SIZE })
    const match = users.find((user) => user.email?.toLowerCase() === email)
    if (match || users.length < PAGE_SIZE) return match
  }
}

/** Creates the account and emails the student a link to set a password. */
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

/**
 * Safe to repeat: Stripe can deliver the same payment more than once, and a retry
 * after a half-finished attempt only adds what is missing.
 */
export async function grantCourse(rawEmail: string, name: string, courseId: string): Promise<void> {
  const email = rawEmail.trim().toLowerCase()
  const student = await findStudent(email)
  const roles = student?.roles ?? []
  if (roles.includes(courseId)) return
  const id = student?.id ?? (await inviteStudent(email, name))
  await admin.updateUser(id, { app_metadata: { ...student?.appMetadata, roles: [...roles, courseId] } })
}
