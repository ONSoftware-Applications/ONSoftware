// Writes a copy of index.html for every public route with that page's title,
// description, canonical URL and social tags already in the HTML, so search
// engines and link previews see them without running JavaScript. Also writes
// 404.html, which Vercel serves with a real 404 status for unknown URLs.
//
// Keep this list in step with the routes in src/App.tsx and the pages in
// src/lib/legal.ts. Any route missing here returns 404 on a direct visit.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

const DIST_DIR = 'dist'
const SITE_URL = 'https://www.onsoftware.uk'
const SITE_NAME = 'ONSoftware'
const ONSOFTWARE_IMAGE = `${SITE_URL}/brand/onsoftware-og.png`
const SELLERHQ_IMAGE = `${SITE_URL}/brand/sellerhq-og.png`
const LEGAL_OWNER = 'Oliver Nadin'

const title = (page) => (page ? `${page} — ${SITE_NAME}` : SITE_NAME)

const sellerHqSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SellerHQ',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://sellerhq.onsoftware.uk',
  description: 'A reselling back office for inventory, listings, sales, expenses, reporting, forecasting and UK tax estimates.',
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  offers: [
    { '@type': 'Offer', name: 'Basic', price: '0.00', priceCurrency: 'GBP' },
    { '@type': 'Offer', name: 'Growing', price: '5.99', priceCurrency: 'GBP' },
    { '@type': 'Offer', name: 'Pro', price: '10.99', priceCurrency: 'GBP' },
    { '@type': 'Offer', name: 'Business', price: '15.99', priceCurrency: 'GBP' },
  ],
}

const sellerHq = { image: SELLERHQ_IMAGE, schema: sellerHqSchema, card: 'summary_large_image' }

const routes = [
  {
    path: '/products',
    title: title('Products'),
    description: 'Software from ONSoftware: SellerHQ, the back office for UK resellers, and the free reseller profit calculator.',
  },
  {
    path: '/products/sellerhq',
    title: title('SellerHQ'),
    description: 'SellerHQ by ONSoftware is a reselling back office for inventory, listings, sales, expenses, reporting, forecasting and UK tax estimates.',
    imageAlt: 'SellerHQ — Inventory. Organize. Grow.',
    ...sellerHq,
  },
  {
    path: '/products/sellerhq/pricing',
    title: title('SellerHQ pricing'),
    description: 'SellerHQ pricing: every account starts on free Basic, with Growing, Pro and Business upgrades available from inside SellerHQ.',
    imageAlt: 'SellerHQ pricing — start free on Basic and upgrade inside SellerHQ.',
    ...sellerHq,
  },
  {
    path: '/services',
    title: title('Websites and branding for small businesses'),
    description: 'Websites, online shops and brand identity for small UK businesses, from £450. Fixed quotes, your domain in your name, and optional monthly website care from £25.',
    imageAlt: 'ONSoftware website and branding services',
  },
  {
    path: '/tools/profit-calculator',
    title: title('Reseller profit calculator'),
    description: 'Free UK reseller profit calculator. See what you keep on Vinted, eBay, Depop and Etsy after marketplace fees, postage and what you paid, and the price you need for your target profit.',
    imageAlt: 'Reseller profit calculator for Vinted, eBay, Depop and Etsy',
    image: SELLERHQ_IMAGE,
    card: 'summary_large_image',
  },
  {
    path: '/about',
    title: title('About'),
    description: 'About ONSoftware: a small studio in Middlewich, Cheshire, building websites and online shops for small businesses, and software like SellerHQ.',
  },
  {
    path: '/updates',
    title: title('Updates'),
    description: 'ONSoftware and SellerHQ release updates, launch notes and product changes.',
  },
  {
    path: '/security',
    title: title('Security'),
    description: 'ONSoftware security approach and responsible vulnerability disclosure information for SellerHQ and onsoftware.uk.',
  },
  {
    path: '/contact',
    title: title('Contact'),
    description: 'Contact ONSoftware through the correct company, product, feedback, business, legal or administrative inbox.',
  },
  {
    path: '/support',
    title: title('Support'),
    description: 'ONSoftware and SellerHQ support: getting started, inventory, sales, reporting, billing, account and launch help.',
  },
  {
    path: '/account',
    title: title('Product accounts'),
    description: 'Access ONSoftware product accounts. SellerHQ currently owns its own sign-in, registration and billing flows.',
  },
  {
    path: '/legal',
    title: title('Legal'),
    description: 'ONSoftware and SellerHQ legal documents: privacy, terms, subscriptions, refunds, tax disclaimers, cookies, acceptable use, security and accessibility.',
  },
  ...[
    ['privacy', 'Privacy Notice', 'This notice explains how personal data is handled across onsoftware.uk and ONSoftware products, including SellerHQ, under applicable UK data-protection law.'],
    ['website-terms', 'Website Terms of Use', `These terms apply to use of the public ONSoftware hub at onsoftware.uk, operated by ${LEGAL_OWNER} trading as ONSoftware.`],
    ['sellerhq-terms', 'SellerHQ Service Terms', `These terms govern creation of a SellerHQ account and use of the SellerHQ service, including free and paid plans. SellerHQ is provided by ${LEGAL_OWNER} trading as ONSoftware.`],
    ['subscriptions-refunds', 'Subscription, Cancellation & Refund Policy', 'This policy explains how SellerHQ paid subscriptions renew, how to cancel, and how refund requests are handled.'],
    ['tax-disclaimer', 'Tax & Financial Tools Disclaimer', 'SellerHQ includes calculators, forecasts, pricing tools and UK tax estimates. This document explains their limits.'],
    ['cookies', 'Cookie & Local Storage Policy', 'This policy explains how ONSoftware websites and products use browser storage, cookies and similar technologies.'],
    ['acceptable-use', 'Acceptable Use Policy', 'This policy protects ONSoftware services, users and infrastructure from misuse.'],
    ['security', 'Security & Responsible Disclosure', 'This statement describes our security approach and how to report a potential vulnerability responsibly.'],
    ['accessibility', 'Accessibility Statement', 'ONSoftware aims to make its public website and products usable by as many people as reasonably possible.'],
  ].map(([slug, pageTitle, description]) => ({
    path: `/legal/${slug}`,
    title: title(pageTitle),
    description,
  })),
]

const escapeAttr = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replaceOrInsert(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement)
  return html.replace('</head>', `  ${replacement}\n  </head>`)
}

function applyMeta(baseHtml, route) {
  const canonical = `${SITE_URL}${route.path}`
  const t = escapeAttr(route.title)
  const d = escapeAttr(route.description)
  const image = route.image ?? ONSOFTWARE_IMAGE
  const imageAlt = escapeAttr(route.imageAlt ?? route.title)
  let html = baseHtml

  html = replaceOrInsert(html, /<title>[^<]*<\/title>/i, `<title>${t}</title>`)
  html = replaceOrInsert(html, /<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${d}" />`)
  if (route.noindex) {
    html = html.replace(/\s*<link\s+rel=["']canonical["'][^>]*>/i, '')
    html = replaceOrInsert(html, /<meta\s+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex" />')
  } else {
    html = replaceOrInsert(html, /<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
  }
  html = replaceOrInsert(html, /<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${t}" />`)
  html = replaceOrInsert(html, /<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${d}" />`)
  html = replaceOrInsert(html, /<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonical}" />`)
  html = replaceOrInsert(html, /<meta\s+property=["']og:image["'][^>]*>/i, `<meta property="og:image" content="${image}" />`)
  html = replaceOrInsert(html, /<meta\s+property=["']og:image:alt["'][^>]*>/i, `<meta property="og:image:alt" content="${imageAlt}" />`)
  html = replaceOrInsert(html, /<meta\s+name=["']twitter:card["'][^>]*>/i, `<meta name="twitter:card" content="${route.card ?? 'summary_large_image'}" />`)
  html = replaceOrInsert(html, /<meta\s+name=["']twitter:title["'][^>]*>/i, `<meta name="twitter:title" content="${t}" />`)
  html = replaceOrInsert(html, /<meta\s+name=["']twitter:description["'][^>]*>/i, `<meta name="twitter:description" content="${d}" />`)
  html = replaceOrInsert(html, /<meta\s+name=["']twitter:image["'][^>]*>/i, `<meta name="twitter:image" content="${image}" />`)

  if (route.schema) {
    html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(route.schema)}</script>\n  </head>`)
  }
  return html
}

const baseHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8')

for (const route of routes) {
  const outputPath = join(DIST_DIR, route.path.replace(/^\//, ''), 'index.html')
  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, applyMeta(baseHtml, route), 'utf8')
}

// The app renders its Not Found page for any unknown path; Vercel serves this
// file with a 404 status when no other file matches.
await writeFile(
  join(DIST_DIR, '404.html'),
  applyMeta(baseHtml, {
    path: '/404',
    title: title('Page not found'),
    description: 'The requested ONSoftware page could not be found.',
    noindex: true,
  }),
  'utf8',
)

console.log(`Prerendered ${routes.length} routes and 404.html`)
