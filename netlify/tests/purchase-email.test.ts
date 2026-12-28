import Stripe from 'stripe'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { findPlan } from '../../src/data/plans'
import setPassword from '../functions/set-password'
import webhook from '../functions/stripe-webhook'
import { buildSaleEmail } from '../lib/saleEmail'

const SITE = 'https://preview.example.com'
const SECRET = 'whsec_unit_test'
const STUDENT = 'student@example.com'
const ID = '11111111-1111-4111-8111-111111111111'

interface FakeUser { id: string; email: string; confirmed_at?: string; password?: string; app_metadata: Record<string, unknown> }
interface Email { to: string[]; from: string; reply_to: string; subject: string; html: string; text: string }

let users: FakeUser[]
let emails: { key: string | null; body: Email }[]
/** "New sale" emails to the academy, kept apart from the student's. */
let sales: { key: string | null; body: Email }[]
let emailStatus: number
let saleStatus: number
let otherCalls: string[]

/** Stands in for Resend and Netlify Identity's admin API. */
async function fakeFetch(input: string | URL | Request, init?: RequestInit): Promise<Response> {
  const url = String(input)
  const method = init?.method ?? 'GET'
  const body = init?.body ? JSON.parse(String(init.body)) : {}
  if (url.startsWith('https://api.resend.com/')) {
    const key = new Headers(init?.headers).get('Idempotency-Key')
    const isSale = Boolean(key?.startsWith('sale-'))
    const status = isSale ? saleStatus : emailStatus
    if (status !== 200) return Response.json({ name: 'validation_error' }, { status })
    const box = isSale ? sales : emails
    // Like Resend: a repeated key sends nothing.
    if (!box.some((sent) => sent.key === key)) box.push({ key, body })
    return Response.json({ id: 'email_1' })
  }
  if (url.includes('/admin/users?')) return Response.json({ users })
  if (method === 'POST' && url.endsWith('/admin/users')) {
    const user: FakeUser = { id: ID, email: body.email, password: body.password, confirmed_at: '2026-12-26T00:00:00Z', app_metadata: { provider: 'email', ...body.app_metadata } }
    users.push(user)
    return Response.json(user)
  }
  const user = users.find((u) => url.endsWith(`/admin/users/${u.id}`))
  if (!user) {
    otherCalls.push(url)
    return Response.json({ msg: 'not found' }, { status: 404 })
  }
  if (method === 'PUT') {
    // Like Netlify Identity: keys are merged, and null removes one.
    const merged = { ...user.app_metadata, ...body.app_metadata }
    user.app_metadata = Object.fromEntries(Object.entries(merged).filter(([, value]) => value !== null))
    if (body.password) user.password = body.password
    if (body.confirm) user.confirmed_at = '2026-12-26T00:00:00Z'
  }
  return Response.json(user)
}

const pay = async (options: { planId?: string; id?: string; name?: string; email?: string } = {}): Promise<number> => {
  const payload = JSON.stringify({
    id: 'evt_1', object: 'event', livemode: false, type: 'checkout.session.completed',
    data: { object: {
      id: options.id ?? 'cs_test_1', payment_status: 'paid', created: Date.UTC(2026, 11, 26) / 1000, amount_total: 25000,
      customer_details: { email: options.email ?? STUDENT },
      metadata: { planId: options.planId ?? 'chess-foundations', name: options.name ?? 'Ana Test' },
    } },
  })
  const signature = await Stripe.webhooks.generateTestHeaderStringAsync({ payload, secret: SECRET })
  const request = new Request(`${SITE}/api/stripe-webhook`, { method: 'POST', headers: { 'stripe-signature': signature }, body: payload })
  return (await webhook(request, { deploy: { context: 'deploy-preview' } })).status
}
const linkToken = (index = 0): string => /\/login#setup=([\w.-]+)/.exec(emails[index].body.html)?.[1] ?? ''
const choose = (token: string, password = 'new-password', origin = SITE): Promise<Response> =>
  setPassword(new Request(`${SITE}/api/set-password`, { method: 'POST', headers: { origin }, body: JSON.stringify({ token, password }) }))

beforeEach(() => {
  users = []
  emails = []
  sales = []
  otherCalls = []
  emailStatus = 200
  saleStatus = 200
  vi.stubGlobal('fetch', fakeFetch)
  vi.stubGlobal('netlifyIdentityContext', { url: `${SITE}/.netlify/identity`, token: 'operator' })
  vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_unit')
  vi.stubEnv('STRIPE_WEBHOOK_SECRET', SECRET)
  vi.stubEnv('STRIPE_TEST_EMAILS', STUDENT)
  vi.stubEnv('RESEND_API_KEY', 're_unit')
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'log').mockImplementation(() => {})
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('purchase email', () => {
  it('sends one email with the package to a new student, and no Netlify invitation', async () => {
    expect(await pay()).toBe(200)
    expect(otherCalls).toEqual([])
    expect(emails).toHaveLength(1)
    const { key, body } = emails[0]
    expect(key).toBe('purchase-cs_test_1')
    expect(body.to).toEqual([STUDENT])
    expect(body.from).toBe('E4 Chess Academy <support@e4chess.academy>')
    expect(body.subject).toBe('Purchase completed: Chess Foundations')
    for (const part of ['Chess Foundations', '€250', '12 lessons', '3 months', 'Beginner', '26 December 2026']) {
      expect(body.html).toContain(part)
      expect(body.text).toContain(part)
    }
    expect(body.html).toContain(`${SITE}/email/logo.png`)
    expect(linkToken()).not.toBe('')
    expect(users[0].app_metadata).toMatchObject({ provider: 'email', roles: ['chess-foundations'], payments: ['cs_test_1'] })
  })

  it('states the right to withdraw and links to the form and terms', async () => {
    await pay()
    for (const part of ['within 14 days', `${SITE}/withdraw`, `${SITE}/terms`, `${SITE}/refunds`, 'Sold by Elena Ghitza', '3070-0515']) {
      expect(emails[0].body.html).toContain(part)
      expect(emails[0].body.text).toContain(part)
    }
  })

  it('sends a student with a password to the sign-in page', async () => {
    users = [{ id: ID, email: STUDENT, confirmed_at: '2026-12-01T00:00:00Z', app_metadata: { roles: ['chess-foundations'] } }]
    await pay({ planId: 'advanced-strategy', email: 'Student@Example.com' })
    expect(linkToken()).toBe('')
    expect(emails[0].body.html).toContain('Open My Courses')
    expect(users[0].app_metadata.roles).toEqual(['chess-foundations', 'advanced-strategy'])
    expect(users[0].app_metadata).not.toHaveProperty('setup_expires')
  })

  it('gives a password link to a student who never accepted an earlier invitation', async () => {
    users = [{ id: ID, email: STUDENT, app_metadata: {} }]
    await pay()
    expect((await choose(linkToken())).status).toBe(200)
    expect(users[0].confirmed_at).toBeTruthy()
  })

  it.each(['trial-lesson', 'private-package'])('confirms %s without creating an account', async (planId) => {
    expect(await pay({ planId })).toBe(200)
    expect(users).toHaveLength(0)
    expect(emails[0].body.html).toContain('arrange your lesson time')
    expect(linkToken()).toBe('')
  })

  it('does not email twice when Stripe repeats a message', async () => {
    await pay()
    await pay()
    expect(emails).toHaveLength(1)
  })

  it('asks Stripe to retry when the email fails, then sends a working link', async () => {
    emailStatus = 403
    expect(await pay()).toBe(500)
    emailStatus = 200
    expect(await pay()).toBe(200)
    expect(users).toHaveLength(1)
    expect((await choose(linkToken())).status).toBe(200)
  })

  it('sends nothing for a test payment from an unlisted email', async () => {
    expect(await pay({ email: 'stranger@example.com' })).toBe(200)
    expect(emails).toHaveLength(0)
    expect(sales).toHaveLength(0)
    expect(users).toHaveLength(0)
  })

  it('shows a name as plain text, never as HTML', async () => {
    await pay({ name: '<img src=x onerror=alert(1)>' })
    expect(emails[0].body.html).not.toContain('<img src=x')
    expect(emails[0].body.html).toContain('&lt;img src=x')
  })
})

describe('new sale email', () => {
  it('tells the academy who is waiting for a lesson time, and replies go to the student', async () => {
    await pay({ planId: 'trial-lesson' })
    expect(sales).toHaveLength(1)
    const { key, body } = sales[0]
    expect(key).toBe('sale-cs_test_1')
    expect(body.to).toEqual(['support@e4chess.academy'])
    expect(body.reply_to).toBe(STUDENT)
    expect(emails[0].body.reply_to).toBe('support@e4chess.academy')
    expect(body.subject).toBe('Test sale: Trial Lesson, €250 (Ana Test)')
    for (const part of ['Trial Lesson', 'Ana Test', STUDENT, '€250', '26 December 2026', 'arrange the lesson time', 'test payment']) {
      expect(body.html).toContain(part)
      expect(body.text).toContain(part)
    }
  })

  it('says a course is already open, and never contains the password link', async () => {
    await pay()
    expect(sales[0].body.html).toContain('already open')
    expect(sales[0].body.html).not.toContain('#setup=')
  })

  it('is retried after a failure without emailing the student again', async () => {
    saleStatus = 500
    expect(await pay()).toBe(500)
    expect(emails).toHaveLength(1)
    expect(users[0].app_metadata.roles).toEqual(['chess-foundations'])
    saleStatus = 200
    expect(await pay()).toBe(200)
    expect(await pay()).toBe(200)
    expect(emails).toHaveLength(1)
    expect(sales).toHaveLength(1)
  })

  it('keeps the subject on one line and shows a name as plain text', async () => {
    await pay({ name: 'Ana\r\n<b>Test</b>' })
    expect(sales[0].body.subject).toContain('(Ana <b>Test</b>)')
    expect(sales[0].body.html).not.toContain('<b>Test')
  })

  it('is worded as a real sale on the live site', () => {
    const plan = findPlan('trial-lesson')!
    const { subject, text } = buildSaleEmail({ name: 'Ana Test', email: STUDENT, plan, amountPaid: 2000, paidAt: new Date(), origin: SITE, isTest: false })
    expect(subject).toBe('New sale: Trial Lesson, €20 (Ana Test)')
    expect(text).not.toMatch(/test payment/i)
  })
})

describe('set password', () => {
  it('saves the password once, then the link stops working', async () => {
    await pay()
    const response = await choose(linkToken())
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ email: STUDENT })
    expect(users[0].password).toBe('new-password')
    expect(users[0].app_metadata.roles).toEqual(['chess-foundations'])
    expect((await choose(linkToken(), 'other-password')).status).toBe(410)
    expect(users[0].password).toBe('new-password')
  })

  it('keeps the first link working after a second purchase', async () => {
    await pay()
    await pay({ id: 'cs_test_2', planId: 'intermediate-tactics' })
    expect((await choose(linkToken(0))).status).toBe(200)
  })

  it('refuses a link after 14 days', async () => {
    await pay()
    vi.useFakeTimers({ now: Date.now() + 15 * 24 * 60 * 60 * 1000 })
    expect((await choose(linkToken())).status).toBe(410)
  })

  it.each([
    ['a forged code', `${ID}.${'A'.repeat(43)}`, 410],
    ['an unknown student', `22222222-2222-4222-8222-222222222222.${'A'.repeat(43)}`, 410],
    ['no code', '', 410],
  ])('refuses %s', async (_label, token, status) => {
    await pay()
    expect((await choose(token)).status).toBe(status)
  })

  it('refuses a student who already has a password', async () => {
    await pay()
    const token = linkToken()
    delete users[0].app_metadata.setup_expires
    expect((await choose(token)).status).toBe(410)
  })

  it('refuses weak passwords and other websites', async () => {
    await pay()
    expect((await choose(linkToken(), 'short')).status).toBe(400)
    expect((await choose(linkToken(), 'x'.repeat(73))).status).toBe(400)
    expect((await choose(linkToken(), 'new-password', 'https://evil.example')).status).toBe(403)
  })
})
