import { useState } from 'react'
import { login } from '@netlify/identity'
import { authErrorMessage, startGoogleLogin } from '../../lib/auth'
import FormError from './FormError'

interface SignInFormProps {
  initialError: string
  onSignedIn: () => void
  onForgotPassword: () => void
}

export default function SignInForm({ initialError, onSignedIn, onForgotPassword }: SignInFormProps): React.JSX.Element {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(initialError)

  const attempt = async (action: () => Promise<unknown>, onDone?: () => void): Promise<void> => {
    setBusy(true)
    setError('')
    try {
      await action()
      onDone?.()
    } catch (err) {
      setError(authErrorMessage(err))
    }
    setBusy(false)
  }

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void attempt(() => login(email.trim(), password), onSignedIn)
        }}
        className="space-y-5"
      >
        <div>
          <label htmlFor="login-email" className="field-label">Email</label>
          <input id="login-email" type="email" required autoComplete="email" value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="input-luxury" />
        </div>
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="login-password" className="field-label !mb-0">Password</label>
            <button type="button" onClick={onForgotPassword} className="text-xs text-gold-400/80 hover:text-gold-400 font-body transition-colors cursor-pointer">
              Forgot password?
            </button>
          </div>
          <input id="login-password" type="password" required autoComplete="current-password" value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-luxury" />
        </div>
        <FormError message={error} />
        <button type="submit" disabled={busy} className="btn-primary w-full mt-2 disabled:opacity-50">
          {busy ? 'Please wait…' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 pt-6 border-t border-gold-400/10 text-center">
        <p className="text-xs text-gold-100/80 font-body mb-4">Or sign in with</p>
        <button type="button" disabled={busy} onClick={() => void attempt(startGoogleLogin)} className="btn-outline w-full disabled:opacity-50">
          <span aria-hidden="true" className="font-bold text-gold-400">G</span> Continue with Google
        </button>
      </div>
    </>
  )
}
