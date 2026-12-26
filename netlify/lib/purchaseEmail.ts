// The "Purchase completed" email. Email apps ignore most modern CSS, so this uses
// tables, inline styles and system fonts, with solid colours behind every picture.
import { CONTACT_EMAIL } from '../../src/data/contact'
import { findCourse } from '../../src/data/courses'
import type { EnrolmentPlan } from '../../src/data/plans'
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

const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif"
const SANS = "Lato,'Segoe UI',Helvetica,Arial,sans-serif"

function escapeHtml(value: string): string {
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  return value.replace(/[&<>"']/g, (character) => entities[character])
}

function formatPaid(cents: number): string {
  return `€${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`
}

/** Label and value lines of the package card. */
function packageRows({ plan, amountPaid, paidAt }: PurchaseEmailInput): [string, string][] {
  const course = findCourse(plan.courseId)
  const date = paidAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
  const contents: [string, string][] = course
    ? [
        ['Level', course.level],
        ['Lessons', `${course.lessons} × ${course.lessonLength}`],
        ['Duration', course.duration],
        ['Format', course.format],
      ]
    : [['Includes', plan.detail]]
  return [...contents, ['Date', date], ['Amount paid', formatPaid(amountPaid)]]
}

interface Wording { next: string; button?: { label: string; url: string }; note?: string }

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

function rowHtml([label, value]: [string, string], isLast: boolean): string {
  const line = isLast ? '' : 'border-bottom:1px solid #1f6268;'
  const valueStyle = isLast ? `font:bold 22px ${SERIF};color:#dfc080;` : `font:bold 15px ${SANS};color:#f8f3e9;`
  return `<tr>
<td style="padding:12px 0;${line}font:14px ${SANS};color:#c5d3d0;">${escapeHtml(label)}</td>
<td align="right" style="padding:12px 0 12px 16px;${line}${valueStyle}">${escapeHtml(value)}</td>
</tr>`
}

function buttonHtml({ label, url }: { label: string; url: string }): string {
  return `<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:28px auto 0;"><tr>
<td align="center" bgcolor="#dfc080" style="border-radius:999px;background-color:#dfc080;background-image:linear-gradient(180deg,#ebd29a,#dfc080 45%,#cda862);">
<a href="${escapeHtml(url)}" style="display:inline-block;padding:15px 34px;font:bold 16px ${SANS};color:#00383f;text-decoration:none;border-radius:999px;">${escapeHtml(label)}</a>
</td></tr></table>`
}

export function buildPurchaseEmail(input: PurchaseEmailInput): EmailContent {
  const { name, plan, origin } = input
  const rows = packageRows(input)
  const { next, button, note } = wording(input)
  const tagline = findCourse(plan.courseId)?.tagline ?? 'Private Lessons'
  const thanks = `Hi ${name || 'there'}, thank you for your purchase. Your payment is confirmed.`

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>Purchase completed</title></head>
<body style="margin:0;padding:0;background-color:#00383f;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(plan.name)}: your payment is confirmed.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#00383f" background="${origin}/email/background.jpg" style="background-color:#00383f;background-image:url('${origin}/email/background.jpg');background-position:top center;background-size:100% 100%;background-repeat:no-repeat;">
<tr><td align="center" style="padding:36px 14px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td align="center" style="padding-bottom:26px;"><img src="${origin}/email/logo.png" width="180" alt="E4 Chess Academy" style="display:block;width:180px;height:auto;border:0;font:bold 24px ${SERIF};color:#dfc080;"></td></tr>
<tr><td align="center" style="font:bold 12px ${SANS};letter-spacing:3px;color:#dfc080;">PAYMENT CONFIRMED</td></tr>
<tr><td align="center" style="padding-top:10px;"><h1 style="margin:0;font:bold 34px/1.2 ${SERIF};color:#f8f3e9;">Purchase Completed</h1></td></tr>
<tr><td align="center" style="padding:16px 0 26px;"><div style="width:60px;height:2px;line-height:2px;font-size:0;background-color:#dfc080;">&nbsp;</div></td></tr>
<tr><td bgcolor="#00323a" style="background-color:#00323a;border:1px solid #6b7a5c;border-radius:16px;padding:30px 26px;">
<p style="margin:0;font:16px/1.6 ${SANS};color:#f8f3e9;">${escapeHtml(thanks)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;"><tr>
<td bgcolor="#00464f" style="background-color:#00464f;border:1px solid #dfc080;border-radius:12px;padding:22px 20px 10px;">
<p style="margin:0;font:bold 11px ${SANS};letter-spacing:2px;color:#dfc080;">YOUR PACKAGE</p>
<h2 style="margin:8px 0 4px;font:bold 24px/1.25 ${SERIF};color:#f8f3e9;">${escapeHtml(plan.name)}</h2>
<p style="margin:0 0 10px;font:italic 15px ${SERIF};color:#dfc080;">${escapeHtml(tagline)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows.map((row, index) => rowHtml(row, index === rows.length - 1)).join('\n')}
</table></td></tr></table>
<p style="margin:24px 0 0;font:16px/1.6 ${SANS};color:#f8f3e9;">${escapeHtml(next)}</p>
${button ? buttonHtml(button) : ''}
${note ? `<p style="margin:16px 0 0;text-align:center;font:13px/1.5 ${SANS};color:#c5d3d0;">${escapeHtml(note)}</p>` : ''}
</td></tr>
<tr><td align="center" style="padding:26px 10px 0;font:14px/1.7 ${SANS};color:#c5d3d0;">
Questions? Reply to this email or write to <a href="mailto:${CONTACT_EMAIL}" style="color:#dfc080;">${CONTACT_EMAIL}</a><br>
<a href="${origin}" style="color:#dfc080;text-decoration:none;">E4 Chess Academy</a> &nbsp;·&nbsp; Think · Plan · Win
</td></tr>
</table></td></tr></table></body></html>`

  const text = [
    'PURCHASE COMPLETED',
    thanks,
    [`Your package: ${plan.name}`, ...rows.map(([label, value]) => `${label}: ${value}`)].join('\n'),
    next,
    button && `${button.label}: ${button.url}`,
    note,
    `Questions? Reply to this email or write to ${CONTACT_EMAIL}`,
    'E4 Chess Academy',
  ].filter(Boolean).join('\n\n')

  return { subject: `Purchase completed: ${plan.name}`, html, text }
}
