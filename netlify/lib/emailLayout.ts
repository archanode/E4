// The branded frame shared by every email. Email apps ignore most modern CSS, so
// this uses tables, inline styles and system fonts, with solid colours behind
// every picture.
import { CONTACT_EMAIL } from '../../src/data/contact'

const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif"
const SANS = "Lato,'Segoe UI',Helvetica,Arial,sans-serif"

export type Row = [label: string, value: string]
export interface EmailLink { label: string; url: string }

export const footerText = `Questions? Reply to this email or write to ${CONTACT_EMAIL}\n\nE4 Chess Academy`

export function escapeHtml(value: string): string {
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  return value.replace(/[&<>"']/g, (character) => entities[character])
}

/** `html` must already be escaped. */
export function paragraphHtml(html: string, marginTop = 0): string {
  return `<p style="margin:${marginTop}px 0 0;font:16px/1.6 ${SANS};color:#f8f3e9;">${html}</p>`
}

/** Small print. `html` must already be escaped. */
export function noteHtml(html: string, align: 'center' | 'left' = 'center'): string {
  return `<p style="margin:16px 0 0;text-align:${align};font:13px/1.6 ${SANS};color:#c5d3d0;">${html}</p>`
}

export function linkHtml({ label, url }: EmailLink): string {
  return `<a href="${escapeHtml(url)}" style="color:#dfc080;">${escapeHtml(label)}</a>`
}

export function buttonHtml({ label, url }: EmailLink): string {
  return `<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:28px auto 0;"><tr>
<td align="center" bgcolor="#dfc080" style="border-radius:999px;background-color:#dfc080;background-image:linear-gradient(180deg,#ebd29a,#dfc080 45%,#cda862);">
<a href="${escapeHtml(url)}" style="display:inline-block;padding:15px 34px;font:bold 16px ${SANS};color:#00383f;text-decoration:none;border-radius:999px;">${escapeHtml(label)}</a>
</td></tr></table>`
}

/** A titled block under a thin line. `body` must already be escaped. */
export function sectionHtml(heading: string, body: string): string {
  return `<div style="margin-top:32px;border-top:1px solid #1f6268;padding-top:22px;">
<h2 style="margin:0;font:bold 18px/1.3 ${SERIF};color:#dfc080;">${escapeHtml(heading)}</h2>
${body}
</div>`
}

function rowHtml([label, value]: Row, isLast: boolean, highlightLast: boolean): string {
  const line = isLast ? '' : 'border-bottom:1px solid #1f6268;'
  const valueStyle = isLast && highlightLast ? `font:bold 22px ${SERIF};color:#dfc080;` : `font:bold 15px ${SANS};color:#f8f3e9;`
  return `<tr>
<td style="padding:12px 0;${line}font:14px ${SANS};color:#c5d3d0;">${escapeHtml(label)}</td>
<td align="right" style="padding:12px 0 12px 16px;word-break:break-word;${line}${valueStyle}">${escapeHtml(value)}</td>
</tr>`
}

interface CardOptions {
  label: string
  title: string
  tagline: string
  rows: Row[]
  /** Shows the last value large and gold, for a price. */
  highlightLast?: boolean
}

export function cardHtml({ label, title, tagline, rows, highlightLast = false }: CardOptions): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;"><tr>
<td bgcolor="#00464f" style="background-color:#00464f;border:1px solid #dfc080;border-radius:12px;padding:22px 20px 10px;">
<p style="margin:0;font:bold 11px ${SANS};letter-spacing:2px;color:#dfc080;">${escapeHtml(label)}</p>
<h2 style="margin:8px 0 4px;font:bold 24px/1.25 ${SERIF};color:#f8f3e9;">${escapeHtml(title)}</h2>
<p style="margin:0 0 10px;font:italic 15px ${SERIF};color:#dfc080;">${escapeHtml(tagline)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows.map((row, index) => rowHtml(row, index === rows.length - 1, highlightLast)).join('\n')}
</table></td></tr></table>`
}

interface PageOptions {
  /** Site address, used for the pictures and links. */
  origin: string
  title: string
  /** Shown by email apps next to the subject. */
  preheader: string
  eyebrow: string
  heading: string
  /** HTML built with the helpers above. */
  body: string
  /** False hides the "Questions?" line, for emails to the academy itself. */
  contactLine?: boolean
}

export function emailPage({ origin, title, preheader, eyebrow, heading, body, contactLine = true }: PageOptions): string {
  const contact = contactLine
    ? `Questions? Reply to this email or write to <a href="mailto:${CONTACT_EMAIL}" style="color:#dfc080;">${CONTACT_EMAIL}</a><br>`
    : ''
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background-color:#00383f;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#00383f" background="${origin}/email/background.jpg" style="background-color:#00383f;background-image:url('${origin}/email/background.jpg');background-position:top center;background-size:100% 100%;background-repeat:no-repeat;">
<tr><td align="center" style="padding:36px 14px 40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td align="center" style="padding-bottom:26px;"><img src="${origin}/email/logo.png" width="180" alt="E4 Chess Academy" style="display:block;width:180px;height:auto;border:0;font:bold 24px ${SERIF};color:#dfc080;"></td></tr>
<tr><td align="center" style="font:bold 12px ${SANS};letter-spacing:3px;color:#dfc080;">${escapeHtml(eyebrow)}</td></tr>
<tr><td align="center" style="padding-top:10px;"><h1 style="margin:0;font:bold 34px/1.2 ${SERIF};color:#f8f3e9;">${escapeHtml(heading)}</h1></td></tr>
<tr><td align="center" style="padding:16px 0 26px;"><div style="width:60px;height:2px;line-height:2px;font-size:0;background-color:#dfc080;">&nbsp;</div></td></tr>
<tr><td bgcolor="#00323a" style="background-color:#00323a;border:1px solid #6b7a5c;border-radius:16px;padding:30px 26px;">
${body}
</td></tr>
<tr><td align="center" style="padding:26px 10px 0;font:14px/1.7 ${SANS};color:#c5d3d0;">
${contact}
<a href="${origin}" style="color:#dfc080;text-decoration:none;">E4 Chess Academy</a> &nbsp;·&nbsp; Think · Plan · Win
</td></tr>
</table></td></tr></table></body></html>`
}
