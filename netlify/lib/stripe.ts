// Stripe client and the rules for when it may be used.
import Stripe from 'stripe'

/** The part of Netlify's function context we use. */
export interface FunctionContext {
  deploy?: { context?: string }
}

/** Real payments happen only on the live site, test payments only off it. */
export function isLiveSite(context: FunctionContext): boolean {
  return context.deploy?.context === 'production'
}

/**
 * Returns null when payments are off, or when the key does not fit the site.
 * A test key on the live site would let anyone "buy" a course with a test card;
 * a live key on a preview would charge real money while testing.
 */
export function getStripe(context: FunctionContext): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) return null
  const expected = isLiveSite(context) ? /^(sk|rk)_live_/ : /^(sk|rk)_test_/
  if (!expected.test(key)) {
    console.error('Payments are off: STRIPE_SECRET_KEY is the wrong mode (test or live) for this site.')
    return null
  }
  return new Stripe(key, { httpClient: Stripe.createFetchHttpClient() })
}

/**
 * Previews share the live site's student accounts, so a test payment there may
 * only unlock courses for the addresses in STRIPE_TEST_EMAILS (comma-separated).
 */
export function mayGrantAccess(context: FunctionContext, email: string): boolean {
  if (isLiveSite(context)) return true
  const testers = (process.env.STRIPE_TEST_EMAILS ?? '').split(',').map((entry) => entry.trim().toLowerCase())
  return testers.includes(email.toLowerCase())
}
