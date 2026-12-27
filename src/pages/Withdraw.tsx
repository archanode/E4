import { useState } from 'react'
import { Link } from 'react-router-dom'
import WithdrawalForm from '../components/legal/WithdrawalForm'
import { IconBadge } from '../components/ui/Icon'
import PageHero from '../components/ui/PageHero'
import { CONTACT_EMAIL } from '../data/contact'
import { findPlan } from '../data/plans'
import { sendWithdrawal, type WithdrawalRequest } from '../lib/withdrawal'

type Step = 'form' | 'review' | 'sending' | 'failed' | 'sent'

const linkClass = 'text-gold-400 hover:underline'

function formatDate(date: string): string {
  return date
    ? new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : 'Not given'
}

/** The online withdrawal function: fill in, check and confirm, then a receipt by email. */
export default function Withdraw(): React.JSX.Element {
  const [request, setRequest] = useState<WithdrawalRequest>({ name: '', email: '', planId: '', purchaseDate: '' })
  const [step, setStep] = useState<Step>('form')
  const [received, setReceived] = useState('')

  const handleConfirm = async (): Promise<void> => {
    setStep('sending')
    const receivedAt = await sendWithdrawal(request)
    if (receivedAt) setReceived(receivedAt)
    setStep(receivedAt ? 'sent' : 'failed')
  }

  const summary: [string, string][] = [
    ['Name', request.name],
    ['Email', request.email],
    ['Purchase', findPlan(request.planId)?.name ?? ''],
    ['Date of purchase', formatDate(request.purchaseDate)],
    ...(received ? [['Received', received] as [string, string]] : []),
  ]

  return (
    <div>
      <PageHero label="Your Purchase" title="Withdraw From Your Contract">
        Changed your mind? You have 14 days from the day you bought, and you don't need to give a reason.
      </PageHero>
      <section className="py-12 sm:py-16 px-5 sm:px-6">
        <div className="card-luxury max-w-lg mx-auto p-6 sm:p-8 font-body text-gold-100/80" aria-live="polite">
          {step === 'form' ? (
            <WithdrawalForm value={request} onChange={setRequest} onContinue={() => setStep('review')} />
          ) : (
            <div className="space-y-6">
              {step === 'sent' && <div className="flex justify-center"><IconBadge name="check" size="lg" /></div>}
              <h2 className={`font-serif text-2xl font-bold text-gold-100 ${step === 'sent' ? 'text-center' : ''}`}>
                {step === 'sent' ? 'Request Received' : 'Check and Confirm'}
              </h2>
              <p>
                {step === 'sent'
                  ? "We've emailed you a receipt. If you don't see it, check your spam folder. We'll write to you about your refund."
                  : 'I withdraw from my contract with E4 Chess Academy for this purchase:'}
              </p>
              <dl className="divide-y divide-gold-400/15">
                {summary.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 py-3">
                    <dt className="text-gold-100/72">{label}</dt>
                    <dd className="min-w-0 break-words text-right font-bold text-gold-100">{value}</dd>
                  </div>
                ))}
              </dl>
              {step === 'failed' && (
                <p role="alert" className="text-sm text-rose-300">
                  Sorry, your request could not be sent. Please try again, or email it to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
                </p>
              )}
              {step !== 'sent' && (
                <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
                  <button type="button" onClick={() => setStep('form')} disabled={step === 'sending'} className="btn-outline flex-1 justify-center">Back</button>
                  <button type="button" onClick={() => void handleConfirm()} disabled={step === 'sending'} className="btn-primary flex-1 justify-center disabled:opacity-40">
                    {step === 'sending' ? 'Sending…' : 'Confirm withdrawal'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        <p className="max-w-lg mx-auto mt-6 text-center text-sm text-gold-100/72 font-body">
          More than 14 days since you bought? See our <Link to="/refunds" className={linkClass}>Refund Policy</Link>.
        </p>
      </section>
    </div>
  )
}
