import Link from "next/link";
import { CostCalculatorBoundary } from "@/components/calculators/cost-calculator-lazy";
import { CostComparisonTable } from "@/components/cost-comparison-table";
import { GuideSection } from "@/components/guide-section";
import { CostPageLinks, PriceFactors } from "@/components/price-factors";
import { CostDefaultTable } from "@/components/reference-tables";
import { ToolShell } from "@/components/tool-shell";
import { guides } from "@/content/guides";
import { COMMERCIAL_SYSTEMS } from "@/lib/calc/replacement-cost";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { getTool } from "@/lib/tools";

const slug = "commercial-hvac-cost-calculator";
const documentTitle = "2026 Commercial HVAC Cost Calculator & Estimator";
const metaDescription =
  "2026 commercial HVAC cost calculator for US light-commercial jobs. Estimate packaged rooftop, split, or VRF cost by ton and region—then request contractor quotes.";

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
      disclaimer="These are light-commercial 2026 planning estimates from editable per-ton bands. They are not engineered loads, crane quotes, or contractor proposals."
    >
      <CostCalculatorBoundary
        defaultSystem="commercial-packaged"
        allowedSystems={COMMERCIAL_SYSTEMS}
        defaultTons="10"
        minTons={3}
        maxTons={50}
      />
      <CostComparisonTable
        system="commercial-packaged"
        caption="Packaged RTU planning ranges shown at 2 / 3 / 4 tons for snippet structure; use larger tonnage in the calculator for real commercial jobs"
      />
      <GuideSection paragraphs={guide.paragraphs} heading="How this commercial HVAC estimate works">
        <CostDefaultTable variant="commercial" />
      </GuideSection>
      <PriceFactors
        heading="What affects commercial HVAC cost"
        intro="Commercial HVAC cost calculator searches often mean packaged rooftops or VRF. Region, tonnage, and curb work explain wide early budgets."
        factors={[
          {
            title: "Equipment type and tonnage",
            body: "RTUs, commercial splits, and VRF use different per-ton bands. A 10-ton like-for-like RTU is a different job from a 20-ton VRF.",
          },
          {
            title: "Curb, distribution, and controls",
            body: "Curb adapters, economizers, and controls packages can dominate extras. Fold unusual accessories into the band when you know they are required.",
          },
          {
            title: "Regional labor logistics",
            body: "Union markets, night work, and city logistics often need region multipliers above 1.00. The quote form appears after your free planning range.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="commercial-vs-res-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="commercial-vs-res-heading" className="text-2xl">
          Residential vs commercial scopes
        </h2>
        <p>
          Houses belong on the{" "}
          <Link href="/hvac-replacement-cost-calculator" className="text-pine underline">
            HVAC replacement cost calculator
          </Link>{" "}
          or the dedicated AC, furnace, heat pump, and mini-split cost pages.
        </p>
      </section>
    </ToolShell>
  );
}
