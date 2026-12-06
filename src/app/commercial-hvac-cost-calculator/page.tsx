import Link from "next/link";
import { CostCalculator } from "@/components/calculators/cost-calculator";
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
const documentTitle = "Commercial HVAC Cost Calculator (2026 Estimator)";
const metaDescription =
  "Commercial HVAC cost calculator (2026). Estimate packaged rooftop, split, or VRF replacement cost per ton for US light-commercial jobs—planning ranges, not bids.";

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
      disclaimer="These are light-commercial planning estimates from editable per-ton bands. They are not engineered loads, crane quotes, or contractor proposals."
    >
      <CostCalculator
        defaultSystem="commercial-packaged"
        allowedSystems={COMMERCIAL_SYSTEMS}
        defaultTons="10"
        minTons={3}
        maxTons={50}
      />
      <GuideSection paragraphs={guide.paragraphs} heading="How this commercial HVAC estimate works">
        <CostDefaultTable variant="commercial" />
      </GuideSection>
      <PriceFactors
        heading="What affects commercial HVAC cost"
        intro="Commercial HVAC cost calculator searches often mean packaged rooftops or VRF for small commercial buildings. The factors below explain why early budgets need wide spans."
        factors={[
          {
            title: "Equipment type and tonnage",
            body: "RTUs, commercial splits, and VRF use different per-ton bands. Larger tonnage multiplies those bands directly. A 10-ton like-for-like RTU is a different job from a 20-ton VRF with new branch controllers.",
          },
          {
            title: "Curb, distribution, and controls",
            body: "Curb adapters, economizers, and controls packages can dominate extras. The distribution multiplier stands in for major trunk or curb work; fold unusual accessories into the band when you already know they are required.",
          },
          {
            title: "Labor logistics",
            body: "Crane time, after-hours work, and city logistics are why commercial labor often runs above 1.00. This page does not schedule a crane; it only lets you stretch the labor multiplier for budgeting.",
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
          </Link>
          , the{" "}
          <Link href="/ac-replacement-cost-calculator" className="text-pine underline">
            AC replacement cost calculator
          </Link>
          , or the{" "}
          <Link href="/furnace-replacement-cost-calculator" className="text-pine underline">
            furnace replacement cost calculator
          </Link>
          . Keep commercial searches here so the defaults match the building type.
        </p>
      </section>
    </ToolShell>
  );
}
