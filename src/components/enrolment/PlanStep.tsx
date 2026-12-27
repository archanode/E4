import { Link } from 'react-router-dom'
import NetlifyFormFields from '../forms/NetlifyFormFields'
import { Icon } from '../ui/Icon'
import PriceTag from '../ui/PriceTag'
import { CONTACT_EMAIL } from '../../data/contact'
import { findPlan, PLAN_CATEGORIES } from '../../data/plans'
import { PAYMENTS_ENABLED } from '../../lib/checkout'
import type { FormStatus } from '../../lib/netlifyForms'

interface PlanStepProps {
  formName: string
  planId: string
  agreeTerms: boolean
  status: FormStatus
  onPlanChange: (planId: string) => void
  onAgreeChange: (agreed: boolean) => void
  onBack: () => void
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
}

/** Opens in a new tab, so the student does not lose the filled form. */
function PolicyLink({ to, children }: { to: string; children: string }): React.JSX.Element {
  return <Link to={to} target="_blank" className="text-gold-400 hover:underline">{children}</Link>
}

/** Last step of the enrolment form: pick a plan, then send or pay. */
export default function PlanStep(props: PlanStepProps): React.JSX.Element {
  const { formName, planId, agreeTerms, status, onPlanChange, onAgreeChange, onBack, onSubmit } = props
  const willPay = PAYMENTS_ENABLED && findPlan(planId)?.payOnline
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <NetlifyFormFields formName={formName} />
      <h2 className="font-serif text-xl font-bold text-gold-100 mb-6">Choose Your Plan</h2>
      {PLAN_CATEGORIES.map((cat) => (
        <fieldset key={cat.label} className="space-y-3">
          <legend className="field-label mb-3">{cat.label}</legend>
          {cat.plans.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onPlanChange(p.id)}
              aria-pressed={planId === p.id}
              className={`choice w-full flex flex-wrap justify-between items-center gap-x-4 gap-y-2 py-4 px-5 font-body text-left ${planId === p.id ? 'choice-active' : ''}`}
            >
              <span>
                <span className={`block font-serif text-lg font-bold ${planId === p.id ? 'text-gold-400' : 'text-gold-100'}`}>{p.name}</span>
                <span className="block text-xs text-gold-100/72">{p.detail}</span>
              </span>
              <PriceTag price={p.price} fullPrice={p.fullPrice} size="sm" />
            </button>
          ))}
        </fieldset>
      ))}
      <label className="flex items-start gap-3 cursor-pointer mt-4">
        <input type="checkbox" checked={agreeTerms} onChange={(e) => onAgreeChange(e.target.checked)}
          className="mt-1 w-4 h-4 accent-[#dfc080]" />
        <span className="text-xs text-gold-100/72 font-body">
          {PAYMENTS_ENABLED && (
            <>I agree to the <PolicyLink to="/terms">Terms of Service</PolicyLink> and <PolicyLink to="/refunds">Refund Policy</PolicyLink>. </>
          )}
          I have read the <PolicyLink to="/privacy">Privacy Policy</PolicyLink>
        </span>
      </label>
      {/* Stacked on phones: the submit label is too wide to sit beside "Back" at 360px. */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 mt-4">
        <button type="button" onClick={onBack} className="btn-outline flex-1 justify-center"><Icon name="arrowLeft" className="w-5 h-5" /> Back</button>
        <button type="submit" disabled={!planId || !agreeTerms || status === 'sending'} className="btn-primary flex-1 justify-center disabled:opacity-40">
          {status === 'sending' ? 'Sending…' : willPay ? 'Continue to Payment' : 'Complete Enrollment'}
        </button>
      </div>
      {willPay && (
        <p className="text-xs text-gold-100/72 font-body text-center">You'll pay securely on Stripe's payment page.</p>
      )}
      {status === 'error' && (
        <p role="alert" className="text-sm text-rose-300 font-body">
          Sorry, your enrolment could not be sent. Please email us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
        </p>
      )}
    </form>
  )
}
