// UK marketplace seller-fee model for the free profit calculator.
// Rates checked against each marketplace's published UK fee pages in December 2026.
// Fees change: keep FEES_CHECKED and the sources list in step when updating.

export const FEES_CHECKED = 'December 2026'

export type MarketplaceId = 'vinted' | 'ebay-private' | 'ebay-business' | 'depop' | 'etsy'

export type EbayCategory = 'clothing' | 'other'

export type FeeInputs = {
  /** Item price the buyer pays (excluding postage). */
  salePrice: number
  /** Postage the buyer pays you on top of the item price. */
  postageCharged: number
  /** What you paid for the item. */
  itemCost: number
  /** What you pay to post it (label). */
  postageCost: number
  /** Packaging and any other per-sale costs. */
  otherCosts: number
  ebayCategory: EbayCategory
  /** Depop: item sold through a Boosted Listing. */
  depopBoosted: boolean
  /** Add 20% VAT to fees that are charged plus VAT (eBay business, Etsy). */
  vatOnFees: boolean
}

export type FeeLine = { label: string; amount: number; noVat?: boolean }

export type FeeResult = {
  marketplace: MarketplaceId
  fees: FeeLine[]
  totalFees: number
  /** Money you receive from the marketplace after its fees. */
  payout: number
  profit: number
  /** Profit as a share of the item price. */
  margin: number
}

export type MarketplaceInfo = {
  id: MarketplaceId
  name: string
  short: string
  summary: string
  /** Whether this marketplace's fees are normally charged plus VAT for UK sellers. */
  feesPlusVat: boolean
}

export const MARKETPLACES: MarketplaceInfo[] = [
  {
    id: 'vinted',
    name: 'Vinted',
    short: 'Vinted',
    summary: 'No seller fee. The buyer pays Vinted’s Buyer Protection fee and usually the postage.',
    feesPlusVat: false,
  },
  {
    id: 'ebay-private',
    name: 'eBay (private seller)',
    short: 'eBay private',
    summary: 'No selling fees for UK private sellers (except vehicles). The buyer pays a Buyer Protection fee.',
    feesPlusVat: false,
  },
  {
    id: 'ebay-business',
    name: 'eBay (business seller)',
    short: 'eBay business',
    summary: 'Final value fee on the total including postage, a per-order fee and a 0.35% regulatory operating fee, all plus VAT.',
    feesPlusVat: true,
  },
  {
    id: 'depop',
    name: 'Depop',
    short: 'Depop',
    summary: 'No selling fee in the UK. Payment processing is 2.9% + 30p, and Boosted Listings add 12%.',
    feesPlusVat: false,
  },
  {
    id: 'etsy',
    name: 'Etsy',
    short: 'Etsy',
    summary: 'Listing fee ($0.20), 6.5% transaction fee, 4% + 20p payment processing and a 0.48% regulatory operating fee.',
    feesPlusVat: true,
  },
]

export const FEE_SOURCES = [
  { label: 'Vinted price list', url: 'https://www.vinted.co.uk/pricelist' },
  { label: 'eBay: free selling for UK private sellers', url: 'https://pages.ebay.co.uk/buyerprotection' },
  { label: 'eBay business seller fees', url: 'https://www.ebay.co.uk/help/selling/fees-credits-invoices/fees-business-sellers-activated-managed-payments?id=4809' },
  { label: 'Depop seller fees', url: 'https://depophelp.zendesk.com/hc/en-gb/articles/360001791127' },
  { label: 'Etsy fees and payments policy', url: 'https://www.etsy.com/legal/fees/' },
]

const EBAY_FVF: Record<EbayCategory, number> = { clothing: 0.119, other: 0.129 }
const EBAY_REGULATORY = 0.0035
const ETSY_LISTING_GBP = 0.16 // $0.20 converted; varies slightly with the exchange rate
const ETSY_TRANSACTION = 0.065
const ETSY_PROCESSING = 0.04
const ETSY_PROCESSING_FIXED = 0.2
const ETSY_REGULATORY = 0.0048
const DEPOP_PROCESSING = 0.029
const DEPOP_PROCESSING_FIXED = 0.3
const DEPOP_BOOST = 0.12
const VAT = 0.2

function pence(value: number): number {
  return Math.round(value * 100) / 100
}

function clean(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0
}

function marketplaceFees(id: MarketplaceId, input: FeeInputs): FeeLine[] {
  const item = clean(input.salePrice)
  const total = item + clean(input.postageCharged)

  switch (id) {
    case 'vinted':
    case 'ebay-private':
      return []
    case 'ebay-business':
      return [
        { label: `Final value fee (${(EBAY_FVF[input.ebayCategory] * 100).toFixed(1)}% of total)`, amount: total * EBAY_FVF[input.ebayCategory] },
        { label: 'Per-order fee', amount: total > 0 ? (total <= 10 ? 0.3 : 0.4) : 0 },
        { label: 'Regulatory operating fee (0.35%)', amount: total * EBAY_REGULATORY },
      ]
    case 'depop':
      return [
        { label: 'Payment processing (2.9% + 30p)', amount: total > 0 ? total * DEPOP_PROCESSING + DEPOP_PROCESSING_FIXED : 0 },
        ...(input.depopBoosted ? [{ label: 'Boosted listing (12% of item)', amount: item * DEPOP_BOOST }] : []),
      ]
    case 'etsy':
      return [
        { label: 'Listing fee ($0.20)', amount: ETSY_LISTING_GBP },
        { label: 'Transaction fee (6.5%)', amount: total * ETSY_TRANSACTION },
        // Payment processing is not subject to VAT.
        { label: 'Payment processing (4% + 20p)', amount: total > 0 ? total * ETSY_PROCESSING + ETSY_PROCESSING_FIXED : 0, noVat: true },
        { label: 'Regulatory operating fee (0.48%)', amount: total * ETSY_REGULATORY },
      ]
  }
}

export function calculate(id: MarketplaceId, input: FeeInputs): FeeResult {
  const info = MARKETPLACES.find((m) => m.id === id)
  let fees = marketplaceFees(id, input).map((line) => ({ ...line, amount: pence(line.amount) }))

  if (info?.feesPlusVat && input.vatOnFees && fees.length > 0) {
    const vat = fees.reduce((sum, line) => sum + (line.noVat ? 0 : line.amount), 0) * VAT
    fees = [...fees, { label: 'VAT on fees (20%)', amount: pence(vat) }]
  }

  const totalFees = pence(fees.reduce((sum, line) => sum + line.amount, 0))
  const received = clean(input.salePrice) + clean(input.postageCharged)
  const payout = pence(received - totalFees)
  const profit = pence(payout - clean(input.itemCost) - clean(input.postageCost) - clean(input.otherCosts))
  const margin = clean(input.salePrice) > 0 ? profit / clean(input.salePrice) : 0

  return { marketplace: id, fees, totalFees, payout, profit, margin }
}

/** Lowest item price (to the penny) that reaches the target profit, or null if none under £100,000. */
export function priceForProfit(id: MarketplaceId, input: FeeInputs, targetProfit: number): number | null {
  const reaches = (price: number) => calculate(id, { ...input, salePrice: price }).profit >= targetProfit
  let high = 1
  while (!reaches(high)) {
    high *= 2
    if (high > 100_000) return null
  }
  let low = 0
  while (high - low > 0.005) {
    const mid = (low + high) / 2
    if (reaches(mid)) high = mid
    else low = mid
  }
  return Math.ceil(high * 100) / 100
}
