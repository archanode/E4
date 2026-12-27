import { PLAN_CATEGORIES } from '../../data/plans'
import type { WithdrawalRequest } from '../../lib/withdrawal'

interface WithdrawalFormProps {
  value: WithdrawalRequest
  onChange: (value: WithdrawalRequest) => void
  onContinue: () => void
}

/** First step: who is withdrawing, and from which purchase. */
export default function WithdrawalForm({ value, onChange, onContinue }: WithdrawalFormProps): React.JSX.Element {
  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    onContinue()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="withdraw-name" className="field-label">Full name *</label>
        <input id="withdraw-name" type="text" required maxLength={100} autoComplete="name" value={value.name}
          onChange={(e) => onChange({ ...value, name: e.target.value })} className="input-luxury" />
      </div>
      <div>
        <label htmlFor="withdraw-email" className="field-label">Email *</label>
        <input id="withdraw-email" type="email" required maxLength={254} autoComplete="email" value={value.email}
          onChange={(e) => onChange({ ...value, email: e.target.value })} className="input-luxury" />
        <p className="mt-2 text-xs text-gold-100/72">Use the email you bought with. We'll send your receipt there.</p>
      </div>
      <div>
        <label htmlFor="withdraw-plan" className="field-label">What you bought *</label>
        <select id="withdraw-plan" required value={value.planId}
          onChange={(e) => onChange({ ...value, planId: e.target.value })} className="input-luxury">
          <option value="">Choose…</option>
          {PLAN_CATEGORIES.map((category) => (
            <optgroup key={category.label} label={category.label}>
              {category.plans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="withdraw-date" className="field-label">Date of purchase</label>
        <input id="withdraw-date" type="date" value={value.purchaseDate}
          onChange={(e) => onChange({ ...value, purchaseDate: e.target.value })} className="input-luxury [color-scheme:dark]" />
        <p className="mt-2 text-xs text-gold-100/72">Optional. It is in your purchase email.</p>
      </div>
      <button type="submit" className="btn-primary w-full justify-center">Continue</button>
    </form>
  )
}
