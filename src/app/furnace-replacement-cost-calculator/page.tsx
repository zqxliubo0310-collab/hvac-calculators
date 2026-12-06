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

const slug = "furnace-replacement-cost-calculator";
const documentTitle = "Furnace Replacement Cost Calculator (2026)";
const metaDescription =
  "Furnace replacement cost calculator for US homes (2026). Plan a standard or condensing gas furnace with editable duct, labor, permit, and electrical bands.";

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
      disclaimer="These are typical planning estimates for a gas furnace only. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculator defaultSystem="gas-furnace" allowedSystems={["gas-furnace"]} lockSystem />
      <GuideSection paragraphs={guide.paragraphs} heading="How this furnace cost estimate works">
        <CostDefaultTable variant="furnace" />
      </GuideSection>
      <PriceFactors
        heading="What affects furnace replacement cost"
        intro="Furnace searches are usually about AFUE, venting, and whether the air conditioner should be replaced in the same visit. These factors keep the planning conversation honest."
        factors={[
          {
            title: "Standard vs condensing AFUE",
            body: "Standard furnaces near 80% AFUE use the lower flat band. Condensing furnaces near 95% AFUE or higher use the higher band and need PVC venting plus condensate handling. That scope difference is why the bands do not overlap completely.",
          },
          {
            title: "Brand, warranty, and heat exchanger",
            body: "Longer heat-exchanger warranties and premium brands such as Carrier or Trane usually push toward the top of a band. A short-warranty builder swap sits lower. Edit the band when you already know the model family.",
          },
          {
            title: "Ducts, venting, and regional labor",
            body: "Reused ducts keep costs down. Trunk work, difficult venting, or a tight mechanical room stretches the job. Set the labor multiplier for your metro instead of trusting a national average that this site does not invent.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="furnace-next-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="furnace-next-heading" className="text-2xl">
          Pairing a furnace with cooling
        </h2>
        <p>
          Price cooling alone on the{" "}
          <Link href="/ac-replacement-cost-calculator" className="text-pine underline">
            AC replacement cost calculator
          </Link>
          , or price a matched system on the{" "}
          <Link href="/hvac-replacement-cost-calculator" className="text-pine underline">
            HVAC replacement cost calculator
          </Link>
          . Commercial buildings should use the{" "}
          <Link href="/commercial-hvac-cost-calculator" className="text-pine underline">
            commercial HVAC cost calculator
          </Link>{" "}
          instead of these residential bands.
        </p>
      </section>
    </ToolShell>
  );
}
