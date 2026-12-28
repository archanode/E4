// The "New sale" email to the academy's own mailbox, so that no student waits
// for a lesson time unnoticed. Replying to it writes to the student.
import type { EnrolmentPlan } from '../../src/data/plans'
import { cardHtml, emailPage, escapeHtml, noteHtml, paragraphHtml, type Row } from './emailLayout'
import { formatPaid } from './purchaseEmail'
import type { EmailContent } from './sendEmail'
import { formatReceived } from './withdrawalEmail'

export interface SaleEmailInput {
  name: string
  email: string
  plan: EnrolmentPlan
  /** In cents, as charged by Stripe. */
  amountPaid: number
  paidAt: Date
  /** Site address, used for the pictures and links. */
  origin: string
  /** Marks payments made with Stripe's test cards. */
  isTest: boolean
}

export function buildSaleEmail(input: SaleEmailInput): EmailContent {
  const { email, plan, amountPaid, paidAt, origin, isTest } = input
  // An email subject must stay on one line.
  const name = input.name.replace(/\s+/g, ' ').trim() || 'Name not given'
  const paid = formatPaid(amountPaid)
  const title = isTest ? 'Test Sale' : 'New Sale'
  const intro = isTest ? 'This is a test payment. No money was charged.' : `${name} has just paid ${paid}.`
  const next = plan.courseId
    ? 'The course is already open in the student portal. You do not need to do anything to unlock it.'
    : 'Please contact the student to arrange the lesson time. They are waiting for your email.'
  const note = "Reply to this email to write to the student. Their enrolment form is in Netlify, under Forms."
  const rows: Row[] = [
    ['Student', name],
    ['Email', email],
    ['Includes', plan.detail],
    ['Date', formatReceived(paidAt)],
    ['Amount paid', paid],
  ]

  return {
    subject: `${isTest ? 'Test sale' : 'New sale'}: ${plan.name}, ${paid} (${name})`,
    html: emailPage({
      origin,
      title,
      preheader: `${name} bought ${plan.name}.`,
      eyebrow: plan.courseId ? 'COURSE UNLOCKED' : 'ACTION NEEDED',
      heading: title,
      body: [
        paragraphHtml(escapeHtml(intro)),
        cardHtml({ label: 'PURCHASED', title: plan.name, tagline: plan.courseId ? 'Group Course' : 'Private Lessons', rows, highlightLast: true }),
        paragraphHtml(escapeHtml(next), 24),
        noteHtml(escapeHtml(note), 'left'),
      ].join('\n'),
      contactLine: false,
    }),
    text: [
      title.toUpperCase(),
      intro,
      [`Purchased: ${plan.name}`, ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n'),
      next,
      note,
      'E4 Chess Academy',
    ].join('\n\n'),
  }
}
