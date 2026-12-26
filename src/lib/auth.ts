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

const SETUP_HASH = /^#setup=([\w-]+\.[\w-]+)$/
const SETUP_EXPIRED = 'setup link expired'
let setupToken: string | null = null

/** Reads the code from a purchase-email link, and takes it out of the address bar. */
export function readSetupToken(): string | null {
  const match = SETUP_HASH.exec(window.location.hash)
  if (match) {
    setupToken = match[1]
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
  }
  return setupToken
}

/** Saves a new student's first password and signs them in. */
export async function completeSetup(token: string, password: string): Promise<void> {
  const response = await fetch('/api/set-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, password }),
  })
  if (response.status === 410) {
    setupToken = null
    throw new Error(SETUP_EXPIRED)
  }
  if (response.status === 400) throw new Error('password not accepted')
  if (!response.ok) throw new Error(`Set password failed with status ${response.status}`)
  const { email } = (await response.json()) as { email: string }
  setupToken = null
  await login(email, password)
}

export function isSetupExpired(error: unknown): boolean {
  return error instanceof Error && error.message === SETUP_EXPIRED
}

/** Turns Identity's technical errors into a message a student can act on. */
export function authErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message.toLowerCase() : ''
  if (message.includes('not confirmed')) return 'Please confirm your email first, using the link we sent you.'
  if (message.includes('no user found') || message.includes('invalid_grant') || message.includes('password invalid')) {
    return 'Incorrect email or password.'
  }
  if (message === SETUP_EXPIRED) {
    return 'This link has already been used or has expired. If you haven\'t chosen a password yet, use "Forgot password" on this page.'
  }
  if (message === 'password not accepted') return 'Please choose a password between 8 and 72 characters.'
  if (message.includes('token') || message.includes('expired') || message.includes('not found')) {
    return `This link is no longer valid. Request a new one, or write to ${CONTACT_EMAIL}.`
  }
  return `Sign-in is unavailable right now. Please try again, or write to ${CONTACT_EMAIL}.`
}
