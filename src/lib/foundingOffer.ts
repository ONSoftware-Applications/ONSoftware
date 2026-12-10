import { useEffect, useState } from 'react'
import { FOUNDING_OFFER_URL } from './site'

export type FoundingOfferStatus = {
  active: boolean
  remaining: number
  total: number
  percentOff: number
}

/** Live founding-offer status (spots left). Null until loaded, or if the lookup fails. */
export function useFoundingOffer(): FoundingOfferStatus | null {
  const [status, setStatus] = useState<FoundingOfferStatus | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(FOUNDING_OFFER_URL, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: FoundingOfferStatus | null) => {
        if (data && typeof data.active === 'boolean') setStatus(data)
      })
      .catch(() => {
        // The offer is still applied at checkout; the banner is optional.
      })
    return () => controller.abort()
  }, [])

  return status
}
