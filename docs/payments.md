# Payments (Stripe)

Status: real payments on the live site, test payments on previews.

## How it works
1. The student completes the enrolment form. It is saved in Netlify Forms, as before.
2. `POST /api/checkout` opens a Stripe payment page. Prices come from `src/data/plans.ts`, not from the browser and not from the Stripe product catalogue.
3. Stripe calls `POST /api/stripe-webhook` when the payment is confirmed. The student gets the "Purchase completed" email (`netlify/lib/purchaseEmail.ts`). For a course, the account is created if new and gets the course role in Netlify Identity. A new student's email has a button to choose a password (`/login#setup=...`, handled by `POST /api/set-password`); it works once, for 14 days. Later, "Forgot password" does the same job.
4. The academy gets a "New sale" email at the support mailbox (`netlify/lib/saleEmail.ts`). Replying to it writes to the student. On previews it says "Test sale".
5. The student returns to `/register?payment=success` or `/register?payment=cancelled`.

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
| `VITE_PAYMENTS` | `on` shows the payment step and policy pages. Set in `netlify.toml` for the live site and previews. To stop taking payments, remove it from `context.production` and redeploy. |

If the email cannot be sent, the webhook returns an error and Stripe retries; check Stripe > Webhooks for failures.

Webhook events: `checkout.session.completed` and `checkout.session.async_payment_succeeded`.

## After going live
- VAT: Article 11 (small undertaking), so prices are final and no VAT is added. Ask the accountant about online students in other EU countries.
- The owner's lawyer approved the terms, refund policy and purchase email on 27 December 2026. Ask again before changing their meaning.
- If a fact on a policy page is missing, wrap it in `OwnerBlank`; the live build fails until it is filled in.
