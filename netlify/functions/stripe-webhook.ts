// POST /api/stripe-webhook
// Stripe calls this when a payment is confirmed. For a course, the student is
// invited (if new) and the course is unlocked. Any error returns 500, which makes
// Stripe try again later.
import type Stripe from 'stripe'
import { findPlan } from '../../src/data/plans'
import { getStripe, isLiveSite, mayGrantAccess, type FunctionContext } from '../lib/stripe'
import { grantCourse } from '../lib/students'

async function handlePaidSession(session: Stripe.Checkout.Session, context: FunctionContext): Promise<void> {
  // Some payment methods confirm days later; Stripe then sends async_payment_succeeded.
  if (session.payment_status !== 'paid') return
  const plan = findPlan(session.metadata?.planId)
  // Private lessons unlock nothing; the academy arranges them from the enrolment form.
  if (!plan?.courseId) return
  const email = session.customer_details?.email ?? session.customer_email
  if (!email) throw new Error(`Payment ${session.id} has no email`)
  if (!mayGrantAccess(context, email)) {
    console.log(`Test payment ${session.id}: email is not in STRIPE_TEST_EMAILS, so no access was given.`)
    return
  }
  await grantCourse(email, session.metadata?.name ?? '', plan.courseId)
}

export default async function handler(request: Request, context: FunctionContext): Promise<Response> {
  const stripe = getStripe(context)
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!stripe || !secret) return new Response('Payments are not available', { status: 503 })

  let event: Stripe.Event
  try {
    // The signature proves the message is from Stripe. It covers the exact raw body.
    event = await stripe.webhooks.constructEventAsync(
      await request.text(),
      request.headers.get('stripe-signature') ?? '',
      secret,
    )
  } catch {
    return new Response('Invalid signature', { status: 400 })
  }
  if (event.livemode !== isLiveSite(context)) return new Response('Wrong mode', { status: 400 })

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    try {
      await handlePaidSession(event.data.object, context)
    } catch (error) {
      console.error(`Could not process payment event ${event.id}:`, error instanceof Error ? error.message : 'unknown error')
      return new Response('Could not process the payment', { status: 500 })
    }
  }
  return new Response('ok')
}

export const config = { path: '/api/stripe-webhook', method: 'POST' }
