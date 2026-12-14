import { NextResponse } from 'next/server'
import { Resend } from 'resend'

interface EarlyAccessPayload {
  name?: string
  email?: string
  role?: string
  details?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Email service is not configured (missing RESEND_API_KEY).' },
      { status: 500 },
    )
  }

  let body: EarlyAccessPayload
  try {
    body = (await request.json()) as EarlyAccessPayload
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const name = body.name?.trim() ?? ''
  const email = body.email?.trim() ?? ''
  const role = body.role?.trim() ?? 'Not specified'
  const details = body.details?.trim() ?? ''

  if (!name) {
    return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 },
    )
  }
  if (!details) {
    return NextResponse.json(
      { error: 'Please tell us a bit about your business.' },
      { status: 400 },
    )
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'admin@upsow.in'
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Upsow <onboarding@resend.dev>'

  const resend = new Resend(apiKey)

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    replyTo: email,
    subject: `Early access request from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Role: ${role}`,
      '',
      'Business details:',
      details,
    ].join('\n'),
    html: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
        <h2 style="margin: 0 0 16px;">New early access request</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin: 4px 0;"><strong>Role:</strong> ${escapeHtml(role)}</p>
        <p style="margin: 16px 0 4px;"><strong>Business details:</strong></p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(details)}</p>
      </div>
    `,
  })

  if (error) {
    console.error('Resend error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to send email.' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true, id: data?.id })
}
