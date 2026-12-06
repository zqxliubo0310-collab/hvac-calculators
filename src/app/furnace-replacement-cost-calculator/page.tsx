import Link from "next/link";
import { CostCalculatorBoundary } from "@/components/calculators/cost-calculator-lazy";
import { FurnaceComparisonTable } from "@/components/furnace-comparison-table";
import { GuideSection } from "@/components/guide-section";
import { CostPageLinks, PriceFactors } from "@/components/price-factors";
import { CostDefaultTable } from "@/components/reference-tables";
import { ToolShell } from "@/components/tool-shell";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { getTool } from "@/lib/tools";

const slug = "furnace-replacement-cost-calculator";
const documentTitle = "2026 Furnace Replacement Cost Calculator";
const metaDescription =
  "2026 furnace replacement cost calculator for US homes. Plan a standard or condensing gas furnace with state/region multipliers, then request free contractor quotes.";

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
      disclaimer="These are typical 2026 planning estimates for a gas furnace only. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculatorBoundary defaultSystem="gas-furnace" allowedSystems={["gas-furnace"]} lockSystem />
      <FurnaceComparisonTable />
      <GuideSection paragraphs={guide.paragraphs} heading="How this furnace cost estimate works">
        <CostDefaultTable variant="furnace" />
      </GuideSection>
      <PriceFactors
        heading="What affects furnace replacement cost"
        intro="Furnace searches are usually about AFUE, venting, and whether cooling should be replaced in the same visit. Regional labor still moves the total."
        factors={[
          {
            title: "Standard vs condensing AFUE",
            body: "Standard furnaces near 80% AFUE use the lower flat band. Condensing furnaces near 95% AFUE or higher use the higher band and need PVC venting plus condensate handling.",
          },
          {
            title: "Brand and warranty",
            body: "Longer heat-exchanger warranties and premium brands usually push toward the top of a band. Edit the band when you already know the model family.",
          },
          {
            title: "State / region labor",
            body: "Use Midwest near 0.90 and California/New York near 1.25 as planning starts. The quote form appears after your free range if you want local bids.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="furnace-next-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="furnace-next-heading" className="text-2xl">
          Pairing a furnace with cooling
        </h2>
        <p>
          Price cooling on the{" "}
          <Link href="/ac-replacement-cost-calculator" className="text-pine underline">
            AC replacement cost calculator
          </Link>{" "}
          or a heat pump on the{" "}
          <Link href="/heat-pump-cost-calculator" className="text-pine underline">
            heat pump cost calculator
          </Link>
          .
        </p>
      </section>
    </ToolShell>
  );
}
