import { Link } from 'react-router-dom'
import { LegalItem, LegalList, LegalPage, LegalSection } from '../components/legal/LegalPage'
import OwnerBlank from '../components/legal/OwnerBlank'
import { CONTACT_EMAIL } from '../data/contact'
import { WITHDRAW_LABEL, WITHDRAW_PATH } from '../lib/withdrawal'

// DRAFT - owner and a lawyer to review before live payments. Only routed when
// payments are on (see App.tsx).
//
// The 14-day refund has no deduction for lessons already given. EU law allows a
// deduction only if the student expressly asked, when buying, to start within
// the 14 days, and the enrolment form does not ask that.

const linkClass = 'text-gold-400 hover:underline'
const mail = <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>

export default function Refunds(): React.JSX.Element {
  return (
    <LegalPage label="Your Purchase" title="Refund Policy" updated="27 December 2026">
      <LegalSection heading="Changed your mind? You have 14 days">
        <p>
          You can cancel any course or lesson purchase within 14 days of the day you bought it, without giving a
          reason. You get a full refund, even if your lessons have started.
        </p>
      </LegalSection>

      <LegalSection heading="How to cancel">
        <LegalList>
          <LegalItem>
            Online: <Link to={WITHDRAW_PATH} className={linkClass}>{WITHDRAW_LABEL}</Link>. It takes a minute, and we
            email you a receipt with the date and time.
          </LegalItem>
          <LegalItem>
            By email: write to {mail} with your name, what you bought and that you want to cancel. You can use the
            form at the end of this page, but you don't have to.
          </LegalItem>
        </LegalList>
        <p>
          You are in time if you send it before the 14 days end. We will confirm by email that we received it.
        </p>
      </LegalSection>

      <LegalSection heading="How you get your money back">
        <p>
          We refund you within 14 days of receiving your cancellation, to the same card or payment method you used.
          There is no fee. Access to the course in the student portal ends when we refund it.
        </p>
      </LegalSection>

      <LegalSection heading="After 14 days">
        <p>You can still stop. Tell us by email, and we refund the part you have not had:</p>
        <LegalList>
          <LegalItem>
            <strong className="text-gold-100">Group courses:</strong> the lessons not yet given on the day you tell
            us. Lessons you missed are not refunded.
          </LegalItem>
          <LegalItem>
            <strong className="text-gold-100">Private lessons:</strong> the lessons you have not used, if you tell us
            within 3 months of purchase.
          </LegalItem>
          <LegalItem>
            <strong className="text-gold-100">How we work it out:</strong> the price you paid, divided by the number
            of lessons you bought, for each lesson we refund.
          </LegalItem>
          <LegalItem>
            <strong className="text-gold-100">Illness or other serious reasons:</strong> write to us and we will look
            for a fair solution.
          </LegalItem>
        </LegalList>
      </LegalSection>

      <LegalSection heading="If we cancel">
        <p>
          If we cannot give a lesson and you cannot make the new date, we refund that lesson. If we cancel a whole
          course, we refund every lesson not yet given.
        </p>
      </LegalSection>

      <LegalSection heading="Your legal rights">
        <p>
          This policy adds to your rights under consumer law and does not replace them. See also our{' '}
          <Link to="/terms" className={linkClass}>Terms of Service</Link>.
        </p>
      </LegalSection>

      <LegalSection heading="Cancellation form">
        <p>Copy this into an email if you would like to use it:</p>
        <div className="card-luxury p-6 space-y-2">
          <p>To E4 Chess Academy, <OwnerBlank>postal address</OwnerBlank>, {CONTACT_EMAIL}:</p>
          <p>I hereby give notice that I withdraw from my contract for the following service:</p>
          <p>Course or lessons bought:</p>
          <p>Date of purchase:</p>
          <p>Name:</p>
          <p>Address:</p>
          <p>Signature (only if sent on paper):</p>
          <p>Date:</p>
        </div>
      </LegalSection>
    </LegalPage>
  )
}
