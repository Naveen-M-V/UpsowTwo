import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const offers = [
  {
    title: 'Borrowers you can check',
    body: 'Businesses come with GST, KYC and bank details, plus the invoices behind each request.',
  },
  {
    title: 'Credit tied to a real sale',
    body: 'Each drawdown matches a specific order between two businesses, with a short, defined term.',
  },
  {
    title: 'Your rules, your decision',
    body: 'You set the eligibility, limits and pricing. Upsow handles onboarding, the order flow and repayment tracking.',
  },
]

export function Lenders() {
  return (
    <section
      id="lenders"
      aria-labelledby="lenders-heading"
      className="bg-ink text-ink-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col items-start gap-6">
          <h2
            id="lenders-heading"
            className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-4xl"
          >
            We&apos;re looking for our first lending partners
          </h2>
          <p className="text-lg leading-relaxed font-normal text-ink-foreground/75 md:text-[20px]">
            Upsow doesn&apos;t lend its own money. We&apos;re talking to
            RBI-registered banks and NBFCs that want to reach small and
            mid-sized businesses through short-term trade credit.
          </p>
          <a
            href="mailto:admin@upsow.in?subject=Lending%20partnership%20with%20Upsow"
            className={cn(
              buttonVariants(),
              'h-12 bg-ink-foreground px-6 text-base text-ink hover:bg-ink-foreground/90',
            )}
          >
            Talk to us about partnering
          </a>
        </div>

        <dl className="flex flex-col border-t border-ink-foreground/20">
          {offers.map((o) => (
            <div
              key={o.title}
              className="flex flex-col gap-2 border-b border-ink-foreground/20 py-6 md:flex-row md:gap-8"
            >
              <dt className="text-[15px] font-semibold md:w-56 md:shrink-0">{o.title}</dt>
              <dd className="text-base leading-relaxed text-ink-foreground/75">
                {o.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
