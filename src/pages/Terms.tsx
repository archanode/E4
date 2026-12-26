import { Link } from 'react-router-dom'
import { LegalItem, LegalList, LegalPage, LegalSection } from '../components/legal/LegalPage'
import OwnerBlank from '../components/legal/OwnerBlank'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from '../data/contact'
import { PRIVATE_PACKAGE, TRIAL_LESSON } from '../data/pricing'

// DRAFT - owner and a lawyer to review before live payments. Only routed when
// payments are on (see App.tsx).

const linkClass = 'text-gold-400 hover:underline'
const mail = <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>

export default function Terms(): React.JSX.Element {
  return (
    <LegalPage label="Our Agreement" title="Terms of Service" updated="26 December 2026">
      <LegalSection heading="Who we are">
        <p>
          E4 Chess Academy is run by <OwnerBlank>legal name of the business or person</OwnerBlank>,{' '}
          <OwnerBlank>postal address in Malta</OwnerBlank>,{' '}
          <OwnerBlank>registration and VAT numbers, if any</OwnerBlank>. You can reach us at {mail} or{' '}
          {CONTACT_PHONE_DISPLAY}.
        </p>
        <p>These terms apply when you buy a course or private lessons from us on this website.</p>
      </LegalSection>

      <LegalSection heading="Who can enrol">
        <p>
          You must be 18 or over to buy. If the student is under 18, a parent or guardian must enrol, pay and
          accept these terms for them.
        </p>
      </LegalSection>

      <LegalSection heading="What you are buying">
        <LegalList>
          <LegalItem>
            <strong className="text-gold-100">Group courses:</strong> the number of lessons, their length and the
            course duration are shown on each <Link to="/courses" className={linkClass}>course page</Link>. A course
            includes access to its pages in the student portal.
          </LegalItem>
          <LegalItem>
            <strong className="text-gold-100">{PRIVATE_PACKAGE.name}:</strong> {PRIVATE_PACKAGE.lessons} private
            lessons of 60 minutes each, at times we agree with you.
          </LegalItem>
          <LegalItem>
            <strong className="text-gold-100">{TRIAL_LESSON.name}:</strong> one {TRIAL_LESSON.minutes}-minute
            private lesson.
          </LegalItem>
        </LegalList>
        <p>
          Lessons are held online or in person. Portal access lasts{' '}
          <OwnerBlank>for example, until 3 months after the last lesson</OwnerBlank>. Private lessons must be used
          within <OwnerBlank>for example, 3 months of purchase</OwnerBlank>.
        </p>
      </LegalSection>

      <LegalSection heading="Prices and payment">
        <p>
          Prices are in euros and are one-time payments, not subscriptions.{' '}
          <OwnerBlank>whether prices include VAT, or no VAT is charged</OwnerBlank>. You pay the full price when you
          enrol, on a secure page run by Stripe. Our contract with you starts when your payment is confirmed. We
          then email you a purchase confirmation.
        </p>
      </LegalSection>

      <LegalSection heading="Lesson times, missed lessons and changes">
        <LegalList>
          <LegalItem>We will tell you the date, time and place of your lessons before they start.</LegalItem>
          <LegalItem>
            To move a private lesson, tell us at least{' '}
            <OwnerBlank>for example, 24 hours</OwnerBlank> before it starts. With less notice, the lesson may count
            as used.
          </LegalItem>
          <LegalItem>
            If you miss a group lesson: <OwnerBlank>for example, no refund, but the material is in the portal</OwnerBlank>.
          </LegalItem>
          <LegalItem>
            If we have to cancel a lesson, we will offer you a new date. If you cannot make it, we will refund that
            lesson.
          </LegalItem>
        </LegalList>
      </LegalSection>

      <LegalSection heading="Cancelling and refunds">
        <p>
          You have 14 days to change your mind after you buy. Our{' '}
          <Link to="/refunds" className={linkClass}>Refund Policy</Link> explains how, and what happens after that.
          It is part of these terms.
        </p>
      </LegalSection>

      <LegalSection heading="Your account and our lesson material">
        <LegalList>
          <LegalItem>Your portal account is for the enrolled student only. Please keep your password private.</LegalItem>
          <LegalItem>
            Lesson texts, exercises and recordings are for the student's own learning. Please do not copy, share or
            sell them.
          </LegalItem>
          <LegalItem>
            We expect everyone in a lesson to be respectful. If someone seriously or repeatedly disrupts lessons, we
            may stop their lessons and refund the ones not yet given.
          </LegalItem>
        </LegalList>
      </LegalSection>

      <LegalSection heading="Our responsibility">
        <p>
          We will provide your lessons with reasonable care and skill. Progress depends on practice, so we cannot
          promise a particular rating or tournament result. Nothing in these terms limits our responsibility where
          the law does not allow it, or takes away your rights as a consumer.
        </p>
      </LegalSection>

      <LegalSection heading="Complaints and law">
        <p>
          If something is wrong, email {mail} and we will try to put it right. If we cannot agree, you can contact
          the Office for Consumer Affairs at the Malta Competition and Consumer Affairs Authority (MCCAA). If you
          live in another EU country, the European Consumer Centre there can help you.
        </p>
        <p>
          Maltese law applies to these terms. If you live in another EU country, you keep the protection of that
          country's consumer laws and can bring a claim in its courts.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>If we change these terms, the version you accepted when you bought still applies to that purchase.</p>
      </LegalSection>
    </LegalPage>
  )
}
