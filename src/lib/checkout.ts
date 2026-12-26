// Sends a student to Stripe's payment page.

/** Set per deploy in netlify.toml, so the live site stays without payments until we switch it on. */
export const PAYMENTS_ENABLED = import.meta.env.VITE_PAYMENTS === 'on'

const STORAGE_KEY = 'e4-pending-payment'
export const PAYMENT_CANCELLED_URL = '/register?payment=cancelled'

export interface PaymentOrder {
  planId: string
  email: string
  name: string
}

/** Kept for this tab only, so a student who leaves Stripe's page can retry without refilling the form. */
export function readPendingOrder(): PaymentOrder | null {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null') as PaymentOrder | null
  } catch {
    return null
  }
}

export function clearPendingOrder(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage is blocked, so nothing was saved either.
  }
}

function saveOrder(order: PaymentOrder): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order))
  } catch {
    // Storage is blocked: payment still works, only "Try again" is lost.
  }
}

/** Leaves the site for Stripe. Returns false if the payment page could not be opened. */
export async function startPayment(order: PaymentOrder): Promise<boolean> {
  saveOrder(order)
  try {
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    })
    if (!response.ok) return false
    const { url } = (await response.json()) as { url?: string }
    if (!url) return false
    // The browser's Back button can restore this page frozen on "Opening payment…".
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) window.location.replace(PAYMENT_CANCELLED_URL)
    }, { once: true })
    window.location.assign(url)
    return true
  } catch {
    return false
  }
}
