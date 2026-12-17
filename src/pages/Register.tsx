import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/brand/e4-logo.webp'
import NetlifyFormFields from '../components/forms/NetlifyFormFields'
import { CONTACT_EMAIL } from '../data/contact'
import { trackEvent } from '../analytics/gtag'
import { HONEYPOT_FIELD, submitNetlifyForm, type FormStatus } from '../lib/netlifyForms'
import { Icon, IconBadge } from '../components/ui/Icon'
import PriceTag from '../components/ui/PriceTag'
import { courses } from '../data/courses'
import { PRIVATE_LESSON_PRICE, PRIVATE_PACKAGE, TRIAL_LESSON } from '../data/pricing'

interface EnrolmentPlan {
  /** Sent to Netlify as the "plan" field, so it must be unique. */
  name: string
  detail: string
  price: number
  fullPrice?: number
}

// What a student can sign up for, grouped by category. Private lessons match the
// cards on /coaching.
const ENROLMENT_CATEGORIES: { label: string; plans: EnrolmentPlan[] }[] = [
  {
    label: 'Group Courses',
    plans: courses.map((c) => ({ name: c.title, detail: `${c.lessons} · ${c.duration}`, price: c.price, fullPrice: c.fullPrice })),
  },
  {
    label: 'Private Lessons',
    plans: [
      { name: TRIAL_LESSON.name, detail: `${TRIAL_LESSON.minutes}-minute first lesson`, price: TRIAL_LESSON.price },
      { name: 'Single Private Lesson', detail: '60 minutes · for enrolled students', price: PRIVATE_LESSON_PRICE },
      {
        name: PRIVATE_PACKAGE.name,
        detail: `${PRIVATE_PACKAGE.lessons} × 60-minute private lessons`,
        price: PRIVATE_PACKAGE.price,
        fullPrice: PRIVATE_PACKAGE.fullPrice,
      },
    ],
  },
]

const FORM_NAME = 'enrolment'
// Every field sent on the final step. Netlify only stores fields that exist in
// the prerendered HTML, so the hidden definition below lists all of them.
const ENROLMENT_FIELDS = ['firstName', 'lastName', 'email', 'phone', 'level', 'goals', 'plan', 'agreeTerms'] as const

export default function Register() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', dob: '',
    level: '', plan: '', goals: '', agreeTerms: false,
  })

  const [status, setStatus] = useState<FormStatus>('idle')

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    setStep((s) => s + 1)
  }

  // Final step: send everything gathered across the three steps.
  const handleComplete = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const honeypot = new FormData(e.currentTarget).get(HONEYPOT_FIELD)
    const ok = await submitNetlifyForm(FORM_NAME, {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      level: form.level,
      goals: form.goals,
      plan: form.plan,
      agreeTerms: form.agreeTerms ? 'yes' : 'no',
      [HONEYPOT_FIELD]: typeof honeypot === 'string' ? honeypot : '',
    })
    setStatus(ok ? 'success' : 'error')
    if (ok) {
      trackEvent('sign_up', { method: 'enrolment_form' })
      setStep(4)
    }
  }

  return (
    <div className="min-h-screen page-teal flex items-center justify-center px-5 sm:px-6 pt-28 pb-16">
      {/* Static definition for Netlify's deploy-time form detection; never shown. */}
      <form name={FORM_NAME} data-netlify="true" netlify-honeypot="bot-field" hidden>
        <NetlifyFormFields formName={FORM_NAME} />
        {ENROLMENT_FIELDS.map((field) => (
          <input key={field} type="hidden" name={field} />
        ))}
      </form>
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/">
            <img src={logo} alt="E4 Chess Academy" className="h-24 w-auto object-contain mx-auto mb-5" />
          </Link>
          <p className="section-label">Join the Academy</p>
          <h1 className="font-serif text-3xl font-bold text-gold-100 mt-2">Create Your Account</h1>
          <div className="divider-gold mt-4" />
        </div>

        {/* Progress */}
        <div className="flex justify-between mb-10 relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gold-400/15 -translate-y-1/2" />
          {[1, 2, 3].map((s) => (
            <div key={s} className="relative z-10 flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-body border transition-all ${
                step >= s ? 'bg-gold-400 text-e4-ocean border-gold-400' : 'bg-e4-ocean border-gold-400/40 text-gold-100/78'
              }`}>
                {step > s ? <Icon name="check" className="w-5 h-5" strokeWidth={2.2} /> : s}
              </div>
              <span className="text-xs text-gold-100/80 font-body hidden sm:block">
                {s === 1 ? 'Personal Info' : s === 2 ? 'Your Level' : 'Choose Plan'}
              </span>
            </div>
          ))}
        </div>

        <div className="card-luxury p-6 sm:p-8">
          {step === 1 && (
            <form onSubmit={handleNext} className="space-y-5">
              <h2 className="font-serif text-xl font-bold text-gold-100 mb-6">Personal Information</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label">First Name *</label>
                  <input type="text" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="input-luxury" />
                </div>
                <div>
                  <label className="field-label">Last Name *</label>
                  <input type="text" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="input-luxury" />
                </div>
              </div>
              <div>
                <label className="field-label">Email *</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-luxury" />
              </div>
              <div>
                <label className="field-label">Phone</label>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-luxury" />
              </div>
              <button type="submit" className="btn-primary w-full justify-center mt-4">Continue <Icon name="arrowRight" className="w-5 h-5" /></button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext} className="space-y-5">
              <h2 className="font-serif text-xl font-bold text-gold-100 mb-6">Your Chess Level</h2>
              <div>
                <label className="field-label">Current Level *</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Complete Beginner', 'Beginner', 'Intermediate', 'Advanced', 'Tournament Player'].map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setForm({ ...form, level: l })}
                      aria-pressed={form.level === l}
                      className={`choice py-3 px-4 text-sm font-body text-left ${form.level === l ? 'choice-active' : ''}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="field-label">Your Goals</label>
                <textarea rows={3} value={form.goals} onChange={(e) => setForm({ ...form, goals: e.target.value })}
                  placeholder="What do you hope to achieve at E4 Chess Academy?"
                  className="input-luxury resize-none" />
              </div>
              <div className="flex gap-4 mt-4">
                <button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 justify-center"><Icon name="arrowLeft" className="w-5 h-5" /> Back</button>
                <button type="submit" disabled={!form.level} className="btn-primary flex-1 justify-center disabled:opacity-40">Continue <Icon name="arrowRight" className="w-5 h-5" /></button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleComplete} className="space-y-5">
              <NetlifyFormFields formName={FORM_NAME} />
              <h2 className="font-serif text-xl font-bold text-gold-100 mb-6">Choose Your Plan</h2>
              {ENROLMENT_CATEGORIES.map((cat) => (
              <fieldset key={cat.label} className="space-y-3">
                <legend className="field-label mb-3">{cat.label}</legend>
                {cat.plans.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setForm({ ...form, plan: p.name })}
                    aria-pressed={form.plan === p.name}
                    className={`choice w-full flex flex-wrap justify-between items-center gap-x-4 gap-y-2 py-4 px-5 font-body text-left ${form.plan === p.name ? 'choice-active' : ''}`}
                  >
                    <span>
                      <span className={`block font-serif text-lg font-bold ${form.plan === p.name ? 'text-gold-400' : 'text-gold-100'}`}>{p.name}</span>
                      <span className="block text-xs text-gold-100/72">{p.detail}</span>
                    </span>
                    <PriceTag price={p.price} fullPrice={p.fullPrice} size="sm" />
                  </button>
                ))}
              </fieldset>
              ))}
              <label className="flex items-start gap-3 cursor-pointer mt-4">
                <input type="checkbox" checked={form.agreeTerms} onChange={(e) => setForm({ ...form, agreeTerms: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-[#dfc080]" />
                <span className="text-xs text-gold-100/72 font-body">
                  {/* TODO(owner): restore "Terms of Service" here once terms exist. */}
                  I have read the <Link to="/privacy" className="text-gold-400 hover:underline">Privacy Policy</Link>
                </span>
              </label>
              {/* Stacked on phones: "Complete Enrollment" is too wide to sit beside "Back" at 360px. */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 mt-4">
                <button type="button" onClick={() => setStep(2)} className="btn-outline flex-1 justify-center"><Icon name="arrowLeft" className="w-5 h-5" /> Back</button>
                <button type="submit" disabled={!form.plan || !form.agreeTerms || status === 'sending'} className="btn-primary flex-1 justify-center disabled:opacity-40">
                  {status === 'sending' ? 'Sending…' : 'Complete Enrollment'}
                </button>
              </div>
              {status === 'error' && (
                <p role="alert" className="text-sm text-rose-300 font-body">
                  Sorry, your enrolment could not be sent. Please email us at{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
                </p>
              )}
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-8">
              <div className="flex justify-center mb-6"><IconBadge name="check" size="lg" /></div>
              <h2 className="font-serif text-2xl font-bold text-gold-100 mb-4">Welcome to E4!</h2>
              <p className="text-gold-100/75 font-body mb-8">
                Your enrollment is confirmed. Check your email for next steps and your student portal login details.
              </p>
              <Link to="/portal" className="btn-primary">Go to Student Portal</Link>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-gold-100/80 font-body mt-6">
          Already a member?{' '}
          <Link to="/login" className="text-gold-400 hover:text-gold-300 transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
