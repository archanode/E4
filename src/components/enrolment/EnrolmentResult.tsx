import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon, IconBadge } from '../ui/Icon'
import { CONTACT_EMAIL } from '../../data/contact'
import { findPlan } from '../../data/plans'
import { clearPendingOrder, readPendingOrder, startPayment } from '../../lib/checkout'

export type EnrolmentOutcome = 'received' | 'paid' | 'cancelled' | 'unavailable'

interface EnrolmentResultProps {
  outcome: EnrolmentOutcome
  /** The plan that was paid for. */
  planId?: string | null
}

const headings: Record<EnrolmentOutcome, string> = {
  received: 'Thank You!',
  paid: 'Thank You!',
  cancelled: 'Payment Not Completed',
  unavailable: "We Couldn't Open the Payment Page",
}

function message(outcome: EnrolmentOutcome, planId: string | null | undefined): string {
  if (outcome === 'cancelled') return "We've received your enrolment, but the payment wasn't completed."
  if (outcome === 'unavailable') return "We've received your enrolment and you haven't been charged. Please try the payment again."
  if (outcome === 'received') {
    return "We've received your enrolment. We'll email you a link to set your password once it's confirmed."
  }
  return findPlan(planId)?.courseId
    ? "Once your payment is confirmed, your course opens in the student portal. We'll email you a purchase confirmation; if you're new, it includes a link to set your password."
    : "Once your payment is confirmed, we'll email you a purchase confirmation and arrange your lesson time."
}

/** Shown after the form is sent, and when the student comes back from Stripe. */
export default function EnrolmentResult({ outcome, planId }: EnrolmentResultProps): React.JSX.Element {
  const [order] = useState(() => (outcome === 'cancelled' || outcome === 'unavailable' ? readPendingOrder() : null))
  const [retry, setRetry] = useState<'idle' | 'opening' | 'failed'>('idle')
  const succeeded = outcome === 'received' || outcome === 'paid'

  useEffect(() => {
    if (outcome === 'paid') clearPendingOrder()
  }, [outcome])

  const handleRetry = async (): Promise<void> => {
    if (!order) return
    setRetry('opening')
    if (!(await startPayment(order))) setRetry('failed')
  }

  return (
    <div className="text-center py-8">
      {succeeded && <div className="flex justify-center mb-6"><IconBadge name="check" size="lg" /></div>}
      <h2 className="font-serif text-2xl font-bold text-gold-100 mb-4">{headings[outcome]}</h2>
      <p className="text-gold-100/75 font-body">{message(outcome, planId)}</p>
      {!succeeded && (
        <div className="mt-8 space-y-5">
          {order ? (
            <button type="button" onClick={() => void handleRetry()} disabled={retry === 'opening'} className="btn-primary justify-center disabled:opacity-40">
              {retry === 'opening' ? 'Opening payment…' : 'Try Payment Again'} <Icon name="arrowRight" className="w-5 h-5" />
            </button>
          ) : (
            // A full page load, so the form starts from the first step.
            <a href="/register" className="btn-primary justify-center">Back to Enrolment</a>
          )}
          <p role={retry === 'failed' ? 'alert' : undefined} className="text-sm text-gold-100/75 font-body">
            {retry === 'failed' ? 'The payment page is still unavailable. Please email ' : 'Need help? Email '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold-400 hover:underline">{CONTACT_EMAIL}</a>.
          </p>
        </div>
      )}
      {outcome === 'paid' && findPlan(planId)?.courseId && (
        <Link to="/login" className="btn-outline justify-center mt-8">Student Sign In</Link>
      )}
    </div>
  )
}
