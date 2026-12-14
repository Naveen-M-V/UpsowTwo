'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'

const ROLES = [
  'Buying stock',
  'Selling to businesses',
  'Lending',
] as const

const fieldClassName =
  'w-full rounded-lg border border-foreground/15 bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors outline-none focus:border-foreground focus:ring-2 focus:ring-foreground/10 disabled:opacity-50'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<string>(ROLES[0])
  const [details, setDetails] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  )
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, details }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        error?: string
      }

      if (!response.ok) {
        setStatus('error')
        setErrorMessage(
          data.error || 'Something went wrong. Please try again.',
        )
        return
      }

      setStatus('success')
      setName('')
      setEmail('')
      setDetails('')
    } catch {
      setStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex max-w-xl flex-col gap-5">
          <h2
            id="contact-heading"
            className="font-display text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:text-5xl"
          >
            Help us build it
          </h2>
          <p className="text-lg leading-relaxed font-normal text-pretty text-muted-foreground md:text-[20px]">
            We&apos;re choosing our first businesses now. Tell us what you buy
            or sell, roughly how much each month, and the payment terms you
            work with today. We reply to every email.
          </p>
          <p className="text-sm text-muted-foreground">
            Or write to{' '}
            <a
              href="mailto:admin@upsow.in"
              className="font-medium text-foreground underline underline-offset-4"
            >
              admin@upsow.in
            </a>
          </p>
        </div>

        <div className="w-full max-w-md rounded-xl border border-foreground/15 bg-background p-6 md:p-7">
          {status === 'success' ? (
            <div className="flex flex-col items-start gap-4 py-4">
              <h3 className="font-display text-2xl font-semibold tracking-tight">
                Request received
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Thanks for reaching out. We&apos;ll review your details and get
                back to you soon.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setStatus('idle')}
              >
                Send another request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="early-access-name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="early-access-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name or business"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={status === 'submitting'}
                  className={fieldClassName}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="early-access-email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="early-access-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={status === 'submitting'}
                  className={fieldClassName}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-medium">I&apos;m interested in</span>
                <div className="grid grid-cols-3 gap-2">
                  {ROLES.map((option) => {
                    const selected = role === option
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setRole(option)}
                        disabled={status === 'submitting'}
                        aria-pressed={selected}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                          selected
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-foreground/15 text-muted-foreground hover:border-foreground/40 hover:text-foreground'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="early-access-details" className="text-sm font-medium">
                  About your trade
                </label>
                <textarea
                  id="early-access-details"
                  name="details"
                  required
                  rows={3}
                  placeholder="What you buy or sell, monthly volume, and current payment terms..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  disabled={status === 'submitting'}
                  className={fieldClassName}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="text-sm text-destructive">
                  {errorMessage}
                </p>
              )}

              <Button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-1 h-11 w-full text-base"
              >
                {status === 'submitting' ? 'Sending...' : 'Request early access'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
