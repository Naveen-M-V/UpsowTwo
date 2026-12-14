import { Logo } from './logo'

const links = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Businesses', href: '#businesses' },
  { label: 'Lenders', href: '#lenders' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <Logo />
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
          <p className="max-w-3xl">
            Upsow is a technology platform and does not lend money. Credit
            offered through Upsow will be provided by RBI-registered banks and
            NBFCs and is subject to their own assessment and terms.
          </p>
          <div className="flex flex-col justify-between gap-2 md:flex-row">
            <p>&copy; 2026 Upsow. Chennai, India.</p>
            <a href="mailto:admin@upsow.in" className="hover:text-foreground">
              admin@upsow.in
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
