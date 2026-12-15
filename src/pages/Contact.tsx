import { useState } from 'react'
import NetlifyFormFields from '../components/forms/NetlifyFormFields'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '../data/contact'
import { trackEvent } from '../analytics/gtag'
import { formFields, submitNetlifyForm, type FormStatus } from '../lib/netlifyForms'
import PageHero from '../components/ui/PageHero'
import { Icon, IconBadge, type IconName } from '../components/ui/Icon'

const FORM_NAME = 'contact'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    // Thank-you state only after Netlify confirms with a 2xx response.
    const ok = await submitNetlifyForm(FORM_NAME, formFields(e.currentTarget))
    setStatus(ok ? 'success' : 'error')
    if (ok) trackEvent('book_free_lesson')
  }

  return (
    <div>
      <PageHero label="Get in Touch" title="Contact Us">
        Have a question? Ready to enroll? We'd love to hear from you.
      </PageHero>

      {/* Contact Grid */}
      <section className="py-16 sm:py-20 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <p className="section-label mb-6">Find Us</p>
              <div className="space-y-6">
                {[
                  { icon: 'phone' as IconName, label: 'Phone', value: CONTACT_PHONE_DISPLAY },
                  { icon: 'mail' as IconName, label: 'Email', value: CONTACT_EMAIL },
                  { icon: 'clock' as IconName, label: 'Office Hours', value: 'Mon–Fri: 9:00 – 18:00\nSat: 9:00 – 14:00' },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <IconBadge name={item.icon} size="sm" />
                    <div>
                      <p className="text-xs text-gold-400 uppercase tracking-widest font-body mb-1">{item.label}</p>
                      <p className="text-sm text-gold-100/80 font-body whitespace-pre-line">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-gold-400 uppercase tracking-widest font-body mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61582035812016' },
                  { label: 'Instagram', href: 'https://www.instagram.com/elenaghitza_chess/' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/elena-ghitza-483880106/' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full border border-gold-400/50 flex items-center justify-center text-gold-400 hover:bg-gold-400/15 transition-colors"
                  >
                    <Icon name={s.label.toLowerCase() as IconName} className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Form */}
          <div className="lg:col-span-2 card-luxury p-6 sm:p-10">
            {status === 'success' ? (
              <div className="text-center py-16">
                <div className="flex justify-center mb-6"><IconBadge name="check" size="lg" /></div>
                <h3 className="font-serif text-2xl font-bold text-gold-100 mb-4">Message Received</h3>
                <p className="text-gold-100/75 font-body">
                  Thank you for reaching out. A member of our team will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl font-bold text-gold-100 mb-8">Send Us a Message</h2>
                <form
                  name={FORM_NAME}
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <NetlifyFormFields formName={FORM_NAME} />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="field-label">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="input-luxury"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="field-label">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input-luxury"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="field-label">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="input-luxury"
                        placeholder="+356 xxxx xxxx"
                      />
                    </div>
                    <div>
                      <label className="field-label">Subject *</label>
                      <select
                        name="subject"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="input-luxury"
                      >
                        <option value="">Select a topic...</option>
                        <option>Course Enquiry</option>
                        <option>Private Lessons</option>
                        <option>Tournament Registration</option>
                        <option>Junior Programme</option>
                        <option>Pricing & Membership</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="field-label">Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input-luxury resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm text-rose-300 font-body">
                      Sorry, your message could not be sent. Please email us at{' '}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
