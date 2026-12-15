// Services enquiry form handler (Vercel Function).
// Sends the enquiry to the ONSoftware business inbox through Resend.
// Needs RESEND_API_KEY (send-only key for onsoftware.uk). Without it, the
// endpoint returns 503 and the form falls back to an email link.

const TO = 'business@onsoftware.uk'
const FROM = 'ONSoftware website <enquiries@onsoftware.uk>'
const ALLOWED_ORIGINS = new Set(['https://www.onsoftware.uk', 'https://onsoftware.uk'])

const SERVICES = new Set([
  'Starter website',
  'Shopify shop',
  'Custom online shop',
  'Brand identity',
  'SellerHQ set-up',
  'Website care plan',
  'Something else',
])
const BUDGETS = new Set(['Under £500', '£500–£1,000', '£1,000–£2,000', '£2,000+', 'Not sure yet'])

// Best-effort, per-instance rate limit (5 enquiries per IP per hour).
const recent = new Map<string, number[]>()
function rateLimited(ip: string): boolean {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000)
  hits.push(now)
  recent.set(ip, hits)
  return hits.length > 5
}

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })
}

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.replace(/\r/g, '').trim().slice(0, max) : ''
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: Request): Promise<Response> {
  const origin = request.headers.get('origin') ?? ''
  const isPreview = origin.endsWith('.vercel.app')
  if (origin && !ALLOWED_ORIGINS.has(origin) && !isPreview) {
    return json({ error: 'Not allowed' }, 403)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return json({ error: 'not_configured' }, 503)

  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  if (rateLimited(ip)) return json({ error: 'Too many enquiries. Please email us instead.' }, 429)

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return json({ error: 'Invalid request' }, 400)
  }

  // Spam checks: hidden field must be empty; form must not be submitted instantly.
  if (clean(body.website, 200)) return json({ ok: true })
  const startedAt = Number(body.startedAt)
  if (Number.isFinite(startedAt) && Date.now() - startedAt < 3000) return json({ ok: true })

  const name = clean(body.name, 120)
  const email = clean(body.email, 200)
  const business = clean(body.business, 160)
  const service = clean(body.service, 60)
  const budget = clean(body.budget, 40)
  const timeline = clean(body.timeline, 120)
  const message = clean(body.message, 4000)
  const consent = body.consent === true

  if (!name || !email || !message) return json({ error: 'Please fill in your name, email and project details.' }, 400)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Please enter a valid email address.' }, 400)
  if (!SERVICES.has(service)) return json({ error: 'Please choose a service.' }, 400)
  if (budget && !BUDGETS.has(budget)) return json({ error: 'Please choose a budget.' }, 400)
  if (!consent) return json({ error: 'Please agree to us using your details to reply.' }, 400)

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Business', business || '—'],
    ['Service', service],
    ['Budget', budget || '—'],
    ['Timeline', timeline || '—'],
  ]

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nProject details:\n${message}\n`
  const html = `<table style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;margin-top:16px">${escapeHtml(message)}</p>`

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `New enquiry: ${service} – ${business || name}`,
      text,
      html,
    }),
  })

  if (!response.ok) {
    console.error('Resend error', response.status, await response.text().catch(() => ''))
    return json({ error: 'send_failed' }, 502)
  }

  return json({ ok: true })
}
