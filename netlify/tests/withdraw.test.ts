import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import withdraw from '../functions/withdraw'

const SITE = 'https://preview.example.com'
const VALID = { name: 'Ana Test', email: 'Student@Example.com', planId: 'chess-foundations', purchaseDate: '2026-12-20' }

interface Email { to: string[]; bcc?: string[]; subject: string; html: string; text: string }

let emails: { key: string | null; body: Email }[]
let resendStatus: number

const send = (fields: Record<string, unknown> = {}, origin = SITE): Promise<Response> =>
  withdraw(new Request(`${SITE}/api/withdraw`, { method: 'POST', headers: { origin }, body: JSON.stringify({ ...VALID, ...fields }) }))

beforeEach(() => {
  emails = []
  resendStatus = 200
  vi.useFakeTimers({ now: Date.UTC(2026, 11, 26, 23, 30) })
  vi.stubEnv('RESEND_API_KEY', 're_unit')
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    if (resendStatus !== 200) return Response.json({ name: 'validation_error' }, { status: resendStatus })
    emails.push({ key: new Headers(init.headers).get('Idempotency-Key'), body: JSON.parse(String(init.body)) })
    return Response.json({ id: 'email_1' })
  })
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('withdraw', () => {
  it('emails a dated receipt to the student with a copy to the academy', async () => {
    const response = await send()
    expect(response.status).toBe(200)
    // Malta is an hour ahead of UTC in winter.
    expect(await response.json()).toEqual({ received: '27 December 2026 at 00:30 (Malta time)' })
    expect(emails).toHaveLength(1)
    const { body } = emails[0]
    expect(body.to).toEqual(['student@example.com'])
    expect(body.bcc).toEqual(['support@e4chess.academy'])
    expect(body.subject).toBe('Withdrawal request received: Chess Foundations')
    for (const part of ['Ana Test', 'student@example.com', 'I withdraw from my contract for: Chess Foundations.', '20 December 2026', '27 December 2026 at 00:30 (Malta time)']) {
      expect(body.html).toContain(part)
      expect(body.text).toContain(part)
    }
  })

  it('accepts a request without a purchase date', async () => {
    expect((await send({ purchaseDate: '' })).status).toBe(200)
    expect(emails[0].body.text).toContain('Date of purchase: Not given')
  })

  it('uses the same key for a repeated request, and another for a different one', async () => {
    await send()
    await send()
    await send({ planId: 'trial-lesson' })
    expect(emails[1].key).toBe(emails[0].key)
    expect(emails[2].key).not.toBe(emails[0].key)
  })

  it.each([
    ['no name', { name: ' ' }],
    ['a link in the name', { name: 'Win at https://evil.example' }],
    ['a long name', { name: 'x'.repeat(101) }],
    ['a bad email', { email: 'nobody' }],
    ['two emails', { email: 'a@example.com,b@example.com' }],
    ['an unknown purchase', { planId: 'other' }],
    ['an impossible date', { purchaseDate: '2026-02-31' }],
  ])('refuses %s', async (_label, fields) => {
    expect((await send(fields)).status).toBe(400)
    expect(emails).toHaveLength(0)
  })

  it('shows a name as plain text, never as HTML', async () => {
    await send({ name: '<b>Ana</b>' })
    expect(emails[0].body.html).not.toContain('<b>Ana')
  })

  it('refuses other websites', async () => {
    expect((await send({}, 'https://evil.example')).status).toBe(403)
  })

  it('says so when the receipt cannot be sent', async () => {
    resendStatus = 500
    expect((await send()).status).toBe(502)
    vi.stubEnv('RESEND_API_KEY', '')
    expect((await send()).status).toBe(503)
  })
})
