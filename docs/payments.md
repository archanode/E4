# Payments (Stripe)

Status: built, test mode only. The live site does not show the payment step.

## How it works
1. The student completes the enrolment form. It is saved in Netlify Forms, as before.
2. `POST /api/checkout` opens a Stripe payment page. Prices come from `src/data/plans.ts`, not from the browser and not from the Stripe product catalogue.
3. Stripe calls `POST /api/stripe-webhook` when the payment is confirmed. The student gets the "Purchase completed" email (`netlify/lib/purchaseEmail.ts`). For a course, the account is created if new and gets the course role in Netlify Identity. A new student's email has a button to choose a password (`/login#setup=...`, handled by `POST /api/set-password`); it works once, for 14 days. Later, "Forgot password" does the same job.
4. The student returns to `/register?payment=success` or `/register?payment=cancelled`.

"Single Private Lesson" is for enrolled students only, so it is sent without payment.

## Withdrawals and refunds
Students use `/withdraw` (required in Malta since 19 June 2026: Consumer Rights (Amendment) Regulations 2026, LN 145). `POST /api/withdraw` emails them a receipt with the date and time, with a hidden copy to the support mailbox. Nothing is refunded automatically. For each request:
1. Find the payment in Stripe by the student's email and check the purchase date.
2. Refund it in Stripe within 14 days of the request.
3. Remove the course role in Netlify Identity; a refund does not do that.
4. Tell the student.

## Settings (Netlify environment variables, set by the owner)
| Name | Value |
|---|---|
| `STRIPE_SECRET_KEY` | Deploy previews: test key. Production: live key. The code refuses the wrong one. |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook endpoint for the same mode. Also signs the password links: changing it cancels unused ones. |
| `STRIPE_TEST_EMAILS` | Deploy previews only. Comma-separated emails that a test payment may unlock courses for. Previews share the live student accounts. |
| `RESEND_API_KEY` | Resend key with sending access only. Without it, no purchase email is sent and new course students get Netlify's standard invitation. |
| `EMAIL_FROM` | Optional. Default: `E4 Chess Academy <support@e4chess.academy>`. The domain must be verified in Resend. |
| `VITE_PAYMENTS` | `on` shows the payment step. Set in `netlify.toml`, previews only. |

If the email cannot be sent, the webhook returns an error and Stripe retries; check Stripe > Webhooks for failures.

Webhook events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`.

## Before going live
- Terms (`src/pages/Terms.tsx`) and refund policy (`src/pages/Refunds.tsx`): drafted, shown only when payments are on. All blanks are filled in; a lawyer's review is still needed. Wrap a missing fact in `OwnerBlank` and a production build fails until it is filled in.
- A lawyer's check of the purchase email: it states the right to withdraw in full and names the seller, but only links to the full terms.
- VAT: Article 11 (small undertaking), so prices are final and no VAT is added. Ask the accountant about online students in other EU countries.
- Live key and live webhook in the production context, then `VITE_PAYMENTS = "on"` there.
- One real purchase and refund.
