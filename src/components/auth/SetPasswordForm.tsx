import { useState } from 'react'
import { updateUser } from '@netlify/identity'
import { authErrorMessage, completeInvite, completeSetup, isSetupExpired } from '../../lib/auth'
import FormError from './FormError'

interface SetPasswordFormProps {
  /** Present for a new student's invite. With neither token it is a password reset (already signed in by the link). */
  inviteToken?: string
  /** Present for a new student arriving from the purchase email. */
  setupToken?: string
  onDone: () => void
  /** The purchase-email link was already used or is too old. */
  onLinkExpired: (message: string) => void
}

export default function SetPasswordForm({ inviteToken, setupToken, onDone, onLinkExpired }: SetPasswordFormProps): React.JSX.Element {
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (setupToken) await completeSetup(setupToken, password)
      else if (inviteToken) await completeInvite(inviteToken, password)
      else await updateUser({ password })
      onDone()
    } catch (err) {
      if (isSetupExpired(err)) {
        onLinkExpired(authErrorMessage(err))
        return
      }
      setError(authErrorMessage(err))
      setBusy(false)
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
      <div>
        <label htmlFor="new-password" className="field-label">New password</label>
        <input id="new-password" type="password" required minLength={8} autoComplete="new-password" value={password}
          onChange={(e) => setPassword(e.target.value)} className="input-luxury" />
        <p className="mt-2 text-xs text-gold-100/70 font-body">At least 8 characters.</p>
      </div>
      <FormError message={error} />
      <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-50">
        {busy ? 'Saving…' : 'Save and Continue'}
      </button>
    </form>
  )
}
