// Student sign-in, backed by Netlify Identity (/.netlify/identity on the live site).
import {
  acceptInvite,
  handleAuthCallback,
  login,
  type CallbackResult,
} from '@netlify/identity'
import { CONTACT_EMAIL } from '../data/contact'

// Links in Identity emails return the visitor to the site with one of these in the URL hash.
const AUTH_HASH = /^#(?:.*&)?(confirmation_token|recovery_token|invite_token|email_change_token)=/

export function isAuthHash(hash: string): boolean {
  return AUTH_HASH.test(hash)
}

let pendingCallback: Promise<CallbackResult | null> | null = null

/** Redeems the token in the URL hash. Tokens work once, so overlapping calls share one request. */
export function redeemAuthHash(): Promise<CallbackResult | null> {
  if (!isAuthHash(window.location.hash)) return pendingCallback ?? Promise.resolve(null)
  pendingCallback = handleAuthCallback()
  // Forget the result once settled, so a later visit to /login starts clean.
  const current = pendingCallback
  const forget = (): void => {
    if (pendingCallback === current) pendingCallback = null
  }
  current.then(forget, forget)
  return current
}

/** Sets the invited student's password and signs them in. */
export async function completeInvite(token: string, password: string): Promise<void> {
  const user = await acceptInvite(token, password)
  // acceptInvite() does not set the session cookie the portal relies on; login() does.
  await login(user.email ?? '', password)
}

/** Turns Identity's technical errors into a message a student can act on. */
export function authErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message.toLowerCase() : ''
  if (message.includes('not confirmed')) return 'Please confirm your email first, using the link we sent you.'
  if (message.includes('no user found') || message.includes('invalid_grant') || message.includes('password invalid')) {
    return 'Incorrect email or password.'
  }
  if (message.includes('token') || message.includes('expired') || message.includes('not found')) {
    return `This link is no longer valid. Request a new one, or write to ${CONTACT_EMAIL}.`
  }
  return `Sign-in is unavailable right now. Please try again, or write to ${CONTACT_EMAIL}.`
}
