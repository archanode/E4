// The receipt a student gets after using the online withdrawal form. Consumer
// law asks for the content of the request and the date and time it was sent.
import type { EnrolmentPlan } from '../../src/data/plans'
import { buttonHtml, cardHtml, emailPage, escapeHtml, footerText, paragraphHtml, type Row } from './emailLayout'
import type { EmailContent } from './sendEmail'

export interface WithdrawalInput {
  name: string
  email: string
  plan: EnrolmentPlan
  /** YYYY-MM-DD, if the student gave it. */
  purchaseDate?: string
  receivedAt: Date
  /** Site address, used for the pictures and links. */
  origin: string
}

function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** For example "26 December 2026 at 14:05 (Malta time)". */
export function formatReceived(receivedAt: Date): string {
  const zone = { timeZone: 'Europe/Malta' } as const
  const day = receivedAt.toLocaleDateString('en-GB', { ...zone, day: 'numeric', month: 'long', year: 'numeric' })
  const time = receivedAt.toLocaleTimeString('en-GB', { ...zone, hour: '2-digit', minute: '2-digit' })
  return `${day} at ${time} (Malta time)`
}

export function buildWithdrawalEmail(input: WithdrawalInput): EmailContent {
  const { name, email, plan, purchaseDate, receivedAt, origin } = input
  const intro = `Hi ${name}, we have received your request to withdraw from your contract with E4 Chess Academy. Please keep this email as your receipt.`
  const statement = `I withdraw from my contract for: ${plan.name}.`
  const rows: Row[] = [
    ['Name', name],
    ['Email', email],
    ['Date of purchase', purchaseDate ? formatDate(purchaseDate) : 'Not given'],
    ['Received', formatReceived(receivedAt)],
  ]
  const next = 'If you sent this within 14 days of the day you bought, we will refund you in full within 14 days, to the payment method you used. If more than 14 days had passed, our Refund Policy applies. We will email you either way.'
  const policy = { label: 'Read the Refund Policy', url: `${origin}/refunds` }

  return {
    subject: `Withdrawal request received: ${plan.name}`,
    html: emailPage({
      origin,
      title: 'Withdrawal request received',
      preheader: `${plan.name}: we have received your request.`,
      eyebrow: 'REQUEST RECEIVED',
      heading: 'Your Withdrawal Request',
      body: [
        paragraphHtml(escapeHtml(intro)),
        cardHtml({ label: 'YOUR REQUEST', title: plan.name, tagline: statement, rows }),
        paragraphHtml(escapeHtml(next), 24),
        buttonHtml(policy),
      ].join('\n'),
    }),
    text: [
      'WITHDRAWAL REQUEST RECEIVED',
      intro,
      [statement, ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n'),
      next,
      `${policy.label}: ${policy.url}`,
      footerText,
    ].join('\n\n'),
  }
}
