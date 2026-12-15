import { useState } from 'react'
import NetlifyFormFields from '../forms/NetlifyFormFields'
import { CONTACT_EMAIL } from '../../data/contact'
import { formFields, submitNetlifyForm, type FormStatus } from '../../lib/netlifyForms'
import { Icon } from '../ui/Icon'

const FORM_NAME = 'newsletter'

/** Footer newsletter sign-up, delivered to Netlify Forms as "newsletter". */
export default function NewsletterForm(): React.JSX.Element {
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const ok = await submitNetlifyForm(FORM_NAME, formFields(e.currentTarget))
    setStatus(ok ? 'success' : 'error')
  }

  if (status === 'success') {
    return <p className="text-xs text-gold-100/78 font-body">Thank you. You are on the list.</p>
  }

  return (
    <>
      <form
        name={FORM_NAME}
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="flex gap-2"
      >
        <NetlifyFormFields formName={FORM_NAME} />
        <input
          type="email"
          name="email"
          required
          aria-label="Your email"
          placeholder="Your email"
          className="input-luxury flex-1 min-w-0 !py-2.5 !text-sm"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          aria-label="Subscribe"
          className="btn-primary !p-0 w-11 h-11 shrink-0 disabled:opacity-60"
        >
          <Icon name="arrowRight" className="w-5 h-5" />
        </button>
      </form>
      {status === 'error' && (
        <p role="alert" className="text-xs text-rose-300 font-body mt-2">
          Sorry, that did not work. Please email us at {CONTACT_EMAIL}.
        </p>
      )}
    </>
  )
}
