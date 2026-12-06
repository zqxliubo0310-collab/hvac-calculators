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

const slug = "ac-replacement-cost-calculator";
const documentTitle = "2026 AC Replacement Cost Calculator & Estimator";
const metaDescription =
  "2026 AC replacement cost estimator for US homes. Plan a new central air conditioner by tonnage and state/region—then request free contractor quotes for your ZIP.";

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
      disclaimer="These are typical 2026 planning estimates for a central air conditioner only. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculatorBoundary defaultSystem="central-ac" allowedSystems={["central-ac"]} lockSystem defaultTons="3" />
      <CostComparisonTable system="central-ac" caption="Central AC planning ranges for 1,500 / 2,000 / 2,500 sq ft homes" />
      <GuideSection paragraphs={guide.paragraphs} heading="How this AC cost estimate works">
        <CostDefaultTable variant="ac" />
      </GuideSection>
      <PriceFactors
        heading="What drives central AC replacement cost"
        intro="Homeowners searching for an AC replacement cost estimator usually need cooling-only scope. Regional labor and tonnage explain most of the width."
        factors={[
          {
            title: "Tonnage from home size",
            body: "Most US houses land between about 2 and 5 tons. Use the heat pump sizing calculator’s cooling result as a screen, then price that tonnage here—or arrive from sizing with a tons query.",
          },
          {
            title: "SEER2, brand, and region",
            body: "Higher SEER2 equipment usually costs more up front. California and New York metros often need the 1.25 region multiplier even for the same condenser.",
          },
          {
            title: "Ducts and labor",
            body: "Reusing ducts keeps the multiplier at 1.00. Trunk repairs stretch the total. Stack labor with state/region when you already know your metro runs hot.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="ac-next-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="ac-next-heading" className="text-2xl">
          Next steps after the AC range
        </h2>
        <p>
          Compare a heat pump on the{" "}
          <Link href="/heat-pump-cost-calculator" className="text-pine underline">
            heat pump cost calculator
          </Link>{" "}
          or a full system on the{" "}
          <Link href="/hvac-replacement-cost-calculator" className="text-pine underline">
            HVAC replacement cost calculator
          </Link>
          . Size cooling first with the{" "}
          <Link href="/heat-pump-size-calculator" className="text-pine underline">
            HVAC sizing calculator
          </Link>
          .
        </p>
      </section>
    </ToolShell>
  );
}
