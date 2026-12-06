import Link from "next/link";
import { CostCalculatorBoundary } from "@/components/calculators/cost-calculator-lazy";
import { CostComparisonTable } from "@/components/cost-comparison-table";
import { GuideSection } from "@/components/guide-section";
import { CostPageLinks, PriceFactors } from "@/components/price-factors";
import { CostDefaultTable } from "@/components/reference-tables";
import { ToolShell } from "@/components/tool-shell";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { getTool } from "@/lib/tools";

const slug = "hvac-replacement-cost-calculator";
const documentTitle = "2026 HVAC Replacement Cost Calculator & Estimator";
const metaDescription =
  "Free 2026 HVAC replacement cost calculator for US homes. Estimate new system cost by equipment, tons, and state/region—then request free contractor quotes for your ZIP.";

export async function generateMetadata() {
  const tool = getTool(slug)!;
  return pageMetadata({
    title: { absolute: documentTitle },
    description: metaDescription,
    path: tool.href,
    siteUrl: await getSiteUrl(),
  });
}

export default async function Page() {
  const tool = getTool(slug)!;
  const guide = guides[slug];
  return (
    <ToolShell
      slug={tool.slug}
      href={tool.href}
      title={tool.title}
      description={tool.description}
      siteUrl={await getSiteUrl()}
      faqs={guide.faqs}
      jobType={tool.jobType}
      showLead={false}
      disclaimer="These are typical 2026 planning estimates from the bands in the form. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculatorBoundary defaultSystem="ducted-heat-pump" />
      <CostComparisonTable
        system="central-ac"
        caption="Central air conditioner planning ranges by typical home size (2 / 3 / 4 tons)"
      />
      <GuideSection paragraphs={guide.paragraphs}>
        <CostDefaultTable />
      </GuideSection>
      <PriceFactors
        heading="What affects HVAC replacement cost"
        intro="Search Console already sends homeowners here for HVAC pricing and new system cost questions. The knobs below explain why two honest bids can sit far apart inside the same planning span."
        factors={[
          {
            title: "Brand and equipment tier",
            body: "Carrier, Trane, Lennox, Goodman, Rheem, and similar lines are not separate rows here. Premium nameplates, communicating controls, and longer warranties usually land toward the high end of a band. Builder-grade equipment with a shorter warranty sits lower.",
          },
          {
            title: "Home size and tonnage",
            body: "Square footage drives load, and load drives tons for air conditioners and heat pumps. A larger house needs more tons, which multiplies the per-ton band. Screen size on the heat pump sizing calculator before you lock a budget.",
          },
          {
            title: "SEER2 and efficiency steps",
            body: "The calculator’s 1.00 / 1.15 / 1.30 efficiency multipliers are planning steps, not typed SEER2 ratings. Furnace efficiency is chosen by picking the standard or condensing band.",
          },
          {
            title: "State and regional labor",
            body: "California, New York, and other high-cost metros often need a 1.25 region multiplier. Many Midwest markets sit near 0.90. The ZIP on the quote form routes a request—it does not look up a city price table.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="near-me-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="near-me-heading" className="text-2xl">
          Cost of AC replacement, and “near me”
        </h2>
        <p>
          Choose “Central air conditioner” here, or open the{" "}
          <Link href="/ac-replacement-cost-calculator" className="text-pine underline">
            AC replacement cost calculator
          </Link>{" "}
          when you only want cooling. For a ducted heat pump, use the{" "}
          <Link href="/heat-pump-cost-calculator" className="text-pine underline">
            heat pump cost calculator
          </Link>
          . For ductless, use the{" "}
          <Link href="/mini-split-cost-calculator" className="text-pine underline">
            mini-split cost calculator
          </Link>
          . Light-commercial rooftops belong on the{" "}
          <Link href="/commercial-hvac-cost-calculator" className="text-pine underline">
            commercial HVAC cost calculator
          </Link>
          .
        </p>
        <p>
          Size the job before you price it with the{" "}
          <Link href="/heat-pump-size-calculator" className="text-pine underline">
            HVAC sizing calculator
          </Link>
          . The quote form appears after your free planning range if you want formal contractor bids for your ZIP.
        </p>
      </section>
    </ToolShell>
  );
}
