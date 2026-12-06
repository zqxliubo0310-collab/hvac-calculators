import Link from "next/link";

type Factor = { title: string; body: string };

export function PriceFactors({
  heading,
  intro,
  factors,
}: {
  heading: string;
  intro: string;
  factors: readonly Factor[];
}) {
  return (
    <section aria-labelledby="price-factors-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
      <h2 id="price-factors-heading" className="text-2xl">
        {heading}
      </h2>
      <p>{intro}</p>
      <ul className="grid gap-4">
        {factors.map((factor) => (
          <li key={factor.title} className="rounded-xl border bg-card p-4">
            <h3 className="text-lg font-medium">{factor.title}</h3>
            <p className="mt-2 text-[1.05rem] leading-7 text-muted-foreground">{factor.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CostPageLinks() {
  return (
    <section aria-labelledby="cost-matrix-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
      <h2 id="cost-matrix-heading" className="text-2xl">
        Related cost calculators
      </h2>
      <p>
        Keep each search intent on its own page. Use the tool that matches the equipment you are actually pricing, then
        compare sibling ranges before you talk to a contractor.
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        <li>
          <Link href="/hvac-replacement-cost-calculator" className="text-pine underline">
            HVAC replacement cost calculator
          </Link>
          <span className="block text-sm text-muted-foreground">Full residential system menu</span>
        </li>
        <li>
          <Link href="/ac-replacement-cost-calculator" className="text-pine underline">
            AC replacement cost calculator
          </Link>
          <span className="block text-sm text-muted-foreground">Central air conditioner only</span>
        </li>
        <li>
          <Link href="/furnace-replacement-cost-calculator" className="text-pine underline">
            Furnace replacement cost calculator
          </Link>
          <span className="block text-sm text-muted-foreground">Gas furnace only</span>
        </li>
        <li>
          <Link href="/heat-pump-cost-calculator" className="text-pine underline">
            Heat pump cost calculator
          </Link>
          <span className="block text-sm text-muted-foreground">Ducted heat pump install</span>
        </li>
        <li>
          <Link href="/mini-split-cost-calculator" className="text-pine underline">
            Mini-split cost calculator
          </Link>
          <span className="block text-sm text-muted-foreground">Ductless by zone count</span>
        </li>
        <li>
          <Link href="/commercial-hvac-cost-calculator" className="text-pine underline">
            Commercial HVAC cost calculator
          </Link>
          <span className="block text-sm text-muted-foreground">RTU, commercial split, VRF</span>
        </li>
      </ul>
    </section>
  );
}
