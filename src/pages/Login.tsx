import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/brand/e4-logo.webp'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Auth logic here
  }

  return (
    <div className="min-h-screen page-teal flex items-center justify-center px-5 sm:px-6 pt-28 pb-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/">
            <img src={logo} alt="E4 Chess Academy" className="h-24 w-auto object-contain mx-auto mb-5" />
          </Link>
          <p className="section-label">Student Portal</p>
          <h1 className="font-serif text-3xl font-bold text-gold-100 mt-2">Sign In</h1>
          <div className="divider-gold mt-4" />
        </div>

        <div className="card-luxury p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="field-label">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="input-luxury"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="field-label !mb-0">Password</label>
                <a href="#" className="text-xs text-gold-400/60 hover:text-gold-400 font-body transition-colors">Forgot password?</a>
              </div>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="input-luxury"
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center mt-2">
              Sign In
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gold-400/10 text-center">
            <p className="text-xs text-gold-100/80 font-body mb-4">Or sign in with</p>
            <button type="button" className="btn-outline w-full">
              <span aria-hidden="true" className="font-bold text-gold-400">G</span> Continue with Google
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gold-100/80 font-body mt-6">
          Not a member?{' '}
          <Link to="/register" className="text-gold-400 hover:text-gold-300 transition-colors">Enroll today</Link>
        </p>
      </div>
    </div>
  )
}
