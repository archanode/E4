import { Link } from 'react-router-dom'
import logo from '../../assets/brand/e4-logo.webp'
import NewsletterForm from './NewsletterForm'
import { openCookieSettings } from '../../analytics/gtag'
import { WITHDRAW_LABEL, WITHDRAW_PATH } from '../../lib/withdrawal'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, SOCIAL_LINKS } from '../../data/contact'
import { PAYMENTS_ENABLED } from '../../lib/checkout'
import { Icon, type IconName } from '../ui/Icon'

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-gold-400/25">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" aria-label="E4 Chess Academy, home" className="inline-block mb-6">
            <img src={logo} alt="E4 Chess Academy — Think · Plan · Win" width={533} height={442} className="h-28 w-auto object-contain" />
          </Link>
          <p className="text-sm text-gold-100/72 font-body leading-relaxed mb-6">
            Where mastery meets elegance. Elevating chess education through world-class coaching and structured learning.
          </p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-11 h-11 rounded-full border border-gold-400/50 flex items-center justify-center text-gold-400 hover:bg-gold-400/15 transition-colors"
              >
                <Icon name={s.label.toLowerCase() as IconName} className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Programs */}
        <div>
          <h4 className="font-serif text-gold-400 text-sm tracking-widest uppercase mb-6">Programs</h4>
          <ul className="space-y-3">
            {[
              { label: 'All Courses', to: '/courses' },
              { label: 'Private Lessons', to: '/coaching' },
              { label: 'Online / Offline Lessons', to: '/courses' },
              { label: 'Schedule', to: '/schedule' },
            ].map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-gold-100/75 hover:text-gold-400 font-body transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Academy */}
        <div>
          <h4 className="font-serif text-gold-400 text-sm tracking-widest uppercase mb-6">Academy</h4>
          <ul className="space-y-3">
            {[
              { label: 'About Us', to: '/about' },
              { label: 'Events', to: '/events' },
              { label: 'Contact', to: '/contact' },
              { label: 'Student Portal', to: '/portal' },
            ].map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-gold-100/75 hover:text-gold-400 font-body transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-gold-400 text-sm tracking-widest uppercase mb-6">Contact</h4>
          <ul className="space-y-4 text-sm font-body text-gold-100/75">
            <li className="flex gap-3">
              <Icon name="mail" className="w-5 h-5 text-gold-400 shrink-0" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold-400 transition-colors">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="w-5 h-5 text-gold-400 shrink-0" />
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="hover:text-gold-400 transition-colors">
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
          </ul>

          <div className="mt-8">
            <p className="text-xs text-gold-100/80 font-body mb-3 uppercase tracking-widest">Newsletter</p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gold-400/15 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gold-100/60 font-body">
          © {new Date().getFullYear()} E4 Chess Academy. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            { label: 'Privacy Policy', to: '/privacy' },
            { label: 'Cookie Policy', to: '/cookies' },
            ...(PAYMENTS_ENABLED
              ? [
                  { label: 'Terms of Service', to: '/terms' },
                  { label: 'Refund Policy', to: '/refunds' },
                  { label: WITHDRAW_LABEL, to: WITHDRAW_PATH },
                ]
              : []),
          ].map((l) => (
            <Link key={l.to} to={l.to} className="text-xs text-gold-100/60 hover:text-gold-400 font-body transition-colors">
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openCookieSettings}
            className="text-xs text-gold-100/60 hover:text-gold-400 font-body transition-colors"
          >
            Cookie settings
          </button>
        </div>
      </div>
    </footer>
  )
}
