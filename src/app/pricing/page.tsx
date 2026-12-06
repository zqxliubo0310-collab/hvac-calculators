import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { checkoutConfig } from "@/config/checkout";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { cn } from "@/lib/utils";

export async function generateMetadata() {
  return pageMetadata({
    title: "Pricing",
    description: `${checkoutConfig.productName}: ${checkoutConfig.billingSummary} Screening calculators on ${siteConfig.name} stay free.`,
    path: "/pricing",
    siteUrl: await getSiteUrl(),
  });
}

export default function PricingPage() {
  const checkoutHref = checkoutConfig.checkoutUrl;

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-pine">
          Home
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">Pricing</span>
      </nav>
      <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">Pricing</h1>
      <p className="mt-4 text-lg leading-8">
        The screening calculators on {siteConfig.name} are free to use. An optional monthly subscription is available
        through Waffo’s hosted checkout if you want the paid plan.
      </p>

      <section className="mt-10 rounded-2xl border bg-card p-6 sm:p-8">
        <p className="font-mono text-xs tracking-[0.16em] text-pine uppercase">Live subscription</p>
        <h2 className="mt-2 font-heading text-3xl">{checkoutConfig.productName}</h2>
        <p className="mt-4 text-4xl font-medium">
          {checkoutConfig.priceLabel}
          <span className="text-lg font-normal text-muted-foreground"> USD / month</span>
        </p>
        <ul className="mt-6 space-y-3 text-[1.05rem] leading-7">
          <li>Billed monthly in USD through Waffo’s hosted checkout.</li>
          <li>Auto-renews each month until you cancel in the checkout provider’s flow.</li>
          <li>No free trial.</li>
          <li>Does not lock or replace the free calculators on this site.</li>
        </ul>
        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants(), "mt-8 inline-flex h-11 px-5")}
        >
          Continue to Waffo checkout
        </a>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          You will leave this site to complete payment on pancake.waffo.ai. Buyer terms shown on that page are from
          Waffo.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[1.05rem] leading-7">
        <h2 className="text-2xl">What stays free</h2>
        <p>
          Heat pump, mini-split, airflow, duct, water heater, and replacement-cost screens remain available without
          paying. The deferred contractor quote form on cost pages is separate from this subscription and is not a paid
          membership gate.
        </p>
        <p>
          This page does not add paywalled calculations, contractor entitlements, or an on-site membership account. If
          you only need a planning range or a size screen, use the{" "}
          <Link href="/" className="text-pine underline">
            calculators
          </Link>{" "}
          as usual.
        </p>
      </section>
    </article>
  );
}
