# Payments (Stripe)

Status: built, test mode only. The live site does not show the payment step.

## How it works
1. The student completes the enrolment form. It is saved in Netlify Forms, as before.
2. `POST /api/checkout` opens a Stripe payment page. Prices come from `src/data/plans.ts`, not from the browser and not from the Stripe product catalogue.
3. Stripe calls `POST /api/stripe-webhook` when the payment is confirmed. For a course, the student is invited (if new) and gets the course role in Netlify Identity.
4. The student returns to `/register?payment=success` or `/register?payment=cancelled`.

"Single Private Lesson" is for enrolled students only, so it is sent without payment.
Refunds do not remove course access; remove the role in Netlify Identity by hand.

## Settings (Netlify environment variables, set by the owner)
| Name | Value |
|---|---|
| `STRIPE_SECRET_KEY` | Deploy previews: test key. Production: live key. The code refuses the wrong one. |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook endpoint for the same mode. |
| `STRIPE_TEST_EMAILS` | Deploy previews only. Comma-separated emails that a test payment may unlock courses for. Previews share the live student accounts. |
| `VITE_PAYMENTS` | `on` shows the payment step. Set in `netlify.toml`, previews only. |

Webhook events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`.

## Before going live
- Terms of service and refund policy pages, linked from the enrolment form.
- VAT decision from the accountant (Stripe Tax is not used by the code).
- Live key and live webhook in the production context, then `VITE_PAYMENTS = "on"` there.
- One real purchase and refund.
