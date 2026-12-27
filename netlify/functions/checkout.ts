// POST /api/checkout
// Opens a Stripe payment page for one plan and returns its address. The browser
// sends only the plan id; the price always comes from src/data/plans.ts.
import { verifyRequestOrigin } from '@netlify/identity'
import { findPlan } from '../../src/data/plans'
import { getStripe, type FunctionContext } from '../lib/stripe'

const NO_STORE = { 'Cache-Control': 'private, no-store' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME = 100
const MAX_EMAIL = 254

function fail(error: string, status: number): Response {
  return Response.json({ error }, { status, headers: NO_STORE })
}

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export default async function handler(request: Request, context: FunctionContext): Promise<Response> {
  try {
    verifyRequestOrigin(request)
  } catch {
    return fail('Not allowed', 403)
  }

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const plan = findPlan(text(body?.planId))
  const email = text(body?.email).toLowerCase()
  const name = text(body?.name)
  if (!plan?.payOnline) return fail('This plan cannot be paid online', 400)
  if (!EMAIL.test(email) || email.length > MAX_EMAIL) return fail('Invalid email', 400)
  if (!name || name.length > MAX_NAME) return fail('Invalid name', 400)

  const stripe = getStripe(context)
  if (!stripe) return fail('Payments are not available', 503)

  const { origin } = new URL(request.url)
  // Read back by stripe-webhook.ts once the payment is confirmed.
  const metadata = { planId: plan.id, name }
  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: plan.price * 100,
            product_data: { name: plan.name, description: plan.detail },
          },
        },
      ],
      metadata,
      payment_intent_data: { description: plan.name, metadata },
      success_url: `${origin}/register?payment=success&plan=${plan.id}`,
      cancel_url: `${origin}/register?payment=cancelled`,
    })
    return Response.json({ url: session.url }, { headers: NO_STORE })
  } catch (error) {
    console.error('Could not open a Stripe payment page:', error instanceof Error ? error.message : 'unknown error')
    return fail('Payments are not available', 502)
  }
}

export const config = { path: '/api/checkout', method: 'POST' }
