import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import PageMeta, { pageTitle } from '../components/PageMeta'
import Faq from '../components/Faq'
import { CONTACT_EMAILS } from '../lib/site'

const DESCRIPTION =
  'Websites, online shops and brand identity for small UK businesses, from £450. Fixed quotes, your domain in your name, and optional monthly website care from £25.'

type Package = {
  name: string
  price: string
  tagline: string
  items: string[]
  highlighted?: boolean
}

const PACKAGES: Package[] = [
  {
    name: 'Starter website',
    price: '£450',
    tagline: 'A clear, fast website for a local or small business.',
    items: [
      'Up to 5 pages, such as Home, About, Services, Gallery and Contact',
      'Privacy, cookie and terms pages included on top',
      'Looks right on phones and computers',
      'Contact form sent straight to your inbox',
      'Basic SEO and Google Search Console set-up',
      'Launched on your own domain',
      '2 design revision rounds and 1 before launch',
      '30 days of fixes after launch',
    ],
    highlighted: true,
  },
  {
    name: 'Shopify shop',
    price: '£750',
    tagline: 'Start selling online on a platform built for it.',
    items: [
      'Shopify theme set up and styled to your brand',
      'Up to 20 products loaded',
      'Payments, shipping and legal pages configured',
      '1 hour of training so you can run it yourself',
      'Shopify’s monthly fee is paid by you, directly',
    ],
  },
  {
    name: 'Custom online shop',
    price: '£1,500',
    tagline: 'A shop designed and built from scratch around your brand.',
    items: [
      'Custom design and build',
      'Product catalogue, checkout and payments',
      'Order confirmation emails',
      'Admin area to manage products and orders',
      'Scope agreed with you before we quote',
    ],
  },
  {
    name: 'Brand identity',
    price: '£200',
    tagline: 'A look your customers recognise everywhere.',
    items: [
      'Logo: 3 initial concepts and 2 revision rounds',
      'Colour palette and fonts',
      'One-page brand guide',
      'Social media profile and banner images',
    ],
  },
]

const ADD_ONS = [
  { name: 'Extra page', price: '£50' },
  { name: 'Self-edit admin area or content editor', price: 'from £300' },
  { name: 'Booking or appointment link set-up', price: '£75' },
  { name: 'Writing your page text', price: '£40 per page' },
  { name: 'Extra Shopify products (per 20)', price: '£30' },
  { name: 'SellerHQ set-up and data import', price: '£35' },
  { name: 'Other work', price: '£30 per hour' },
]

const CARE_PLANS = [
  {
    name: 'Basic care',
    price: '£25',
    tagline: 'For starter websites.',
    items: [
      'Hosting managed for you',
      'Monthly security and dependency updates',
      'Uptime monitoring with alerts',
      'Backups of your site',
      '30 minutes of edits each month',
      'Reply within 2 working days',
    ],
  },
  {
    name: 'Plus care',
    price: '£50',
    tagline: 'For shops and busier sites.',
    items: [
      'Everything in Basic care',
      '1 hour of edits each month',
      'Monthly check of forms, links and checkout',
      'Short monthly report',
      'Reply within 1 working day',
    ],
  },
]

const EXAMPLE_SITES = [
  {
    name: 'Halden Electrical',
    type: 'Electrician · Starter website',
    summary: 'Bold, trust-first design with services, accreditations, service areas and a quick quote form.',
    url: 'https://electrician.example.onsoftware.uk',
    image: '/images/examples/electrician.jpg',
  },
  {
    name: 'Willow & Wag',
    type: 'Dog groomer · Starter website',
    summary: 'Warm, friendly design with a price list by dog size, gallery, opening hours and a booking form.',
    url: 'https://groomer.example.onsoftware.uk',
    image: '/images/examples/groomer.jpg',
  },
]

const STEPS = [
  { title: 'Free 20-minute call', text: 'Tell us about your business and what you need. No obligation.' },
  { title: 'Fixed quote', text: 'You get a written quote with exactly what’s included, the price and the dates.' },
  { title: '50% deposit', text: 'Accept the quote and pay half to book your project in.' },
  { title: 'Design and build', text: 'You review the design and the finished site, with revision rounds included.' },
  { title: 'Launch', text: 'Pay the balance and your site goes live on your own domain.' },
  { title: 'Ongoing care', text: 'Optional: we keep it updated, secure and backed up each month.' },
]

const PROMISES = [
  'Fixed quotes. You know the price before any work starts.',
  'Your domain, email and shop accounts are in your name. No lock-in.',
  'You own your design and code once the project is paid for.',
  'Not VAT-registered, so there’s no VAT added to our prices.',
]

const FAQS = [
  {
    question: 'Why “from” prices?',
    answer: 'Every business is a little different. The price shown is where each package starts; after a short call we send a fixed quote for your exact project, and that is the price you pay unless you ask for something extra.',
  },
  {
    question: 'What will I pay each month?',
    answer: 'Nothing to us unless you choose a care plan. You pay for your own domain (usually £10–£15 a year) and any services you use, such as business email or Shopify, directly to the provider and in your name.',
  },
  {
    question: 'Can I edit the website myself?',
    answer: 'A Starter website doesn’t include an editor, because most small businesses only change their site a few times a year: send us the changes and we make them, which is what care plan edit time is for. If you want to edit it yourself, add a self-edit admin area, or choose Shopify for a shop.',
  },
  {
    question: 'How long does it take?',
    answer: 'A Starter website usually takes 2–3 weeks from receiving your text and photos. Shops take longer. Your quote includes target dates for each stage.',
  },
  {
    question: 'What do I need to provide?',
    answer: 'Your logo (or a brand identity package), photos, the text for each page (or our writing add-on), and access to your domain if you already have one. We send a simple checklist after you accept the quote.',
  },
  {
    question: 'What are your terms?',
    answer: 'Our standard terms are sent with every quote. In short: 50% deposit, the balance before launch, revision rounds as quoted, and you own the work once it is paid for. Consumers have a 14-day right to cancel.',
  },
]

const SERVICE_OPTIONS = [
  'Starter website',
  'Shopify shop',
  'Custom online shop',
  'Brand identity',
  'SellerHQ set-up',
  'Website care plan',
  'Something else',
]

const BUDGET_OPTIONS = ['Under £500', '£500–£1,000', '£1,000–£2,000', '£2,000+', 'Not sure yet']

type FormState = 'idle' | 'sending' | 'sent' | 'error' | 'unavailable'

function mailtoFallback(fields: Record<string, string>): string {
  const body = [
    `Name: ${fields.name}`,
    `Business: ${fields.business}`,
    `Service: ${fields.service}`,
    `Budget: ${fields.budget}`,
    `Timeline: ${fields.timeline}`,
    '',
    fields.message,
  ].join('\n')
  return `mailto:${CONTACT_EMAILS.business}?subject=${encodeURIComponent(`Enquiry: ${fields.service}`)}&body=${encodeURIComponent(body)}`
}

function EnquiryForm() {
  const startedAt = useRef(Date.now())
  const [state, setState] = useState<FormState>('idle')
  const [error, setError] = useState('')
  const [fallback, setFallback] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const fields = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      business: String(form.get('business') ?? ''),
      service: String(form.get('service') ?? ''),
      budget: String(form.get('budget') ?? ''),
      timeline: String(form.get('timeline') ?? ''),
      message: String(form.get('message') ?? ''),
    }

    setState('sending')
    setError('')

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields,
          website: String(form.get('website') ?? ''),
          consent: form.get('consent') === 'on',
          startedAt: startedAt.current,
        }),
      })
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string }

      if (response.ok && data.ok) {
        setState('sent')
        return
      }
      if (response.status === 503 || response.status === 502 || response.status === 404) {
        setFallback(mailtoFallback(fields))
        setState('unavailable')
        return
      }
      setError(data.error ?? 'Something went wrong. Please try again.')
      setState('error')
    } catch {
      setFallback(mailtoFallback(fields))
      setState('unavailable')
    }
  }

  if (state === 'sent') {
    return (
      <div className="ons-enquiry__done" role="status">
        <strong>Thanks, your enquiry has been sent.</strong>
        <p>We’ll reply by email within 2 working days, usually sooner, to arrange a free 20-minute call.</p>
      </div>
    )
  }

  return (
    <form className="ons-enquiry" onSubmit={handleSubmit} noValidate={false}>
      <div className="ons-enquiry__grid">
        <label className="ons-calc__field">
          <span className="ons-calc__label">Your name</span>
          <input className="ons-input" name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label className="ons-calc__field">
          <span className="ons-calc__label">Email</span>
          <input className="ons-input" name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
        <label className="ons-calc__field">
          <span className="ons-calc__label">Business name <span className="ons-enquiry__optional">(optional)</span></span>
          <input className="ons-input" name="business" maxLength={160} autoComplete="organization" />
        </label>
        <label className="ons-calc__field">
          <span className="ons-calc__label">What do you need?</span>
          <select className="ons-input" name="service" required defaultValue="">
            <option value="" disabled>Choose a service</option>
            {SERVICE_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="ons-calc__field">
          <span className="ons-calc__label">Budget <span className="ons-enquiry__optional">(optional)</span></span>
          <select className="ons-input" name="budget" defaultValue="">
            <option value="">Choose a range</option>
            {BUDGET_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="ons-calc__field">
          <span className="ons-calc__label">When do you need it? <span className="ons-enquiry__optional">(optional)</span></span>
          <input className="ons-input" name="timeline" maxLength={120} placeholder="e.g. by March" />
        </label>
      </div>

      <label className="ons-calc__field">
        <span className="ons-calc__label">Tell us about your project</span>
        <textarea className="ons-input" name="message" required maxLength={4000} rows={5} placeholder="What your business does, what the website should do, and any sites you like." />
      </label>

      {/* Hidden from people; bots tend to fill it in. */}
      <label className="ons-enquiry__trap" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="ons-calc__check">
        <input type="checkbox" name="consent" required />
        <span>
          I’m happy for ONSoftware to use these details to reply to my enquiry, as set out in the{' '}
          <Link to="/legal/privacy">privacy notice</Link>.
        </span>
      </label>

      {state === 'error' ? <p className="ons-enquiry__error" role="alert">{error}</p> : null}
      {state === 'unavailable' ? (
        <p className="ons-enquiry__error" role="alert">
          The form isn’t available right now. <a href={fallback}>Send your enquiry by email instead</a>; we’ve filled it in for you.
        </p>
      ) : null}

      <div className="ons-enquiry__actions">
        <button className="ons-btn ons-btn--primary ons-btn--lg" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
        <span className="ons-calc__note">
          Or email <a href={`mailto:${CONTACT_EMAILS.business}`}>{CONTACT_EMAILS.business}</a>
        </span>
      </div>
    </form>
  )
}

export default function Services() {
  return (
    <>
      <PageMeta title={pageTitle('Websites and branding for small businesses')} description={DESCRIPTION} />

      <section className="ons-page-hero">
        <div className="ons-container">
          <p className="ons-eyebrow">ONSoftware services</p>
          <h1 className="ons-h1">Websites, shops and branding for small businesses.</h1>
          <p className="ons-lead">
            Fixed quotes, straightforward terms and a site you own. Starter websites from £450, with optional monthly care from £25.
          </p>
          <div className="ons-hero__cta">
            <a className="ons-btn ons-btn--primary ons-btn--lg" href="#enquire">Get a free quote</a>
            <a className="ons-btn ons-btn--secondary ons-btn--lg" href="#packages">See packages</a>
            <a className="ons-btn ons-btn--secondary ons-btn--lg" href="#work">See our work</a>
          </div>
        </div>
      </section>

      <section className="ons-section ons-section--soft" id="packages">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">Packages</p>
            <h2 className="ons-h2">Clear starting prices.</h2>
            <p className="ons-lead">Every project gets a fixed written quote after a free call. No VAT is added.</p>
          </div>
          <div className="ons-plans ons-plans--services">
            {PACKAGES.map((item) => (
              <article className={item.highlighted ? 'ons-plan ons-plan--highlighted' : 'ons-plan'} key={item.name}>
                {item.highlighted ? <span className="ons-plan__flag">Most popular</span> : null}
                <h3 className="ons-plan__name">{item.name}</h3>
                <p className="ons-plan__tagline">{item.tagline}</p>
                <div className="ons-plan__price">
                  <span className="ons-plan__period">from</span>
                  <span className="ons-plan__amount">{item.price}</span>
                </div>
                <ul className="ons-plan__list">
                  {item.items.map((line) => <li className="ons-plan__item" key={line}>{line}</li>)}
                </ul>
                <a className={item.highlighted ? 'ons-btn ons-btn--primary' : 'ons-btn ons-btn--secondary'} href="#enquire">
                  Get a quote
                </a>
              </article>
            ))}
          </div>

          <div className="ons-services-addons">
            <h3 className="ons-h3">Add-ons</h3>
            <table className="ons-services-table">
              <tbody>
                {ADD_ONS.map((item) => (
                  <tr key={item.name}>
                    <th scope="row">{item.name}</th>
                    <td>{item.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ons-section" id="work">
        <div className="ons-container ons-case">
          <div className="ons-case__copy">
            <p className="ons-eyebrow">Recent work</p>
            <h2 className="ons-h2">Vicarious Clothing</h2>
            <p className="ons-lead">
              A custom online shop for an independent UK retailer of curated, pre-owned menswear and streetwear, connected to the stock system behind it.
            </p>
            <ul className="ons-check-list">
              <li>Custom shop design and build, with New in, Sale, Brands, categories and Mystery Bags</li>
              <li>One-of-one product pages showing size, condition grade and price</li>
              <li>A “Sell to us” page for people offering their own clothes</li>
              <li>An admin area for listing stock, including drag-and-drop photo ordering</li>
              <li>Online orders flow straight into <Link to="/products/sellerhq">SellerHQ</Link>, so stock and sales stay in step</li>
              <li>Ongoing website management and social media</li>
            </ul>
            <div className="ons-hero__cta">
              <a className="ons-btn ons-btn--secondary" href="https://vicariousclothing.co.uk" target="_blank" rel="noreferrer">
                Visit vicariousclothing.co.uk ↗
              </a>
              <a className="ons-btn ons-btn--primary" href="#enquire">Start your project</a>
            </div>
          </div>
          <a className="ons-case__shot" href="https://vicariousclothing.co.uk" target="_blank" rel="noreferrer" aria-label="Vicarious Clothing website">
            <img
              src="https://vicariousclothing.co.uk/opengraph-image"
              alt="Vicarious Clothing: curated clothing, ready to go again"
              width={1200}
              height={630}
              loading="lazy"
              onError={(event) => { (event.currentTarget.parentElement as HTMLElement).style.display = 'none' }}
            />
            <span className="ons-case__tag">Custom online shop · Website care · Social media</span>
          </a>
        </div>
      </section>

      <section className="ons-section ons-section--soft" id="examples">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">Example sites</p>
            <h2 className="ons-h2">See what a Starter website looks like.</h2>
            <p className="ons-lead">
              Two complete example sites for made-up local businesses. Click through every page, try them on your phone, and picture your own business in their place.
            </p>
          </div>
          <div className="ons-examples">
            {EXAMPLE_SITES.map((site) => (
              <a key={site.url} className="ons-example" href={site.url} target="_blank" rel="noreferrer">
                <span className="ons-example__shot">
                  <img src={site.image} alt={`${site.name} example website homepage`} width={1280} height={800} loading="lazy" />
                </span>
                <span className="ons-example__body">
                  <span className="ons-example__type">{site.type}</span>
                  <strong className="ons-example__name">{site.name}</strong>
                  <span className="ons-example__text">{site.summary}</span>
                  <span className="ons-example__link">View the example site ↗</span>
                </span>
              </a>
            ))}
          </div>
          <p className="ons-examples__note">
            These businesses are fictional, so their contact forms don’t send anything. Each is our Starter website package, with its own design.
          </p>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">Website care</p>
            <h2 className="ons-h2">Keep your site fast, secure and up to date.</h2>
            <p className="ons-lead">Optional monthly plans. Minimum 3 months, then cancel any time with 30 days’ notice.</p>
          </div>
          <div className="ons-plans ons-plans--care">
            {CARE_PLANS.map((plan) => (
              <article className="ons-plan" key={plan.name}>
                <h3 className="ons-plan__name">{plan.name}</h3>
                <p className="ons-plan__tagline">{plan.tagline}</p>
                <div className="ons-plan__price">
                  <span className="ons-plan__amount">{plan.price}</span>
                  <span className="ons-plan__period">/month</span>
                </div>
                <ul className="ons-plan__list">
                  {plan.items.map((line) => <li className="ons-plan__item" key={line}>{line}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="ons-calc__note ons-center">Your domain, email and any shop or database fees are paid by you directly, in your name.</p>
        </div>
      </section>

      <section className="ons-section ons-section--soft">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">How it works</p>
            <h2 className="ons-h2">From first call to launch.</h2>
          </div>
          <ol className="ons-service-steps">
            {STEPS.map((step) => (
              <li className="ons-card" key={step.title}>
                <h3 className="ons-card__title ons-h3">{step.title}</h3>
                <p className="ons-card__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container ons-split-panel">
          <div>
            <p className="ons-eyebrow">Working with us</p>
            <h2 className="ons-h2">Straightforward from start to finish.</h2>
            <p className="ons-lead">
              ONSoftware is a small UK studio and the maker of <Link to="/products/sellerhq">SellerHQ</Link>. You deal directly with the person building your site.
            </p>
          </div>
          <div>
            <ul className="ons-check-list">
              {PROMISES.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="ons-section ons-section--soft" id="enquire">
        <div className="ons-container ons-enquiry-wrap">
          <div className="ons-section-head">
            <p className="ons-eyebrow">Get a free quote</p>
            <h2 className="ons-h2">Tell us what you need.</h2>
            <p className="ons-lead">We’ll reply within 2 working days to arrange a free 20-minute call, then send a fixed quote.</p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <section className="ons-section">
        <div className="ons-container">
          <div className="ons-section-head ons-center">
            <p className="ons-eyebrow">Questions</p>
            <h2 className="ons-h2">Before you get in touch.</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </section>
    </>
  )
}
