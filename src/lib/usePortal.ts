import { useCallback, useEffect, useState } from 'react'
import { refreshSession } from '@netlify/identity'
import type { PortalData } from '../data/portal'

export type PortalState =
  | { status: 'loading' }
  | { status: 'signedOut' }
  | { status: 'error' }
  | { status: 'ready'; data: PortalData }

async function loadPortal(): Promise<PortalState> {
  try {
    await refreshSession() // the access token lasts one hour; renew it if it has run out
    const response = await fetch('/api/my-courses')
    if (response.status === 401) return { status: 'signedOut' }
    if (!response.ok) return { status: 'error' }
    return { status: 'ready', data: (await response.json()) as PortalData }
  } catch {
    return { status: 'error' }
  }
}

/** Loads the signed-in student's details and courses. */
export function usePortal(): { state: PortalState; retry: () => void } {
  const [state, setState] = useState<PortalState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    void loadPortal().then((next) => {
      if (active) setState(next)
    })
    return () => {
      active = false
    }
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  return { state, retry }
}
