export type Plan = {
  id: 'basic' | 'growing' | 'pro' | 'business'
  name: string
  tagline: string
  monthlyPrice: number
  highlighted?: boolean
  available: string[]
}

// Annual billing charges 11 months for 12: one month free.
export const ANNUAL_MONTHS_CHARGED = 11
export const ANNUAL_SAVING_LABEL = '1 month free'

// Founding member offer: 20% off monthly plans for the first 25 paying members,
// applied automatically at checkout inside SellerHQ while spots remain.
export const FOUNDING_OFFER = { percentOff: 20, totalSpots: 25 } as const

/** SellerHQ launch pricing, mirrored from SellerHQ/src/lib/plans.ts. */
export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Everything you need to start reselling.',
    monthlyPrice: 0,
    available: [
      'Up to 50 products',
      '1 business',
      'Full inventory tracking & statuses',
      'Product photos, labels & QR codes',
      'Dashboard overview & key metrics',
      'Record sales & sold list',
      'Expense tracking',
      'Pricing calculator',
      'Basic UK tax estimate',
      'PWA app, mobile & dark mode',
      'CSV export (up to 100 rows)',
    ],
  },
  {
    id: 'growing',
    name: 'Growing',
    tagline: 'For sellers scaling up their stock.',
    monthlyPrice: 5.99,
    available: [
      'Everything in Basic',
      'Up to 500 products & 2 businesses',
      'Bundle sales',
      'Listings module & auto-relist',
      'Shipping status flow',
      'Sales analytics by marketplace & month',
      'Reports (P&L, inventory health)',
      'Forecasts (historical trend & predictions)',
      'Multi-currency support',
      'Mobile QR scanner',
      'Full CSV import & export',
      'Bundle templates',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Advanced insights for serious sellers.',
    monthlyPrice: 10.99,
    highlighted: true,
    available: [
      'Everything in Growing',
      'Up to 5,000 products & 5 businesses',
      'Advanced forecasts & scenario planning',
      'Full UK tax tools',
      'Advanced reports & stock ageing',
      'Low-stock & reorder alerts',
      'Cash-flow projection',
      'Custom product fields',
      'Full backup export',
      'Price ladder & profit optimisation',
      'Priority support',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'For teams and multi-channel sellers.',
    monthlyPrice: 15.99,
    available: [
      'Everything in Pro',
      'Unlimited products & businesses',
      '5 team seats',
      'Business customisation (logo & branding)',
      'Full audit log',
      'Accounting export',
      'QR relay: send phone scans to a laptop',
      'Till Mode: sessions, receipts & cash drawer',
      'White-label branding (your name, logo & colour)',
      'Priority support',
    ],
  },
]

function roundPence(value: number): number {
  return Math.round(value * 100) / 100
}

export function annualTotal(monthlyPrice: number): number {
  return roundPence(monthlyPrice * ANNUAL_MONTHS_CHARGED)
}

export function annualMonthlyEquivalent(monthlyPrice: number): number {
  return annualTotal(monthlyPrice) / 12
}

export function foundingMonthlyPrice(monthlyPrice: number): number {
  return roundPence(monthlyPrice * (1 - FOUNDING_OFFER.percentOff / 100))
}

export function formatGbp(value: number): string {
  return `£${value.toFixed(2)}`
}
