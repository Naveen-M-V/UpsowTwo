const sides = [
  {
    title: 'If you buy from suppliers',
    body: 'Most small businesses either pay upfront and run short of cash, or negotiate informal credit that depends on the relationship. Upsow gives you a proper credit limit you can use with any supplier on the platform.',
    points: [
      'Pay in 15, 30, or 45 days, depending on what the lender offers',
      'One limit across suppliers, instead of separate arrangements',
      'Every due date and invoice visible in one place',
    ],
  },
  {
    title: 'If you sell to other businesses',
    body: 'Giving customers time to pay usually means waiting months for your own money. With Upsow, your customer still gets terms, but the lender pays you once the goods are delivered.',
    points: [
      'Paid on delivery, not after 60 or 90 days',
      'The lender carries the repayment risk on approved orders',
      'Less time spent chasing payments',
    ],
  },
]

export function Businesses() {
  return (
    <section id="businesses" aria-labelledby="businesses-heading">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
        <h2
          id="businesses-heading"
          className="max-w-2xl font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-4xl"
        >
          Working capital for both sides of a sale
        </h2>

        <div className="grid gap-14 md:grid-cols-2 md:gap-16">
          {sides.map((s) => (
            <article key={s.title} className="flex flex-col gap-5">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {s.body}
              </p>
              <ul className="flex flex-col border-t border-border">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="border-b border-border py-3 text-base leading-relaxed"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
