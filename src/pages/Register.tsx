import { useState, useSyncExternalStore } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import logo from '../assets/brand/e4-logo.webp'
import EnrolmentResult, { type EnrolmentOutcome } from '../components/enrolment/EnrolmentResult'
import PlanStep from '../components/enrolment/PlanStep'
import NetlifyFormFields from '../components/forms/NetlifyFormFields'
import { trackEvent } from '../analytics/gtag'
import { PAYMENTS_ENABLED, startPayment } from '../lib/checkout'
import { HONEYPOT_FIELD, submitNetlifyForm, type FormStatus } from '../lib/netlifyForms'
import { Icon } from '../components/ui/Icon'
import { findPlan } from '../data/plans'

const FORM_NAME = 'enrolment'
// Every field sent on the final step. Netlify only stores fields that exist in
// the prerendered HTML, so the hidden definition below lists all of them.
const ENROLMENT_FIELDS = ['firstName', 'lastName', 'email', 'phone', 'level', 'goals', 'plan', 'agreeTerms'] as const

const subscribeToNothing = (): (() => void) => () => {}

/** Stripe sends students back to /register?payment=success or ?payment=cancelled. */
function usePaymentReturn(): { outcome: EnrolmentOutcome | null; planId: string | null } {
  const [params] = useSearchParams()
  // The prerendered page has no query string, so the first render must ignore it too.
  const hydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false)
  const payment = hydrated ? params.get('payment') : null
  const outcome = payment === 'success' ? 'paid' : payment === 'cancelled' ? 'cancelled' : null
  return { outcome, planId: params.get('plan') }
}

export default function Register(): React.JSX.Element {
  const paymentReturn = usePaymentReturn()
  const [sentOutcome, setSentOutcome] = useState<EnrolmentOutcome | null>(null)
  const outcome = sentOutcome ?? paymentReturn.outcome
  const [formStep, setStep] = useState(1)
  // Step 4 is the result page: it ticks off all three circles and hides the form.
  const step = outcome ? 4 : formStep
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', dob: '',
    level: '', planId: '', goals: '', agreeTerms: false,
  })

  const [status, setStatus] = useState<FormStatus>('idle')

  const handleNext = (e: React.FormEvent): void => {
    e.preventDefault()
    setStep((s) => s + 1)
  }

  // Final step: send everything gathered across the three steps, then open the payment page.
  const handleComplete = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault()
    const plan = findPlan(form.planId)
    if (!plan) return
    setStatus('sending')
    const honeypot = new FormData(e.currentTarget).get(HONEYPOT_FIELD)
    const ok = await submitNetlifyForm(FORM_NAME, {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      level: form.level,
      goals: form.goals,
      plan: plan.name,
      agreeTerms: form.agreeTerms ? 'yes' : 'no',
      [HONEYPOT_FIELD]: typeof honeypot === 'string' ? honeypot : '',
    })
    if (!ok) {
      setStatus('error')
      return
    }
    trackEvent('sign_up', { method: 'enrolment_form' })
    if (!PAYMENTS_ENABLED || !plan.payOnline) {
      setSentOutcome('received')
      return
    }
    // On success the browser leaves for Stripe, so the button stays on "Sending…".
    const opened = await startPayment({
      planId: plan.id,
      email: form.email,
      name: `${form.firstName} ${form.lastName}`.trim(),
    })
    if (!opened) setSentOutcome('unavailable')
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
            <PlanStep
              formName={FORM_NAME}
              planId={form.planId}
              agreeTerms={form.agreeTerms}
              status={status}
              onPlanChange={(planId) => setForm({ ...form, planId })}
              onAgreeChange={(agreeTerms) => setForm({ ...form, agreeTerms })}
              onBack={() => setStep(2)}
              onSubmit={(e) => void handleComplete(e)}
            />
          )}

          {outcome && <EnrolmentResult key={outcome} outcome={outcome} planId={paymentReturn.planId} />}
        </div>

        <p className="text-center text-sm text-gold-100/80 font-body mt-6">
          Already a member?{' '}
          <Link to="/login" className="text-gold-400 hover:text-gold-300 transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
