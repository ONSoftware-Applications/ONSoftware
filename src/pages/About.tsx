import { Link } from 'react-router-dom'
import PageMeta, { pageTitle } from '../components/PageMeta'
import Cta from '../components/Cta'
import { LogoMark } from '../components/BrandMark'
import { BRAND_LINE, CONTACT_EMAILS, LEGAL_OWNER } from '../lib/site'

const ABOUT_DESCRIPTION =
  'About ONSoftware: a small studio in Middlewich, Cheshire, building websites and online shops for small businesses, and software like SellerHQ.'

const VALUES = [
  {
    title: 'Say the price up front',
    text: 'Websites are quoted at a fixed price before any work starts, and SellerHQ’s plans are on the pricing page. No surprise invoices.',
  },
  {
    title: 'You own what you pay for',
    text: 'Your domain, your content and your data stay yours. A website we build is in your name, and SellerHQ lets you export your records.',
  },
  {
    title: 'Solve the real problem first',
    text: 'A website should bring in work and a tool should save time. We start with what your business actually needs, then build that.',
  },
  {
    title: 'Talk to a person',
    text: 'You deal with the person doing the work. Enquiries get a reply within 2 working days, usually sooner.',
  },
]

export default function About() {
  return (
    <>
      <PageMeta title={pageTitle('About')} description={ABOUT_DESCRIPTION} />

      <section className="ons-page-hero">
        <div className="ons-container ons-about-hero">
          <div>
            <p className="ons-eyebrow">About ONSoftware</p>
            <h1 className="ons-h1">{BRAND_LINE}</h1>
            <p className="ons-lead">
              ONSoftware is a small studio in Middlewich, Cheshire, run by {LEGAL_OWNER}. We build websites and online shops for small businesses, and software like SellerHQ. One maker and one standard, whether it’s your website or our own product.
            </p>
          </div>
          <LogoMark tone="dark" className="ons-about-mark" />
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container">
          <div className="ons-home-head">
            <p className="ons-eyebrow">What we do</p>
            <h2 className="ons-h2">Two sides, one studio.</h2>
          </div>
          <div className="ons-doors">
            <Link className="ons-door ons-door--studio" to="/services">
              <span className="ons-label">Studio</span>
              <span className="ons-door__title">Websites, shops and branding.</span>
              <span className="ons-door__text">Fixed-price websites from £450, Shopify shops, brand identity and monthly care for small businesses.</span>
              <span className="ons-door__go">See Studio <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="ons-door ons-door--products" to="/products">
              <span className="ons-label">Products</span>
              <span className="ons-door__title">Software we build and run.</span>
              <span className="ons-door__text">SellerHQ, the back office for UK resellers, and the free profit calculator. Built from real use, including Vicarious Clothing’s.</span>
              <span className="ons-door__go">See Products <span aria-hidden="true">→</span></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="ons-section ons-section--soft">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">How we work</p>
            <h2 className="ons-h2">Straightforward, from the first message.</h2>
          </div>
          <div className="ons-feature-grid ons-feature-grid--pairs">
            {VALUES.map((value) => (
              <article className="ons-card" key={value.title}>
                <h3 className="ons-card__title ons-h3">{value.title}</h3>
                <p className="ons-card__text">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container ons-split-panel">
          <div>
            <p className="ons-eyebrow">Talk to ONSoftware</p>
            <h2 className="ons-h2">Different enquiries, the right inbox.</h2>
          </div>
          <div className="ons-prose">
            <p>For a website or shop, use the <Link to="/services#enquire">enquiry form</Link> or email <a href={`mailto:${CONTACT_EMAILS.business}`}>{CONTACT_EMAILS.business}</a>. For SellerHQ ideas and feedback, email <a href={`mailto:${CONTACT_EMAILS.feedback}`}>{CONTACT_EMAILS.feedback}</a>.</p>
            <Link className="ons-btn ons-btn--secondary" to="/contact">See all contact routes</Link>
          </div>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container">
          <Cta title="Got a project in mind?" text="Tell us about your business. We’ll reply within 2 working days to book a free 20-minute call.">
            <Link className="ons-btn ons-btn--light ons-btn--lg" to="/services#enquire">Start a project →</Link>
            <Link className="ons-btn ons-btn--outline-light ons-btn--lg" to="/products/sellerhq">Explore SellerHQ</Link>
          </Cta>
        </div>
      </section>
    </>
  )
}
