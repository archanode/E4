import Stripe from 'stripe'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { courses } from '../../src/data/courses'
import { PLAN_CATEGORIES } from '../../src/data/plans'
import checkout from '../functions/checkout'
import webhook from '../functions/stripe-webhook'
import type { FunctionContext } from '../lib/stripe'

const SITE = 'https://preview.example.com'
const PREVIEW: FunctionContext = { deploy: { context: 'deploy-preview' } }
const LIVE: FunctionContext = { deploy: { context: 'production' } }
const WEBHOOK_SECRET = 'whsec_unit_test'
const STUDENT = 'student@example.com'
const STUDENT_ID = '11111111-1111-4111-8111-111111111111'

interface Call { method: string; url: string; body: string }
interface FakeUser { id: string; email: string; app_metadata: Record<string, unknown> }

let calls: Call[]
let users: FakeUser[]
let failRoleUpdate: boolean

/** Stands in for Stripe's API and Netlify Identity's admin API. */
async function fakeFetch(input: string | URL | Request, init?: RequestInit): Promise<Response> {
  const url = input instanceof Request ? input.url : String(input)
  const method = init?.method ?? 'GET'
  const body = String(init?.body ?? '')
  calls.push({ method, url, body })
  if (url.includes('api.stripe.com')) return Response.json({ id: 'cs_test_1', url: 'https://checkout.stripe.com/c/pay/cs_test_1' })
  if (url.includes('/admin/users?')) {
    const params = new URL(url).searchParams
    const size = Number(params.get('per_page'))
    const start = (Number(params.get('page')) - 1) * size
    return Response.json({ users: users.slice(start, start + size) })
  }
  if (url.endsWith('/invite')) {
    const user = { id: STUDENT_ID, email: (JSON.parse(body) as { email: string }).email, app_metadata: {} }
    users.push(user)
    return Response.json(user)
  }
  const user = users.find((u) => url.endsWith(`/admin/users/${u.id}`))
  if (method === 'PUT' && user && !failRoleUpdate) {
    user.app_metadata = (JSON.parse(body) as FakeUser).app_metadata
    return Response.json(user)
  }
  return Response.json({ msg: 'failed' }, { status: 500 })
}

const invites = (): Call[] => calls.filter((c) => c.url.endsWith('/invite'))
const rolesOf = (email: string): unknown => users.find((u) => u.email === email)?.app_metadata.roles

beforeEach(() => {
  calls = []
  users = []
  failRoleUpdate = false
  vi.stubGlobal('fetch', fakeFetch)
  vi.stubGlobal('netlifyIdentityContext', { url: `${SITE}/.netlify/identity`, token: 'operator' })
  vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_unit')
  vi.stubEnv('STRIPE_WEBHOOK_SECRET', WEBHOOK_SECRET)
  vi.stubEnv('STRIPE_TEST_EMAILS', STUDENT)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'log').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.restoreAllMocks()
})

describe('checkout', () => {
  const order = { planId: 'chess-foundations', email: STUDENT, name: 'Ana Test' }
  const post = (body: unknown, context = PREVIEW, origin = SITE): Promise<Response> =>
    checkout(new Request(`${SITE}/api/checkout`, { method: 'POST', headers: { origin }, body: JSON.stringify(body) }), context)

  it.each(PLAN_CATEGORIES.flatMap((c) => c.plans).filter((p) => p.payOnline))(
    'charges the listed price for $name',
    async (plan) => {
      const response = await post({ ...order, planId: plan.id, price: 1 })
      expect(response.status).toBe(200)
      expect(await response.json()).toEqual({ url: 'https://checkout.stripe.com/c/pay/cs_test_1' })
      const sent = new URLSearchParams(calls[0].body)
      expect(sent.get('line_items[0][price_data][unit_amount]')).toBe(String(plan.price * 100))
      expect(sent.get('line_items[0][price_data][currency]')).toBe('eur')
      expect(sent.get('mode')).toBe('payment')
      expect(sent.get('metadata[planId]')).toBe(plan.id)
    },
  )

  it.each([
    ['an unknown plan', { ...order, planId: 'nope' }],
    ['a plan that needs approval', { ...order, planId: 'private-lesson' }],
    ['a bad email', { ...order, email: 'not-an-email' }],
    ['a missing name', { ...order, name: '' }],
    ['an empty body', null],
  ])('refuses %s', async (_label, body) => {
    expect((await post(body)).status).toBe(400)
    expect(calls).toHaveLength(0)
  })

  it('refuses requests from other websites', async () => {
    expect((await post(order, PREVIEW, 'https://evil.example')).status).toBe(403)
  })

  it.each([
    ['a test key on the live site', 'sk_test_unit', LIVE],
    ['a live key on a preview', 'sk_live_unit', PREVIEW],
    ['no key', '', PREVIEW],
  ])('stays off with %s', async (_label, key, context) => {
    vi.stubEnv('STRIPE_SECRET_KEY', key)
    expect((await post(order, context)).status).toBe(503)
    expect(calls).toHaveLength(0)
  })
})

describe('stripe webhook', () => {
  interface EventOptions { type?: string; planId?: string; email?: string; paid?: boolean; livemode?: boolean; secret?: string }

  const send = async (options: EventOptions = {}, context = PREVIEW): Promise<Response> => {
    const payload = JSON.stringify({
      id: 'evt_1',
      object: 'event',
      livemode: options.livemode ?? false,
      type: options.type ?? 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_test_1',
          payment_status: options.paid === false ? 'unpaid' : 'paid',
          customer_details: { email: options.email ?? STUDENT },
          metadata: { planId: options.planId ?? 'chess-foundations', name: 'Ana Test' },
        },
      },
    })
    const signature = await Stripe.webhooks.generateTestHeaderStringAsync({ payload, secret: options.secret ?? WEBHOOK_SECRET })
    return webhook(new Request(`${SITE}/api/stripe-webhook`, { method: 'POST', headers: { 'stripe-signature': signature }, body: payload }), context)
  }

  it.each(courses)('invites a new student and unlocks $title', async (course) => {
    expect((await send({ planId: course.id })).status).toBe(200)
    expect(invites()).toHaveLength(1)
    expect(rolesOf(STUDENT)).toEqual([course.id])
  })

  it('adds a second course without a new invite or losing the first', async () => {
    users = [{ id: STUDENT_ID, email: STUDENT, app_metadata: { provider: 'email', roles: ['chess-foundations'] } }]
    await send({ planId: 'advanced-strategy', email: 'Student@Example.com' })
    expect(invites()).toHaveLength(0)
    expect(users[0].app_metadata).toEqual({ provider: 'email', roles: ['chess-foundations', 'advanced-strategy'] })
  })

  it('finds a student beyond the first page of accounts', async () => {
    users = Array.from({ length: 100 }, (_, i) => ({ id: `x${i}`, email: `x${i}@example.com`, app_metadata: {} }))
    users.push({ id: STUDENT_ID, email: STUDENT, app_metadata: {} })
    await send()
    expect(invites()).toHaveLength(0)
    expect(rolesOf(STUDENT)).toEqual(['chess-foundations'])
  })

  it('does nothing when Stripe repeats a message', async () => {
    await send()
    await send()
    expect(invites()).toHaveLength(1)
    expect(calls.filter((c) => c.method === 'PUT')).toHaveLength(1)
  })

  it('asks Stripe to retry after a failure, then finishes without a second invite', async () => {
    failRoleUpdate = true
    expect((await send()).status).toBe(500)
    failRoleUpdate = false
    expect((await send()).status).toBe(200)
    expect(invites()).toHaveLength(1)
    expect(rolesOf(STUDENT)).toEqual(['chess-foundations'])
  })

  it('waits for slow payment methods to confirm', async () => {
    await send({ paid: false })
    expect(calls).toHaveLength(0)
    await send({ type: 'checkout.session.async_payment_succeeded' })
    expect(rolesOf(STUDENT)).toEqual(['chess-foundations'])
  })

  it.each([
    ['a trial lesson', { planId: 'trial-lesson' }],
    ['another event type', { type: 'checkout.session.expired' }],
    ['a test payment from an unlisted email', { email: 'stranger@example.com' }],
  ])('unlocks nothing for %s', async (_label, options) => {
    expect((await send(options)).status).toBe(200)
    expect(calls).toHaveLength(0)
  })

  it.each([
    ['a forged signature', { secret: 'whsec_forged' }],
    ['a live event on a preview', { livemode: true }],
  ])('rejects %s', async (_label, options) => {
    expect((await send(options)).status).toBe(400)
    expect(calls).toHaveLength(0)
  })

  it('ignores test payments on the live site', async () => {
    expect((await send({}, LIVE)).status).toBe(503)
    vi.stubEnv('STRIPE_SECRET_KEY', 'sk_live_unit')
    expect((await send({}, LIVE)).status).toBe(400)
    expect(calls).toHaveLength(0)
  })
})
