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

const slug = "heat-pump-cost-calculator";
const documentTitle = "2026 Heat Pump Cost Calculator & Install Estimator";
const metaDescription =
  "2026 heat pump cost calculator for US homes. Estimate ducted heat pump install cost by tons and state/region—prefill from sizing, then request free contractor quotes.";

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
      disclaimer="These are typical 2026 planning estimates for a ducted heat pump. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculatorBoundary defaultSystem="ducted-heat-pump" allowedSystems={["ducted-heat-pump"]} lockSystem defaultTons="3" />
      <CostComparisonTable
        system="ducted-heat-pump"
        caption="Ducted heat pump planning ranges for 1,500 / 2,000 / 2,500 sq ft homes"
      />
      <GuideSection paragraphs={guide.paragraphs} heading="How this heat pump cost estimate works">
        <CostDefaultTable />
      </GuideSection>
      <PriceFactors
        heading="What affects heat pump install cost"
        intro="Heat pump cost searches usually follow a sizing result. Tonnage, climate equipment tier, and regional labor explain most of the span."
        factors={[
          {
            title: "Tons from the sizing screen",
            body: "Prefill this page from the heat pump sizing calculator. A 3-ton suggestion should land on a 3-ton cost screen unless you intentionally change scope.",
          },
          {
            title: "Cold-climate and efficiency steps",
            body: "Use the 1.15 or 1.30 efficiency multipliers for higher-efficiency or cold-climate machines. They are planning steps, not typed HSPF2 values.",
          },
          {
            title: "State / region labor",
            body: "High-cost metros such as California and New York often need 1.25. Midwest markets often sit near 0.90 for the same equipment package.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="hp-cost-next" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="hp-cost-next" className="text-2xl">
          Size first, then price
        </h2>
        <p>
          Start with the{" "}
          <Link href="/heat-pump-size-calculator" className="text-pine underline">
            HVAC sizing calculator
          </Link>
          . For ductless, switch to the{" "}
          <Link href="/mini-split-cost-calculator" className="text-pine underline">
            mini-split cost calculator
          </Link>
          .
        </p>
      </section>
    </ToolShell>
  );
}
