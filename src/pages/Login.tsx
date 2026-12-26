import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getUser } from '@netlify/identity'
import logo from '../assets/brand/e4-logo.webp'
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm'
import SetPasswordForm from '../components/auth/SetPasswordForm'
import SignInForm from '../components/auth/SignInForm'
import { authErrorMessage, readSetupToken, redeemAuthHash } from '../lib/auth'

type View =
  | { name: 'signIn'; error: string }
  | { name: 'forgot' }
  | { name: 'setPassword'; inviteToken?: string; setupToken?: string }

const headings: Record<View['name'], string> = {
  signIn: 'Sign In',
  forgot: 'Reset Password',
  setPassword: 'Choose Your Password',
}

export default function Login(): React.JSX.Element {
  const navigate = useNavigate()
  const [view, setView] = useState<View>({ name: 'signIn', error: '' })
  const openPortal = (): void => void navigate('/portal', { replace: true })

  // Finish a purchase, invite or reset link, or skip the form when already signed in.
  useEffect(() => {
    let active = true
    const start = async (): Promise<void> => {
      try {
        const setupToken = readSetupToken()
        if (setupToken) {
          setView({ name: 'setPassword', setupToken })
          return
        }
        const result = await redeemAuthHash()
        if (!active) return
        if (result?.type === 'invite') setView({ name: 'setPassword', inviteToken: result.token })
        else if (result?.type === 'recovery') setView({ name: 'setPassword' })
        else if ((await getUser()) && active) navigate('/portal', { replace: true })
      } catch (err) {
        if (active) setView({ name: 'signIn', error: authErrorMessage(err) })
      }
    }
    void start()
    return () => {
      active = false
    }
  }, [navigate])

  return (
    <div className="min-h-screen page-teal flex items-center justify-center px-5 sm:px-6 pt-28 pb-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/">
            <img src={logo} alt="E4 Chess Academy" className="h-24 w-auto object-contain mx-auto mb-5" />
          </Link>
          <p className="section-label">Student Portal</p>
          <h1 className="font-serif text-3xl font-bold text-gold-100 mt-2">{headings[view.name]}</h1>
          <div className="divider-gold mt-4" />
        </div>

        <div className="card-luxury p-6 sm:p-8">
          {view.name === 'signIn' && (
            // The key remounts the form so an error from a link shows up.
            <SignInForm key={view.error} initialError={view.error} onSignedIn={openPortal} onForgotPassword={() => setView({ name: 'forgot' })} />
          )}
          {view.name === 'forgot' && <ForgotPasswordForm onBack={() => setView({ name: 'signIn', error: '' })} />}
          {view.name === 'setPassword' && (
            <SetPasswordForm inviteToken={view.inviteToken} setupToken={view.setupToken} onDone={openPortal}
              onLinkExpired={(error) => setView({ name: 'signIn', error })} />
          )}
        </div>

        <p className="text-center text-sm text-gold-100/80 font-body mt-6">
          Not a member?{' '}
          <Link to="/register" className="text-gold-400 hover:text-gold-300 transition-colors">Enroll today</Link>
        </p>
      </div>
    </div>
  )
}
