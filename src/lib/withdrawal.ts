// Sends the online withdrawal form.

export const WITHDRAW_PATH = '/withdraw'
/** The wording consumer law gives as its example, so nobody can mistake the link. */
export const WITHDRAW_LABEL = 'Withdraw from contract here'

export interface WithdrawalRequest {
  name: string
  email: string
  planId: string
  /** YYYY-MM-DD, or empty. */
  purchaseDate: string
}

/** Returns the date and time the request was received, or null if it was not sent. */
export async function sendWithdrawal(request: WithdrawalRequest): Promise<string | null> {
  try {
    const response = await fetch('/api/withdraw', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    })
    if (!response.ok) return null
    const { received } = (await response.json()) as { received?: string }
    return received ?? null
  } catch {
    return null
  }
}
