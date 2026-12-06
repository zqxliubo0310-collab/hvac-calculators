import { COST_DEFAULTS, estimateReplacementCost, splitPlanningTotal } from "@/lib/calc/replacement-cost";
import { formatMoney } from "@/lib/format";

export function FurnaceComparisonTable() {
  const rows = (
    [
      { label: "Standard ~80% AFUE", furnace: "standard" as const },
      { label: "Condensing ~95%+ AFUE", furnace: "condensing" as const },
    ] as const
  ).flatMap((item) =>
    (
      [
        { areaLabel: "1,500 sq ft home", region: 0.9, regionLabel: "Midwest 0.90" },
        { areaLabel: "2,000 sq ft home", region: 1.0, regionLabel: "US baseline 1.00" },
        { areaLabel: "2,500 sq ft home", region: 1.25, regionLabel: "CA/NY 1.25" },
      ] as const
    ).map((home) => {
      const result = estimateReplacementCost({
        system: "gas-furnace",
        tons: 3,
        zones: 1,
        furnace: item.furnace,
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
        regionMultiplier: home.region,
        includePermit: false,
        permit: COST_DEFAULTS.permit,
        includeElectrical: false,
        electrical: COST_DEFAULTS.electrical,
      });
      const split = splitPlanningTotal({ low: result.low, high: result.high });
      return {
        key: `${item.label}-${home.areaLabel}`,
        furnace: item.label,
        home: home.areaLabel,
        region: home.regionLabel,
        equipment: split.equipment,
        labor: split.labor,
        total: split.total,
      };
    }),
  );

  return (
    <section aria-labelledby="furnace-comparison-heading" className="mt-12 max-w-4xl">
      <h2 id="furnace-comparison-heading" className="text-2xl">
        2026 furnace planning ranges by region
      </h2>
      <p className="mt-3 max-w-3xl text-[1.05rem] leading-7 text-muted-foreground">
        Furnaces use flat installed bands, not per-ton math. The rows below keep ducts reused and labor at 1.00, then vary
        the state/region multiplier so Midwest, US baseline, and California/New York differences are visible. Equipment vs
        labor is a 55% / 45% split of the same total.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[44rem] border-collapse text-sm">
          <caption className="border-b bg-muted px-3 py-2 text-left font-medium">
            Gas furnace replacement planning bands (2026 defaults)
          </caption>
          <thead>
            <tr>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Furnace type
              </th>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Home size context
              </th>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Region multiplier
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
              <tr key={row.key} className="border-t">
                <td className="px-3 py-2 align-top">{row.furnace}</td>
                <td className="px-3 py-2 align-top">{row.home}</td>
                <td className="px-3 py-2 align-top">{row.region}</td>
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
