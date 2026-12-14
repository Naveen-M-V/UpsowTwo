import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const paths = [
  {
    href: '#businesses',
    who: 'Buying stock',
    line: 'Take 15 to 30 days to pay your suppliers.',
  },
  {
    href: '#businesses',
    who: 'Selling to businesses',
    line: 'Offer credit terms and get paid on delivery.',
  },
  {
    href: '#lenders',
    who: 'Lending',
    line: 'Fund short-term credit tied to real invoices.',
  },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-5 pt-16 pb-16 md:px-8 md:pt-28 md:pb-20">
        <div className="flex max-w-3xl flex-col items-start gap-7">
          <h1
            id="hero-heading"
            className="font-display text-5xl leading-[1.1] font-bold tracking-tight text-balance md:text-[70px]"
          >
            Credit infrastructure for B2B trade.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed font-normal text-pretty text-muted-foreground md:text-[20px]">
            Upsow is building a credit platform for B2B trade in India. Buyers
            get time to pay, sellers receive the invoice amount on delivery,
            and a regulated lending partner covers the period in between.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className={cn(buttonVariants(), 'h-12 px-6 text-base')}
            >
              Request early access
            </a>
            <a
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                'h-12 px-4 text-base underline-offset-4 hover:bg-transparent hover:underline',
              )}
            >
              See an example order
            </a>
          </div>
        </div>

        <ul className="grid border-t border-foreground/15 md:grid-cols-3">
          {paths.map((p) => (
            <li
              key={p.who}
              className="border-b border-foreground/15 md:border-b-0 md:not-last:border-r"
            >
              <a
                href={p.href}
                className="group flex flex-col gap-1 py-6 md:px-6 md:first:pl-0"
              >
                <span className="text-sm font-semibold">{p.who}</span>
                <span className="text-base leading-relaxed text-muted-foreground group-hover:text-foreground">
                  {p.line}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
