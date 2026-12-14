import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    q: 'Is Upsow available yet?',
    a: 'Not publicly. We’re building the platform and working with a small group of businesses in Chennai before a wider launch. You can request early access below.',
  },
  {
    q: 'Does Upsow lend money?',
    a: 'No. Upsow is a technology platform. Credit will come from RBI-registered banks and NBFCs that partner with us, and each lender makes its own decision on every application.',
  },
  {
    q: 'Who will be able to sign up?',
    a: 'Registered Indian businesses that buy from or sell to other businesses, such as manufacturers, distributors, wholesalers and retailers. Each lender will set its own eligibility rules.',
  },
  {
    q: 'What will it cost?',
    a: 'Pricing depends on our lending partners and hasn’t been finalised. You’ll see the interest, fees and repayment date for every order before you agree to it.',
  },
  {
    q: 'What documents will I need?',
    a: 'Most likely your GST registration, business KYC and recent bank statements. We’ll confirm the exact list when you join.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-border"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2
          id="faq-heading"
          className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-4xl"
        >
          Common questions
        </h2>
        <Accordion>
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q} className="border-border">
              <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline md:text-lg">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
