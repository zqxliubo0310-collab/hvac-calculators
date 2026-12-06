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

const slug = "hvac-replacement-cost-calculator";
const documentTitle = "HVAC Replacement Cost Calculator (2026 Estimator)";
const metaDescription =
  "Free 2026 HVAC pricing calculator for US homes. Estimate new HVAC system cost for central AC, furnace, heat pump, or mini-split—edit bands, then request quotes.";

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
      disclaimer="These are typical planning estimates from the bands in the form. They are not a national price survey, not a bid, and not a promise that a contractor will match the range."
    >
      <CostCalculator defaultSystem="ducted-heat-pump" />
      <GuideSection paragraphs={guide.paragraphs}>
        <CostDefaultTable />
      </GuideSection>
      <PriceFactors
        heading="What affects HVAC replacement cost"
        intro="Search Console already sends homeowners to this page for HVAC pricing and new system cost questions. The knobs below explain why two honest bids can sit far apart inside the same planning span."
        factors={[
          {
            title: "Brand and equipment tier",
            body: "Carrier, Trane, Lennox, Goodman, Rheem, and similar lines are not separate rows here. Premium nameplates, communicating controls, and longer warranties usually land toward the high end of a band. Builder-grade equipment with a shorter warranty sits lower. Change the band if you already know the model family.",
          },
          {
            title: "Home size and tonnage",
            body: "Square footage drives load, and load drives tons for air conditioners and heat pumps. A larger house needs more tons, which multiplies the per-ton band. Furnaces use flat installed bands instead, but larger cabinets and venting still tend to cost more. Screen size on the heat pump sizing calculator before you lock a budget.",
          },
          {
            title: "SEER2 and efficiency steps",
            body: "The calculator’s 1.00 / 1.15 / 1.30 efficiency multipliers are planning steps, not typed SEER2 ratings. They stand in for moving from a standard condenser to a higher-efficiency or cold-climate machine. Furnace efficiency is chosen by picking the standard or condensing band, not by applying the multiplier twice.",
          },
          {
            title: "Regional labor rates",
            body: "Labor defaults to 1.00 because this site does not publish a fake city index. Raise the multiplier when you know your metro runs hot; lower it when local bids are soft. The ZIP on the quote form routes a request—it does not change the math or list contractors.",
          },
        ]}
      />
      <CostPageLinks />
      <section aria-labelledby="near-me-heading" className="mt-12 max-w-3xl space-y-4 text-[1.05rem] leading-7">
        <h2 id="near-me-heading" className="text-2xl">
          Cost of AC replacement, and “near me”
        </h2>
        <p>
          The cost of AC replacement and “AC replacement near me” are the same decision for most homeowners: what a new
          central air conditioner might cost at this house. Choose “Central air conditioner” here, or open the{" "}
          <Link href="/ac-replacement-cost-calculator" className="text-pine underline">
            AC replacement cost calculator
          </Link>{" "}
          when you only want cooling. At the default band, 3 tons, standard efficiency, ducts reused, and labor left at
          1.00, the AC line is $5,400 to $9,600 before any permit or electrical allowance you turn on. A furnace, ducted
          heat pump, or mini-split uses the other bands on this form. The math does not change with the ZIP.
        </p>
        <p>
          This page is not a directory and not a local price list. It does not name contractors, show who serves a city,
          or publish a different range for each ZIP. Labor is a multiplier you set, not an index of your market. The
          quote form asks for a ZIP so the operator can pass the request to heating and cooling contractors they work
          with. Sending it does not mean a contractor covers that ZIP, and it does not reserve a price. If you already
          have a bid, type those figures into the planning bands and compare the scope.
        </p>
        <p>
          Size the job before you price it. The{" "}
          <Link href="/heat-pump-size-calculator" className="text-pine underline">
            HVAC sizing calculator
          </Link>{" "}
          screens tons for a ducted system. The{" "}
          <Link href="/mini-split-size-calculator" className="text-pine underline">
            mini-split BTU calculator
          </Link>{" "}
          screens room nameplates when the equipment is ductless. For a gas furnace only, use the{" "}
          <Link href="/furnace-replacement-cost-calculator" className="text-pine underline">
            furnace replacement cost calculator
          </Link>
          . Light-commercial rooftops and VRF belong on the{" "}
          <Link href="/commercial-hvac-cost-calculator" className="text-pine underline">
            commercial HVAC cost calculator
          </Link>
          . The quote form is on this page.
        </p>
      </section>
    </ToolShell>
  );
}
