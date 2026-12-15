import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import PageMeta, { pageTitle } from '../components/PageMeta'
import FoundingBanner from '../components/FoundingBanner'
import { CountUp, PixelField, Rise, Ticker } from '../components/Motion'
import { APP_URL, SITE_DESCRIPTION } from '../lib/site'
import { PLANS, formatGbp } from '../lib/plans'

const WORK = [
  {
    name: 'Vicarious Clothing',
    type: 'Custom online shop, connected to SellerHQ',
    url: 'https://vicariousclothing.co.uk',
    image: 'https://vicariousclothing.co.uk/opengraph-image',
    alt: 'Vicarious Clothing online shop',
  },
  {
    name: 'Halden Electrical',
    type: 'Example Starter website for a trade',
    url: 'https://electrician.example.onsoftware.uk',
    image: '/images/examples/electrician.jpg',
    alt: 'Halden Electrical example website homepage',
  },
  {
    name: 'Willow & Wag',
    type: 'Example Starter website for a dog groomer',
    url: 'https://groomer.example.onsoftware.uk',
    image: '/images/examples/groomer.jpg',
    alt: 'Willow & Wag example website homepage',
  },
]

const SELLERHQ_POINTS = [
  'Every item’s cost, sale, fees and postage in one record',
  'Real profit, reports and a UK tax estimate as you go',
  'Works with Vinted, eBay, Depop, Etsy and more',
]

const stagger = (index: number) => ({ '--i': index } as CSSProperties)

export default function Home() {
  const paidPlans = PLANS.filter((plan) => plan.monthlyPrice > 0)
  const cheapest = paidPlans.length ? Math.min(...paidPlans.map((plan) => plan.monthlyPrice)) : 0

  return (
    <>
      <PageMeta title={pageTitle('Websites and software for small businesses')} description={SITE_DESCRIPTION} />

      <section className="ons-stage ons-home-hero">
        <PixelField />
        <div className="ons-container ons-home-hero__inner">
          <div className="ons-home-hero__copy">
            <p className="ons-kicker ons-fade" style={stagger(0)}>Websites + software · Middlewich, Cheshire</p>
            <h1 className="ons-display">
              <Rise parts={['Switched', <span className="ons-lime" key="on">ON</span>, 'for', 'small', 'business.']} />
            </h1>
            <p className="ons-home-hero__lead ons-fade" style={stagger(4)}>
              We build websites that bring in work, and software that keeps it organised. Fixed prices, real people, no lock-in.
            </p>
            <div className="ons-row ons-fade" style={stagger(5)}>
              <Link className="ons-btn ons-btn--lime ons-btn--lg" to="/services">Get a website · from £450</Link>
              <a className="ons-btn ons-btn--sweep ons-btn--lg" href={`${APP_URL}/register`}>Try SellerHQ free</a>
            </div>
          </div>

          <div className="ons-home-hero__visual">
            <a className="ons-frame ons-frame--back ons-tilt" href="https://electrician.example.onsoftware.uk" target="_blank" rel="noreferrer">
              <span className="ons-frame__bar" aria-hidden="true"><i /><i /><i /></span>
              <img src="/images/examples/electrician.jpg" alt="Halden Electrical example website" width={1280} height={800} />
            </a>
            <a className="ons-frame ons-frame--front ons-tilt" href="https://groomer.example.onsoftware.uk" target="_blank" rel="noreferrer">
              <span className="ons-frame__bar" aria-hidden="true"><i /><i /><i /></span>
              <img src="/images/examples/groomer.jpg" alt="Willow & Wag example website" width={1280} height={800} />
            </a>
          </div>
        </div>
      </section>

      <Ticker items={['Websites', 'Online shops', 'Branding', 'Website care', 'SellerHQ', 'Profit calculator']} />

      <section className="ons-section">
        <div className="ons-container">
          <div className="ons-home-head" data-reveal>
            <p className="ons-kicker ons-kicker--muted">Two ways we help</p>
            <h2 className="ons-h2">Pick a door.</h2>
          </div>
          <div className="ons-doors">
            <Link className="ons-door ons-door--studio" to="/services" data-reveal style={stagger(0)}>
              <span className="ons-kicker">Studio</span>
              <span className="ons-door__title">We build your website.</span>
              <span className="ons-door__text">
                Starter websites from £450, Shopify shops from £750, brand identity from £200, and website care from £25 a month.
              </span>
              <span className="ons-door__go">See Studio <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="ons-door ons-door--products" to="/products/sellerhq" data-reveal style={stagger(1)}>
              <span className="ons-kicker">Products</span>
              <span className="ons-door__title">We build the tools you run on.</span>
              <span className="ons-door__text">
                SellerHQ tracks your stock, sales and real profit across every marketplace you sell on. Free to start.
              </span>
              <span className="ons-door__go">Meet SellerHQ <span aria-hidden="true">→</span></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="ons-stage ons-section" id="work">
        <div className="ons-container">
          <div className="ons-home-head ons-home-head--split" data-reveal>
            <div>
              <p className="ons-kicker">Recent work</p>
              <h2 className="ons-h2">Real sites, live now.</h2>
            </div>
            <Link className="ons-link-lime" to="/services#work">More about our work <span aria-hidden="true">→</span></Link>
          </div>
          <div className="ons-work-grid">
            {WORK.map((item, index) => (
              <a className="ons-work" key={item.name} href={item.url} target="_blank" rel="noreferrer" data-reveal style={stagger(index)}>
                <span className="ons-work__shot ons-tilt">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    onError={(event) => { event.currentTarget.style.visibility = 'hidden' }}
                  />
                </span>
                <span className="ons-work__name">{item.name}</span>
                <span className="ons-work__type">{item.type}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container ons-stats">
          <div className="ons-stat-x" data-reveal style={stagger(0)}>
            <strong><CountUp to={450} prefix="£" /></strong>
            <span className="ons-stat-x__label">Fixed-price websites</span>
            <span className="ons-stat-x__text">You know the price before any work starts.</span>
          </div>
          <div className="ons-stat-x" data-reveal style={stagger(1)}>
            <strong>2–3 wks</strong>
            <span className="ons-stat-x__label">From go-ahead to launch</span>
            <span className="ons-stat-x__text">Once we have your words and photos.</span>
          </div>
          <div className="ons-stat-x" data-reveal style={stagger(2)}>
            <strong><CountUp to={100} suffix="%" /></strong>
            <span className="ons-stat-x__label">Yours to keep</span>
            <span className="ons-stat-x__text">Your domain and content, in your name.</span>
          </div>
          <div className="ons-stat-x" data-reveal style={stagger(3)}>
            <strong>2 days</strong>
            <span className="ons-stat-x__label">At most, to hear back</span>
            <span className="ons-stat-x__text">From a real person, not a ticket queue.</span>
          </div>
        </div>
      </section>

      <section className="ons-section ons-section--soft">
        <div className="ons-container ons-spotlight">
          <div className="ons-spotlight__copy" data-reveal>
            <p className="ons-kicker ons-kicker--blue">SellerHQ · by ONSoftware</p>
            <h2 className="ons-h2">Know what your reselling actually makes.</h2>
            <p className="ons-lead">
              Vinted, eBay, Depop and Etsy now report sellers’ sales to HMRC. SellerHQ keeps every item’s cost, sale, fees and expenses together, so your real profit is always one click away.
            </p>
            <ul className="ons-check-list">
              {SELLERHQ_POINTS.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className="ons-row">
              <a className="ons-btn ons-btn--primary ons-btn--lg" href={`${APP_URL}/register`}>Start free on Basic</a>
              <Link className="ons-btn ons-btn--secondary ons-btn--lg" to="/tools/profit-calculator">Try the profit calculator</Link>
            </div>
          </div>
          <div className="ons-spotlight__card" data-reveal style={stagger(1)}>
            <span className="ons-kicker ons-kicker--muted">Plans</span>
            <strong className="ons-spotlight__price">Free <span>to start</span></strong>
            <p>Basic is free for up to 50 products, with no card needed. Paid plans from {formatGbp(cheapest)} a month when you need more.</p>
            <Link className="ons-link-blue" to="/products/sellerhq/pricing">Compare plans <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="ons-container" style={{ marginTop: 32 }}>
          <FoundingBanner compact />
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container">
          <div className="ons-final" data-reveal>
            <div>
              <h2 className="ons-final__title">Got a business that deserves better online?</h2>
              <p>Tell us about it. We’ll reply within 2 working days to book a free 20-minute call.</p>
            </div>
            <div className="ons-row">
              <Link className="ons-btn ons-btn--lime ons-btn--lg" to="/services#enquire">Start a project</Link>
              <Link className="ons-btn ons-btn--sweep ons-btn--lg" to="/services#examples">See example sites</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
