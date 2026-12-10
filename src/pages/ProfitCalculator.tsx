import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageMeta, { pageTitle } from '../components/PageMeta'
import Cta from '../components/Cta'
import Faq from '../components/Faq'
import FoundingBanner from '../components/FoundingBanner'
import { APP_URL, BRAND_ASSETS } from '../lib/site'
import {
  FEES_CHECKED,
  FEE_SOURCES,
  MARKETPLACES,
  calculate,
  priceForProfit,
  type EbayCategory,
  type FeeInputs,
  type MarketplaceId,
} from '../lib/fees'

const DESCRIPTION =
  'Free UK reseller profit calculator. See what you keep on Vinted, eBay, Depop and Etsy after marketplace fees, postage and what you paid, and the price you need for your target profit.'

const FAQS = [
  {
    question: 'Are these fees up to date?',
    answer: `They were checked against each marketplace’s published UK fee pages in ${FEES_CHECKED}. Marketplaces change fees from time to time, so check the sources below before relying on an exact figure. Promotions, international sales, category exceptions and optional extras such as promoted listings or bumps are not included unless shown.`,
  },
  {
    question: 'Why is Vinted or eBay showing no fees?',
    answer: 'Vinted charges buyers rather than sellers, and eBay no longer charges UK private sellers selling fees (except for vehicles). Buyers pay a Buyer Protection fee on top, which does not come out of your payout. Your profit is still reduced by what you paid for the item, postage and packaging.',
  },
  {
    question: 'Should I tick “VAT on fees”?',
    answer: 'eBay business seller fees and most Etsy fees are charged plus VAT. If you are not VAT-registered you pay that VAT and cannot reclaim it, so leave it ticked. If you are VAT-registered and reclaim VAT, untick it.',
  },
  {
    question: 'Do I need to pay tax on my sales?',
    answer: 'It depends on whether you are trading. Selling your own unwanted belongings is usually not trading. Buying items to resell for profit usually is, and trading income above the £1,000 trading allowance in a tax year normally needs to be declared to HMRC. This calculator is not tax advice; GOV.UK has guidance, and an accountant can advise on your situation.',
  },
]

type Field = 'salePrice' | 'postageCharged' | 'itemCost' | 'postageCost' | 'otherCosts' | 'targetProfit'

const FIELDS: { id: Field; label: string; hint: string }[] = [
  { id: 'salePrice', label: 'Item price', hint: 'What the buyer pays for the item' },
  { id: 'postageCharged', label: 'Postage the buyer pays you', hint: 'Leave at 0 if the buyer pays the marketplace directly (usual on Vinted)' },
  { id: 'itemCost', label: 'What you paid for it', hint: 'Purchase price of the item' },
  { id: 'postageCost', label: 'Your postage cost', hint: 'What you pay for the label' },
  { id: 'otherCosts', label: 'Packaging and other costs', hint: 'Mailers, tape, cleaning, etc.' },
  { id: 'targetProfit', label: 'Profit you want to make', hint: 'Used to work out the price you need' },
]

const DEFAULTS: Record<Field, string> = {
  salePrice: '25',
  postageCharged: '0',
  itemCost: '6',
  postageCost: '0',
  otherCosts: '0.30',
  targetProfit: '15',
}

function gbp(value: number): string {
  const sign = value < 0 ? '−' : ''
  return `${sign}£${Math.abs(value).toFixed(2)}`
}

function toNumber(value: string): number {
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
}

export default function ProfitCalculator() {
  const [values, setValues] = useState<Record<Field, string>>(DEFAULTS)
  const [selected, setSelected] = useState<MarketplaceId>('vinted')
  const [ebayCategory, setEbayCategory] = useState<EbayCategory>('clothing')
  const [depopBoosted, setDepopBoosted] = useState(false)
  const [vatOnFees, setVatOnFees] = useState(true)

  const inputs: FeeInputs = useMemo(
    () => ({
      salePrice: toNumber(values.salePrice),
      postageCharged: toNumber(values.postageCharged),
      itemCost: toNumber(values.itemCost),
      postageCost: toNumber(values.postageCost),
      otherCosts: toNumber(values.otherCosts),
      ebayCategory,
      depopBoosted,
      vatOnFees,
    }),
    [values, ebayCategory, depopBoosted, vatOnFees],
  )

  const target = toNumber(values.targetProfit)
  const results = useMemo(() => MARKETPLACES.map((m) => ({ info: m, result: calculate(m.id, inputs) })), [inputs])
  const current = results.find((r) => r.info.id === selected) ?? results[0]
  const neededPrice = useMemo(() => (target > 0 ? priceForProfit(selected, inputs, target) : null), [selected, inputs, target])
  const best = Math.max(...results.map((r) => r.result.profit))

  return (
    <>
      <PageMeta title={pageTitle('Reseller profit calculator')} description={DESCRIPTION} image={BRAND_ASSETS.sellerHqOg} />

      <section className="ons-page-hero">
        <div className="ons-container">
          <p className="ons-eyebrow">Free tool · UK sellers</p>
          <h1 className="ons-h1">Reseller profit calculator</h1>
          <p className="ons-lead">
            See what you actually keep on Vinted, eBay, Depop and Etsy after marketplace fees, postage and what you paid. Fees checked {FEES_CHECKED}.
          </p>
        </div>
      </section>

      <section className="ons-section ons-section--soft">
        <div className="ons-container ons-calc">
          <form className="ons-calc__form" onSubmit={(event) => event.preventDefault()} aria-label="Sale details">
            <fieldset className="ons-calc__marketplaces">
              <legend>Where are you selling?</legend>
              <div className="ons-calc__chips">
                {MARKETPLACES.map((m) => (
                  <label key={m.id} className={selected === m.id ? 'ons-calc__chip is-active' : 'ons-calc__chip'}>
                    <input type="radio" name="marketplace" value={m.id} checked={selected === m.id} onChange={() => setSelected(m.id)} />
                    {m.short}
                  </label>
                ))}
              </div>
              <p className="ons-calc__note">{current.info.summary}</p>
            </fieldset>

            <div className="ons-calc__fields">
              {FIELDS.map((field) => (
                <label className="ons-calc__field" key={field.id}>
                  <span className="ons-calc__label">{field.label}</span>
                  <span className="ons-calc__money">
                    <span aria-hidden="true">£</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.01"
                      value={values[field.id]}
                      onChange={(event) => setValues((prev) => ({ ...prev, [field.id]: event.target.value }))}
                      aria-describedby={`${field.id}-hint`}
                    />
                  </span>
                  <span className="ons-calc__hint" id={`${field.id}-hint`}>{field.hint}</span>
                </label>
              ))}
            </div>

            <div className="ons-calc__options">
              {selected === 'ebay-business' ? (
                <label className="ons-calc__field">
                  <span className="ons-calc__label">eBay category</span>
                  <select value={ebayCategory} onChange={(event) => setEbayCategory(event.target.value as EbayCategory)}>
                    <option value="clothing">Clothes, shoes &amp; accessories (11.9%)</option>
                    <option value="other">Most other categories (12.9%)</option>
                  </select>
                </label>
              ) : null}
              {selected === 'depop' ? (
                <label className="ons-calc__check">
                  <input type="checkbox" checked={depopBoosted} onChange={(event) => setDepopBoosted(event.target.checked)} />
                  Sold through a Boosted Listing (12%)
                </label>
              ) : null}
              {current.info.feesPlusVat ? (
                <label className="ons-calc__check">
                  <input type="checkbox" checked={vatOnFees} onChange={(event) => setVatOnFees(event.target.checked)} />
                  Add 20% VAT on fees (leave ticked if you are not VAT-registered)
                </label>
              ) : null}
            </div>
          </form>

          <div className="ons-calc__results" aria-live="polite">
            <div className="ons-calc__headline">
              <span>Your profit on {current.info.name}</span>
              <strong className={current.result.profit < 0 ? 'is-loss' : ''}>{gbp(current.result.profit)}</strong>
              <span>{(current.result.margin * 100).toFixed(1)}% of the item price</span>
            </div>

            <dl className="ons-calc__breakdown">
              <div><dt>Buyer pays you</dt><dd>{gbp(inputs.salePrice + inputs.postageCharged)}</dd></div>
              {current.result.fees.length === 0 ? (
                <div><dt>Marketplace fees</dt><dd>£0.00</dd></div>
              ) : (
                current.result.fees.map((line) => (
                  <div key={line.label}><dt>{line.label}</dt><dd>{gbp(-line.amount)}</dd></div>
                ))
              )}
              <div className="is-total"><dt>You receive</dt><dd>{gbp(current.result.payout)}</dd></div>
              <div><dt>What you paid</dt><dd>{gbp(-inputs.itemCost)}</dd></div>
              <div><dt>Postage</dt><dd>{gbp(-inputs.postageCost)}</dd></div>
              <div><dt>Packaging and other</dt><dd>{gbp(-inputs.otherCosts)}</dd></div>
              <div className="is-total"><dt>Profit</dt><dd>{gbp(current.result.profit)}</dd></div>
            </dl>

            {target > 0 ? (
              <p className="ons-calc__target">
                {neededPrice === null
                  ? `A ${gbp(target)} profit isn’t reachable with these costs.`
                  : <>To make <strong>{gbp(target)}</strong> profit here, list at <strong>{gbp(neededPrice)}</strong> or more.</>}
              </p>
            ) : null}

            <div className="ons-calc__compare">
              <h2 className="ons-h3">Same sale, every marketplace</h2>
              <table>
                <thead>
                  <tr><th scope="col">Marketplace</th><th scope="col">Fees</th><th scope="col">Profit</th></tr>
                </thead>
                <tbody>
                  {results.map(({ info, result }) => (
                    <tr key={info.id} className={info.id === selected ? 'is-selected' : undefined}>
                      <th scope="row">
                        <button type="button" onClick={() => setSelected(info.id)}>{info.short}</button>
                        {result.profit === best ? <span className="ons-calc__best">Most</span> : null}
                      </th>
                      <td>{gbp(result.totalFees)}</td>
                      <td>{gbp(result.profit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="ons-calc__note">Same item price and postage everywhere. In practice, buyers often pay different prices on different marketplaces.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container ons-showcase">
          <div className="ons-showcase__copy">
            <p className="ons-eyebrow">HMRC and online selling</p>
            <h2 className="ons-h2">Marketplaces now report sellers’ sales to HMRC.</h2>
          </div>
          <div className="ons-prose">
            <p>Since 2024, Vinted, eBay, Depop, Etsy and other platforms send HMRC details of sellers who make 30 or more sales, or about £1,700 or more, in a calendar year. Being reported is not a tax bill in itself: selling your own unwanted things is usually not trading.</p>
            <p>If you buy stock to resell, though, you are probably trading, and income over the £1,000 trading allowance generally needs declaring. That means knowing your real profit for the year: every sale, every fee and every cost, not just what landed in your account.</p>
            <p>
              <a href="https://www.gov.uk/guidance/selling-goods-or-services-on-a-digital-platform" target="_blank" rel="noreferrer">Read HMRC’s guidance on GOV.UK</a>
              {' · '}
              <Link to="/legal/tax-disclaimer">SellerHQ tax tools disclaimer</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="ons-section ons-section--soft">
        <div className="ons-container">
          <Cta
            title="Stop working out profit one sale at a time."
            text="SellerHQ records what you paid, what you sold it for, the fees and your expenses as you go, so your real profit and a UK tax estimate are always up to date. Free for up to 50 products."
          >
            <a className="ons-btn ons-btn--light ons-btn--lg" href={`${APP_URL}/register`}>Start free on Basic →</a>
            <Link className="ons-btn ons-btn--outline-light ons-btn--lg" to="/products/sellerhq">See how SellerHQ works</Link>
          </Cta>
          <div style={{ marginTop: 28 }}>
            <FoundingBanner compact />
          </div>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">About the numbers</p>
            <h2 className="ons-h2">How the calculator works.</h2>
          </div>
          <Faq items={FAQS} />
          <div className="ons-calc__sources">
            <strong>Fee sources (checked {FEES_CHECKED}):</strong>
            <ul>
              {FEE_SOURCES.map((source) => (
                <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>
              ))}
            </ul>
            <p>Estimates only. Exchange rates, category exceptions, promotions, international sales and optional seller services can change what you pay.</p>
          </div>
        </div>
      </section>
    </>
  )
}
