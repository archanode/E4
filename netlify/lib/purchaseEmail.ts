// The "Purchase completed" email. It is also the student's lasting record of the
// contract, so it states the right to withdraw in full instead of only linking to it.
import { LEGAL_NAME, POSTAL_ADDRESS, VAT_NUMBER } from '../../src/data/contact'
import { findCourse } from '../../src/data/courses'
import type { EnrolmentPlan } from '../../src/data/plans'
import { WITHDRAW_LABEL, WITHDRAW_PATH } from '../../src/lib/withdrawal'
import { buttonHtml, cardHtml, emailPage, escapeHtml, footerText, linkHtml, noteHtml, paragraphHtml, sectionHtml, type EmailLink, type Row } from './emailLayout'
import type { EmailContent } from './sendEmail'

export interface PurchaseEmailInput {
  name: string
  plan: EnrolmentPlan
  /** In cents, as charged by Stripe. */
  amountPaid: number
  paidAt: Date
  /** Site address, used for the pictures and links. */
  origin: string
  /** Set for a student who still has to choose a password. */
  setPasswordUrl?: string
}

export function formatPaid(cents: number): string {
  return `€${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`
}

/** Label and value lines of the package card. */
function packageRows({ plan, amountPaid, paidAt }: PurchaseEmailInput): Row[] {
  const course = findCourse(plan.courseId)
  const date = paidAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const contents: Row[] = course
    ? [
        ['Level', course.level],
        ['Lessons', `${course.lessons} × ${course.lessonLength}`],
        ['Duration', course.duration],
        ['Format', course.format],
      ]
    : [['Includes', plan.detail]]
  return [...contents, ['Date', date], ['Amount paid', formatPaid(amountPaid)]]
}

interface Wording { next: string; button?: EmailLink; note?: string }

function wording({ plan, origin, setPasswordUrl }: PurchaseEmailInput): Wording {
  if (!plan.courseId) {
    return { next: "We'll email you to arrange your lesson time. You can also reply to this email with the days and times that suit you." }
  }
  if (!setPasswordUrl) {
    return {
      next: 'Your course is now open in your student portal. Sign in with your usual password to start.',
      button: { label: 'Open My Courses', url: `${origin}/login` },
    }
  }
  return {
    next: 'Your course is now open in your student portal. Choose a password to start.',
    button: { label: 'Set Your Password and Start', url: setPasswordUrl },
    note: 'This button works once, for 14 days. After that, use "Forgot password" on the sign-in page.',
  }
}

const RIGHT_TO_WITHDRAW = 'You can withdraw from this contract within 14 days of the day you bought, without giving a reason. Use our online form, or email us your name, what you bought and that you want to withdraw. You are in time if you send it before the 14 days end. We will refund you in full within 14 days of receiving it, to the payment method you used, even if your lessons have started. Access to the course then ends.'
const TERMS = 'This is a one-time payment, not a subscription. You accepted our terms and refund policy when you enrolled:'
const SELLER = `Sold by ${LEGAL_NAME}, trading as E4 Chess Academy, ${POSTAL_ADDRESS}. VAT number: ${VAT_NUMBER}.`

export function buildPurchaseEmail(input: PurchaseEmailInput): EmailContent {
  const { name, plan, origin } = input
  const rows = packageRows(input)
  const { next, button, note } = wording(input)
  const tagline = findCourse(plan.courseId)?.tagline ?? 'Private Lessons'
  const thanks = `Hi ${name || 'there'}, thank you for your purchase. Your payment is confirmed.`
  const withdraw: EmailLink = { label: WITHDRAW_LABEL, url: `${origin}${WITHDRAW_PATH}` }
  const policies: EmailLink[] = [
    { label: 'Terms of Service', url: `${origin}/terms` },
    { label: 'Refund Policy', url: `${origin}/refunds` },
    { label: 'Privacy Policy', url: `${origin}/privacy` },
  ]

  const html = emailPage({
    origin,
    title: 'Purchase completed',
    preheader: `${plan.name}: your payment is confirmed.`,
    eyebrow: 'PAYMENT CONFIRMED',
    heading: 'Purchase Completed',
    body: [
      paragraphHtml(escapeHtml(thanks)),
      cardHtml({ label: 'YOUR PACKAGE', title: plan.name, tagline, rows, highlightLast: true }),
      paragraphHtml(escapeHtml(next), 24),
      button && buttonHtml(button),
      note && noteHtml(escapeHtml(note)),
      sectionHtml('Your Right to Withdraw', noteHtml(escapeHtml(RIGHT_TO_WITHDRAW), 'left') + noteHtml(linkHtml(withdraw), 'left')),
      sectionHtml('Your Terms', noteHtml(escapeHtml(TERMS), 'left') + noteHtml(policies.map(linkHtml).join(' &nbsp;·&nbsp; '), 'left') + noteHtml(escapeHtml(SELLER), 'left')),
    ].filter(Boolean).join('\n'),
  })

  const text = [
    'PURCHASE COMPLETED',
    thanks,
    [`Your package: ${plan.name}`, ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n'),
    next,
    button && `${button.label}: ${button.url}`,
    note,
    `YOUR RIGHT TO WITHDRAW\n${RIGHT_TO_WITHDRAW}\n${withdraw.label}: ${withdraw.url}`,
    `YOUR TERMS\n${TERMS}\n${policies.map(({ label, url }) => `${label}: ${url}`).join('\n')}\n${SELLER}`,
    footerText,
  ].filter(Boolean).join('\n\n')

  return { subject: `Purchase completed: ${plan.name}`, html, text }
}
