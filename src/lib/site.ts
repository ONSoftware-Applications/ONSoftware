export const SITE_NAME = 'ONSoftware'
export const SITE_TAGLINE = 'Tools. Automate. Succeed.'
/** The brand line from the 2026 refresh. SITE_TAGLINE stays on the older logo artwork until it is replaced. */
export const BRAND_LINE = 'Built ON purpose.'
export const SITE_DESCRIPTION =
  'ONSoftware builds websites, online shops and software for small UK businesses, from Middlewich, Cheshire. Fixed-price websites from £450, and home of SellerHQ.'

export const SITE_URL = 'https://www.onsoftware.uk'
export const APP_URL = 'https://sellerhq.onsoftware.uk'
// Public, read-only founding-offer status (spots left). No user data.
export const FOUNDING_OFFER_URL = 'https://wpizdyoswiotllrsxqkt.supabase.co/functions/v1/founding-offer'

export const CONTACT_EMAILS = {
  admin: 'admin@onsoftware.uk',
  business: 'business@onsoftware.uk',
  feedback: 'feedback@onsoftware.uk',
  general: 'general@onsoftware.uk',
  legal: 'legal@onsoftware.uk',
  products: 'products@onsoftware.uk',
  support: 'products@onsoftware.uk',
} as const

export const BRAND_ASSETS = {
  logo: '/brand/onsoftware-logo.webp',
  mark: '/brand/onsoftware-mark.svg',
  icon: '/brand/onsoftware-icon.svg',
  sellerHqLogo: '/brand/sellerhq-logo.webp',
  sellerHqMark: '/brand/sellerhq-mark.webp',
  sellerHqOg: '/brand/sellerhq-og.png',
  og: '/brand/onsoftware-og.png',
} as const

export const COMPANY_YEAR = 2026

// Trading-name disclosure: ONSoftware is a business name, not a company.
// The owner's name and an address for documents must be shown wherever the
// business name is used. BUSINESS_ADDRESS is the published address for documents.
export const LEGAL_OWNER = 'Oliver Nadin'
export const TRADING_STATEMENT = `ONSoftware is a trading name of ${LEGAL_OWNER}, a sole trader.`
export const BUSINESS_ADDRESS = '78 Alexandra Road, Middlewich, Cheshire, CW10 0EQ, United Kingdom'
