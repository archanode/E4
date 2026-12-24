import { useState } from 'react'
import { requestPasswordRecovery } from '@netlify/identity'
import { authErrorMessage } from '../../lib/auth'
import FormError from './FormError'

export default function ForgotPasswordForm({ onBack }: { onBack: () => void }): React.JSX.Element {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await requestPasswordRecovery(email.trim())
      setStatus('sent')
    } catch (err) {
      // An unknown address gets the same answer, so this form does not reveal who is a student.
      const unknownEmail = err instanceof Error && /user not found/i.test(err.message)
      if (!unknownEmail) setError(authErrorMessage(err))
      setStatus(unknownEmail ? 'sent' : 'idle')
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
      {status === 'sent' ? (
        <p role="status" className="text-gold-100/80 font-body">
          If a student account exists for {email.trim()}, a link to set a new password is on its way.
        </p>
      ) : (
        <>
          <div>
            <label htmlFor="reset-email" className="field-label">Email</label>
            <input id="reset-email" type="email" required autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="input-luxury" />
          </div>
          <FormError message={error} />
          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-50">
            {status === 'sending' ? 'Sending…' : 'Send Reset Link'}
          </button>
        </>
      )}
      <button type="button" onClick={onBack} className="btn-outline w-full">Back to Sign In</button>
    </form>
  )
}
