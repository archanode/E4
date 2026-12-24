// Student sign-in, backed by Netlify Identity (/.netlify/identity on the live site).
import {
  acceptInvite,
  getSettings,
  handleAuthCallback,
  login,
  oauthLogin,
  type CallbackResult,
} from '@netlify/identity'
import { CONTACT_EMAIL } from '../data/contact'

// Identity emails and Google both return the visitor to the site with one of these in the URL hash.
const AUTH_HASH = /^#(?:.*&)?(confirmation_token|recovery_token|invite_token|email_change_token|access_token|error)=/

export function isAuthHash(hash: string): boolean {
  return AUTH_HASH.test(hash)
}

let pendingCallback: Promise<CallbackResult | null> | null = null

/** Redeems the token in the URL hash. Tokens work once, so overlapping calls share one request. */
export function redeemAuthHash(): Promise<CallbackResult | null> {
  if (!isAuthHash(window.location.hash)) return pendingCallback ?? Promise.resolve(null)
  const params = new URLSearchParams(window.location.hash.slice(1))
  const oauthError = params.get('error_description') ?? params.get('error')
  if (oauthError) {
    // Clear the hash so a refresh does not repeat an old error.
    window.history.replaceState(null, '', window.location.pathname)
    pendingCallback = Promise.reject(new Error(oauthError))
  } else {
    pendingCallback = handleAuthCallback()
  }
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

/** Leaves the page for Google. Checks first, because a disabled provider shows a raw JSON error page. */
export async function startGoogleLogin(): Promise<void> {
  const settings = await getSettings()
  if (!settings.providers.google) throw new Error('Google provider is not enabled')
  try {
    oauthLogin('google')
  } catch {
    // oauthLogin() always throws after it starts the redirect.
  }
}

/** Turns Identity's technical errors into a message a student can act on. */
export function authErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message.toLowerCase() : ''
  if (message.includes('not confirmed')) return 'Please confirm your email first, using the link we sent you.'
  if (message.includes('no user found') || message.includes('invalid_grant') || message.includes('password invalid')) {
    return 'Incorrect email or password.'
  }
  if (message.includes('signup')) {
    return `There is no student account for this email yet. Enrol first, or write to ${CONTACT_EMAIL}.`
  }
  if (message.includes('access_denied') || message.includes('denied')) return 'Google sign-in was cancelled.'
  if (message.includes('token') || message.includes('expired') || message.includes('not found')) {
    return `This link is no longer valid. Request a new one, or write to ${CONTACT_EMAIL}.`
  }
  if (message.includes('google provider')) return 'Google sign-in is not available yet. Please use your email and password.'
  return `Sign-in is unavailable right now. Please try again, or write to ${CONTACT_EMAIL}.`
}
