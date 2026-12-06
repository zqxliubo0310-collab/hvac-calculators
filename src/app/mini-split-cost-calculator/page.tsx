import Link from "next/link";
import { CostCalculatorBoundary } from "@/components/calculators/cost-calculator-lazy";
import { GuideSection } from "@/components/guide-section";
import { CostPageLinks, PriceFactors } from "@/components/price-factors";
import { CostDefaultTable } from "@/components/reference-tables";
import { ToolShell } from "@/components/tool-shell";
import { guides } from "@/content/guides";
import { COST_DEFAULTS, estimateReplacementCost, splitPlanningTotal } from "@/lib/calc/replacement-cost";
import { formatMoney } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site-url";
import { getTool } from "@/lib/tools";

const slug = "mini-split-cost-calculator";
const documentTitle = "2026 Mini-Split Cost Calculator & Install Estimator";
const metaDescription =
  "2026 mini-split cost calculator for US homes. Estimate ductless install cost by zone count and state/region—then request free contractor quotes for your ZIP.";

export async function generateMetadata() {
  const tool = getTool(slug)!;
  return pageMetadata({
    title: { absolute: documentTitle },
    description: metaDescription,
    path: tool.href,
    siteUrl: await getSiteUrl(),
  });
}

function MiniSplitComparisonTable() {
  const rows = [1, 2, 3].map((zones) => {
    const result = estimateReplacementCost({
      system: "ductless",
      tons: 1,
      zones,
      furnace: "standard",
      centralAcPerTon: COST_DEFAULTS.centralAcPerTon,
      furnaceStandard: COST_DEFAULTS.furnaceStandard,
      furnaceCondensing: COST_DEFAULTS.furnaceCondensing,
      heatPumpPerTon: COST_DEFAULTS.heatPumpPerTon,
      miniSplitFirst: COST_DEFAULTS.miniSplitFirst,
      miniSplitAdded: COST_DEFAULTS.miniSplitAdded,
      commercialPackagedPerTon: COST_DEFAULTS.commercialPackagedPerTon,
      commercialSplitPerTon: COST_DEFAULTS.commercialSplitPerTon,
      commercialVrfPerTon: COST_DEFAULTS.commercialVrfPerTon,
      efficiencyMultiplier: 1,
      ductMultiplier: 1,
      laborMultiplier: 1,
      regionMultiplier: 1,
      includePermit: false,
      permit: COST_DEFAULTS.permit,
      includeElectrical: false,
      electrical: COST_DEFAULTS.electrical,
    });
    const split = splitPlanningTotal({ low: result.low, high: result.high });
    return { zones, ...split };
  });

  return (
    <section aria-labelledby="mini-comparison-heading" className="mt-12 max-w-4xl">
      <h2 id="mini-comparison-heading" className="text-2xl">
        2026 mini-split planning ranges by zone count
      </h2>
      <p className="mt-3 max-w-3xl text-[1.05rem] leading-7 text-muted-foreground">
        Defaults below use the first-zone and added-zone bands with efficiency 1.00, labor 1.00, and the US baseline
        region. Equipment vs labor is a 55% / 45% split of the same total.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <caption className="border-b bg-muted px-3 py-2 text-left font-medium">
            Ductless mini-split install planning bands
          </caption>
          <thead>
            <tr>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Indoor units
              </th>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Equipment range
              </th>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Labor / install range
              </th>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Total planning range
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.zones} className="border-t">
                <td className="px-3 py-2 align-top">
                  {row.zones} zone{row.zones === 1 ? "" : "s"}
                </td>
                <td className="px-3 py-2 align-top">
                  {formatMoney(row.equipment.low)} – {formatMoney(row.equipment.high)}
                </td>
                <td className="px-3 py-2 align-top">
                  {formatMoney(row.labor.low)} – {formatMoney(row.labor.high)}
                </td>
                <td className="px-3 py-2 align-top font-medium">
                  {formatMoney(row.total.low)} – {formatMoney(row.total.high)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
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
      disclaimer="These are typical 2026 planning estimates for ductless mini-splits. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculatorBoundary defaultSystem="ductless" allowedSystems={["ductless"]} lockSystem defaultZones="2" />
      <MiniSplitComparisonTable />
      <GuideSection paragraphs={guide.paragraphs} heading="How this mini-split cost estimate works">
        <CostDefaultTable />
      </GuideSection>
      <PriceFactors
        heading="What affects mini-split install cost"
        intro="Zone count, line-set difficulty, brand, and regional labor move ductless bids more than a single national average ever could."
        factors={[
          {
            title: "Number of indoor units",
            body: "Each added head adds the secondary band. Prefill zones from the mini-split BTU calculator when you already counted rooms.",
          },
          {
            title: "Efficiency and brand",
            body: "Use 1.15 or 1.30 for higher-efficiency or cold-climate packages. Premium brands usually sit toward the high end of the same band.",
          },
          {
            title: "State / region labor",
            body: "California, New York, and similar metros often need 1.25. The quote form appears only after your free planning range.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="mini-cost-next" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="mini-cost-next" className="text-2xl">
          Size rooms, then price zones
        </h2>
        <p>
          Use the{" "}
          <Link href="/mini-split-size-calculator" className="text-pine underline">
            mini-split BTU calculator
          </Link>{" "}
          first. For a ducted alternative, open the{" "}
          <Link href="/heat-pump-cost-calculator" className="text-pine underline">
            heat pump cost calculator
          </Link>
          .
        </p>
      </section>
    </ToolShell>
  );
}
