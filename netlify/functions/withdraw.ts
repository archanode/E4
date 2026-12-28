// POST /api/withdraw
// The online withdrawal form. Emails the student a dated receipt, with a copy to
// the academy. The refund itself is made by hand; see docs/payments.md.
import { createHash } from 'node:crypto'
import { verifyRequestOrigin } from '@netlify/identity'
import { CONTACT_EMAIL } from '../../src/data/contact'
import { findPlan } from '../../src/data/plans'
import { isEmailReady, sendEmail } from '../lib/sendEmail'
import { buildWithdrawalEmail, formatReceived } from '../lib/withdrawalEmail'

const NO_STORE = { 'Cache-Control': 'private, no-store' }
const EMAIL = /^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/
// Anyone can use this form, so it must not be able to carry a link to strangers.
const LINK = /:\/\/|www\.|[\r\n]/i
const MAX_NAME = 100
const MAX_EMAIL = 254

function fail(error: string, status: number): Response {
  return Response.json({ error }, { status, headers: NO_STORE })
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function isDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00Z`)
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

export default async function handler(request: Request): Promise<Response> {
  try {
    verifyRequestOrigin(request)
  } catch {
    return fail('Not allowed', 403)
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const name = text(body?.name)
  const email = text(body?.email).toLowerCase()
  const purchaseDate = text(body?.purchaseDate)
  const plan = findPlan(text(body?.planId))
  if (!name || name.length > MAX_NAME || LINK.test(name)) return fail('Invalid name', 400)
  if (!EMAIL.test(email) || email.length > MAX_EMAIL) return fail('Invalid email', 400)
  if (!plan) return fail('Invalid purchase', 400)
  if (purchaseDate && !isDate(purchaseDate)) return fail('Invalid date', 400)
  if (!isEmailReady()) return fail('Not available', 503)

  const receivedAt = new Date()
  const { origin } = new URL(request.url)
  const content = buildWithdrawalEmail({ name, email, plan, purchaseDate: purchaseDate || undefined, receivedAt, origin })
  // The same request sent twice in a day gives one receipt.
  const key = createHash('sha256').update(JSON.stringify([name, email, plan.id, purchaseDate])).digest('hex')
  try {
    await sendEmail(email, content, `withdrawal-${key}`, { copyTo: CONTACT_EMAIL })
  } catch (error) {
    console.error('Could not send a withdrawal receipt:', error instanceof Error ? error.message : 'unknown error')
    return fail('Not available', 502)
  }
  return Response.json({ received: formatReceived(receivedAt) }, { headers: NO_STORE })
}

export const config = {
  path: '/api/withdraw',
  method: 'POST',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
