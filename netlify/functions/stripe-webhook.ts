// POST /api/stripe-webhook
// Stripe calls this when a payment is confirmed. The student gets the "Purchase
// completed" email and, for a course, access to it. The academy gets a "New sale"
// email. Any error returns 500, which makes Stripe try again later.
import type Stripe from 'stripe'
import { CONTACT_EMAIL } from '../../src/data/contact'
import { findPlan } from '../../src/data/plans'
import { buildPurchaseEmail } from '../lib/purchaseEmail'
import { buildSaleEmail } from '../lib/saleEmail'
import { isEmailReady, sendEmail } from '../lib/sendEmail'
import { setupUrl } from '../lib/setupLink'
import { getStripe, isLiveSite, mayGrantAccess, type FunctionContext } from '../lib/stripe'
import { grantCourse, grantCourseWithInvite, markPaymentDone } from '../lib/students'

interface Site { context: FunctionContext; origin: string; secret: string }

async function handlePaidSession(session: Stripe.Checkout.Session, site: Site): Promise<void> {
  // Some payment methods confirm days later; Stripe then sends async_payment_succeeded.
  if (session.payment_status !== 'paid') return
  const plan = findPlan(session.metadata?.planId)
  if (!plan) return
  const email = (session.customer_details?.email ?? session.customer_email)?.trim().toLowerCase()
  if (!email) throw new Error(`Payment ${session.id} has no email`)
  if (!mayGrantAccess(site.context, email)) {
    console.log(`Test payment ${session.id}: email is not in STRIPE_TEST_EMAILS, so nothing was sent or unlocked.`)
    return
  }
  const name = session.metadata?.name ?? ''

  if (!isEmailReady()) {
    console.error('RESEND_API_KEY is missing: no purchase email was sent.')
    if (plan.courseId) await grantCourseWithInvite(email, name, plan.courseId)
    return
  }

  // Private lessons unlock nothing; the academy arranges them by email.
  const access = plan.courseId ? await grantCourse(email, name, plan.courseId, session.id) : undefined
  const sale = {
    name,
    plan,
    amountPaid: session.amount_total ?? plan.price * 100,
    paidAt: new Date(session.created * 1000),
    origin: site.origin,
  }
  // Null means an earlier try already served the student.
  if (access !== null) {
    const setPasswordUrl = access?.needsPassword ? setupUrl(site.origin, access.student.id, site.secret) : undefined
    await sendEmail(email, buildPurchaseEmail({ ...sale, setPasswordUrl }), `purchase-${session.id}`)
    if (access) await markPaymentDone(access.student, session.id)
  }

  // Last, so a problem here never delays the student. The key stops duplicates on a retry.
  const notice = buildSaleEmail({ ...sale, email, isTest: !isLiveSite(site.context) })
  await sendEmail(CONTACT_EMAIL, notice, `sale-${session.id}`, { replyTo: email })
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
      await handlePaidSession(event.data.object, { context, secret, origin: new URL(request.url).origin })
    } catch (error) {
      console.error(`Could not process payment event ${event.id}:`, error instanceof Error ? error.message : 'unknown error')
      return new Response('Could not process the payment', { status: 500 })
    }
  }
  return new Response('ok')
}

export const config = { path: '/api/stripe-webhook', method: 'POST' }
