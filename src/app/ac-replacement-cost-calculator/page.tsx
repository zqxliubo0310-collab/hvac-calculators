import Link from "next/link";
import { CostCalculator } from "@/components/calculators/cost-calculator";
import { GuideSection } from "@/components/guide-section";
import { CostPageLinks, PriceFactors } from "@/components/price-factors";
import { CostDefaultTable } from "@/components/reference-tables";
import { ToolShell } from "@/components/tool-shell";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { getTool } from "@/lib/tools";

const slug = "ac-replacement-cost-calculator";
const documentTitle = "AC Replacement Cost Calculator (2026 Estimator)";
const metaDescription =
  "AC replacement cost estimator for US homes (2026). Plan a new central air conditioner by tonnage, efficiency, ducts, and labor—then request contractor quotes.";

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
      disclaimer="These are typical planning estimates for a central air conditioner only. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculator defaultSystem="central-ac" allowedSystems={["central-ac"]} lockSystem defaultTons="3" />
      <GuideSection paragraphs={guide.paragraphs} heading="How this AC cost estimate works">
        <CostDefaultTable variant="ac" />
      </GuideSection>
      <PriceFactors
        heading="What drives central AC replacement cost"
        intro="Homeowners searching for an AC replacement cost estimator usually need cooling-only scope. These factors explain the width of the planning band before you talk to a contractor."
        factors={[
          {
            title: "Tonnage from home size",
            body: "Most US houses land between about 2 and 5 tons. Floor area, climate, insulation, and glass all matter. Use the heat pump sizing calculator’s cooling result as a screen, then price that tonnage here.",
          },
          {
            title: "SEER2 and brand tier",
            body: "Higher SEER2 equipment usually costs more up front. This page uses 1.00 / 1.15 / 1.30 planning multipliers instead of typing a SEER2 number. Carrier, Trane, and other premium lines often sit higher in the same band than value brands.",
          },
          {
            title: "Ducts and labor",
            body: "Reusing ducts keeps the multiplier at 1.00. Trunk repairs or replacements stretch the total. Regional labor is a separate multiplier you set—there is no ZIP price table on this site.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="ac-next-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="ac-next-heading" className="text-2xl">
          Next steps after the AC range
        </h2>
        <p>
          If the furnace is also aging, compare a combined scope on the{" "}
          <Link href="/hvac-replacement-cost-calculator" className="text-pine underline">
            HVAC replacement cost calculator
          </Link>
          . For furnace-only work, open the{" "}
          <Link href="/furnace-replacement-cost-calculator" className="text-pine underline">
            furnace replacement cost calculator
          </Link>
          . Size the cooling load first with the{" "}
          <Link href="/heat-pump-size-calculator" className="text-pine underline">
            HVAC sizing calculator
          </Link>
          .
        </p>
      </section>
    </ToolShell>
  );
}
