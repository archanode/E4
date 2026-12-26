// The "set your password" link in the purchase email. The code in the link is a
// signature of the student's id, so nothing secret has to be stored. It works only
// while the account has a `setup_expires` date, which is removed after first use.
import { createHmac, timingSafeEqual } from 'node:crypto'

const VALID_DAYS = 14

function sign(userId: string, secret: string): string {
  return createHmac('sha256', secret).update(`e4-setup-password:${userId}`).digest('base64url')
}

export function setupExpiry(now = Date.now()): string {
  return new Date(now + VALID_DAYS * 24 * 60 * 60 * 1000).toISOString()
}

/** The code sits after the #, which browsers never send to a server or its logs. */
export function setupUrl(origin: string, userId: string, secret: string): string {
  return `${origin}/login#setup=${userId}.${sign(userId, secret)}`
}

export function isSetupCodeValid(userId: string, code: string, expires: unknown, secret: string): boolean {
  if (typeof expires !== 'string' || !(Date.parse(expires) > Date.now())) return false
  const expected = Buffer.from(sign(userId, secret))
  const received = Buffer.from(code)
  return expected.length === received.length && timingSafeEqual(expected, received)
}
