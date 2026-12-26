// Sends email through Resend (https://resend.com).
import { CONTACT_EMAIL } from '../../src/data/contact'

export interface EmailContent {
  subject: string
  html: string
  text: string
}

export function isEmailReady(): boolean {
  return Boolean(process.env.RESEND_API_KEY)
}

/** Repeating the same `key` within 24 hours does not send a second email. `copyTo` is hidden from the recipient. */
export async function sendEmail(to: string, content: EmailContent, key: string, copyTo?: string): Promise<void> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': key,
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || `E4 Chess Academy <${CONTACT_EMAIL}>`,
      to: [to],
      ...(copyTo ? { bcc: [copyTo] } : {}),
      reply_to: CONTACT_EMAIL,
      ...content,
    }),
  })
  if (response.ok) return
  const problem = (await response.json().catch(() => null)) as { name?: string } | null
  // This email already went out, with slightly different content.
  if (problem?.name === 'invalid_idempotent_request') return
  throw new Error(`Email was refused with status ${response.status} (${problem?.name ?? 'unknown'})`)
}
