import { Link } from 'react-router-dom'
import { useFoundingOffer } from '../lib/foundingOffer'
import { APP_URL } from '../lib/site'

/** Founding member offer with live spots left. Renders nothing once the offer is full or unavailable. */
export default function FoundingBanner({ compact = false }: { compact?: boolean }) {
  const offer = useFoundingOffer()
  if (!offer?.active || offer.remaining <= 0) return null

  const claimed = offer.total - offer.remaining
  const percent = Math.min(100, Math.round((claimed / Math.max(offer.total, 1)) * 100))

  return (
    <aside className={compact ? 'ons-founding ons-founding--compact' : 'ons-founding'} aria-label="Founding member offer">
      <div className="ons-founding__copy">
        <p className="ons-founding__eyebrow">Founding member offer</p>
        <strong className="ons-founding__title">
          {offer.percentOff}% off any monthly paid plan, for as long as you stay subscribed.
        </strong>
        <p className="ons-founding__text">
          For the first {offer.total} people to upgrade. Start free on Basic, then upgrade from Billing inside SellerHQ and the discount is applied automatically.
        </p>
      </div>
      <div className="ons-founding__meter">
        <span className="ons-founding__count">
          <strong>{offer.remaining}</strong> of {offer.total} spots left
        </span>
        <span className="ons-founding__track" aria-hidden="true">
          <span style={{ width: `${percent}%` }} />
        </span>
        <div className="ons-founding__actions">
          <a className="ons-btn ons-btn--primary ons-btn--sm" href={`${APP_URL}/register`}>Start free</a>
          {compact ? <Link className="ons-btn ons-btn--secondary ons-btn--sm" to="/products/sellerhq/pricing">See prices</Link> : null}
        </div>
      </div>
    </aside>
  )
}
