export const SITE_NAME = 'ONSoftware'
export const SITE_TAGLINE = 'Tools. Automate. Succeed.'
export const SITE_DESCRIPTION =
  'ONSoftware builds focused digital tools that remove repetitive admin, organise real workflows and give independent businesses more control. Home of SellerHQ.'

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
  mark: '/brand/onsoftware-mark.webp',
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
