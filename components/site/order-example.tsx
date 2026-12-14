const rows = [
  {
    day: 'Day 0',
    title: 'The order',
    body: 'A hardware retailer orders ₹5,00,000 of cement from a distributor and picks 60-day terms at checkout.',
    money: 'No cash changes hands yet',
  },
  {
    day: 'Day 0',
    title: 'The check',
    body: 'The lending partner checks the order against the retailer’s approved credit limit and the invoice details.',
    money: 'Approved within the limit',
  },
  {
    day: 'Day 1',
    title: 'Delivery',
    body: 'The cement arrives. The distributor is paid the invoice amount, minus an agreed discount, straight away.',
    money: 'Lender pays the distributor',
  },
  {
    day: 'Day 15',
    title: 'Repayment',
    body: 'The retailer repays the lender. A clean repayment record makes the next order easier to approve.',
    money: 'Retailer repays the lender',
  },
]

export function OrderExample() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="example-heading"
      className="border-y border-border bg-card"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="flex flex-col gap-4">
          <h2
            id="example-heading"
            className="font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-4xl"
          >
            One order, from checkout to repayment
          </h2>
          <p className="text-lg leading-relaxed font-normal text-muted-foreground md:text-[20px]">
            This example shows how a single order would work on Upsow. The
            business names and amounts are made up for illustration.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <table className="w-full text-left">
            <caption className="sr-only">
              Example timeline of a ₹5,00,000 order on 60-day credit terms
            </caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">When</th>
                <th scope="col">What happens</th>
                <th scope="col">Money</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.title}
                  className="flex flex-col gap-2 border-t border-border py-6 md:table-row md:py-0"
                >
                  <th
                    scope="row"
                    className="align-top text-sm font-semibold text-primary tabular-nums md:w-24 md:py-6"
                  >
                    {r.day}
                  </th>
                  <td className="align-top md:py-6 md:pr-8">
                    <p className="font-semibold">{r.title}</p>
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      {r.body}
                    </p>
                  </td>
                  <td className="align-top text-sm text-muted-foreground md:w-52 md:py-6 md:text-right">
                    {r.money}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
            Actual credit limits, terms, interest and fees will be set by each
            lending partner and shown to you before you accept.
          </p>
        </div>
      </div>
    </section>
  )
}
