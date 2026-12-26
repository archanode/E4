// POST /api/set-password
// Saves the first password of a student who arrived from the purchase email.
import { admin, verifyRequestOrigin } from '@netlify/identity'
import { isSetupCodeValid } from '../lib/setupLink'

const NO_STORE = { 'Cache-Control': 'private, no-store' }
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i
const MIN_PASSWORD = 8
// bcrypt ignores everything after 72 bytes.
const MAX_PASSWORD_BYTES = 72

function fail(error: string, status: number): Response {
  return Response.json({ error }, { status, headers: NO_STORE })
}

function text(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export default async function handler(request: Request): Promise<Response> {
  try {
    verifyRequestOrigin(request)
  } catch {
    return fail('Not allowed', 403)
  }
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!secret) return fail('Not available', 503)

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const [userId = '', code = ''] = text(body?.token).split('.')
  const password = text(body?.password)
  if (password.length < MIN_PASSWORD) return fail('Password too short', 400)
  if (Buffer.byteLength(password) > MAX_PASSWORD_BYTES) return fail('Password too long', 400)
  if (!UUID.test(userId)) return fail('Link not valid', 410)

  try {
    const student = await admin.getUser(userId).catch((error: { status?: number }) => {
      if (error.status === 404) return null
      throw error
    })
    if (!student || !isSetupCodeValid(userId, code, student.appMetadata?.setup_expires, secret)) {
      return fail('Link not valid', 410)
    }
    await admin.updateUser(userId, {
      password,
      confirm: true,
      // null removes the date, so the link cannot be used again.
      app_metadata: { ...student.appMetadata, setup_expires: null },
    })
    return Response.json({ email: student.email }, { headers: NO_STORE })
  } catch (error) {
    console.error('Could not set a password:', error instanceof Error ? error.message : 'unknown error')
    return fail('Not available', 502)
  }
}

export const config = { path: '/api/set-password', method: 'POST' }
