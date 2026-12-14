import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { OrderExample } from '@/components/site/order-example'
import { Businesses } from '@/components/site/businesses'
import { Lenders } from '@/components/site/lenders'
import { Faq } from '@/components/site/faq'
import { Contact } from '@/components/site/contact'
import { SiteFooter } from '@/components/site/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <OrderExample />
        <Businesses />
        <Lenders />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
