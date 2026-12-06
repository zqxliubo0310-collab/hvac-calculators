import {
  COST_DEFAULTS,
  buildTonComparisonRows,
  type SystemId,
} from "@/lib/calc/replacement-cost";
import { formatMoney } from "@/lib/format";

const DEFAULT_ROWS = [
  { areaLabel: "1,500 sq ft", tons: 2 },
  { areaLabel: "2,000 sq ft", tons: 3 },
  { areaLabel: "2,500 sq ft", tons: 4 },
] as const;

export function CostComparisonTable({
  system,
  caption,
  regionMultiplier = 1,
  efficiencyMultiplier = 1,
  ductMultiplier = 1,
  laborMultiplier = 1,
  furnace = "condensing",
  zones = 2,
}: {
  system: SystemId;
  caption: string;
  regionMultiplier?: number;
  efficiencyMultiplier?: number;
  ductMultiplier?: number;
  laborMultiplier?: number;
  furnace?: "standard" | "condensing";
  zones?: number;
}) {
  const rows = buildTonComparisonRows(
    {
      system,
      furnace,
      centralAcPerTon: COST_DEFAULTS.centralAcPerTon,
      furnaceStandard: COST_DEFAULTS.furnaceStandard,
      furnaceCondensing: COST_DEFAULTS.furnaceCondensing,
      heatPumpPerTon: COST_DEFAULTS.heatPumpPerTon,
      miniSplitFirst: COST_DEFAULTS.miniSplitFirst,
      miniSplitAdded: COST_DEFAULTS.miniSplitAdded,
      commercialPackagedPerTon: COST_DEFAULTS.commercialPackagedPerTon,
      commercialSplitPerTon: COST_DEFAULTS.commercialSplitPerTon,
      commercialVrfPerTon: COST_DEFAULTS.commercialVrfPerTon,
      efficiencyMultiplier,
      ductMultiplier: system === "ductless" || system === "commercial-vrf" || system === "gas-furnace" ? (system === "gas-furnace" ? ductMultiplier : 1) : ductMultiplier,
      laborMultiplier,
      regionMultiplier,
      includePermit: false,
      permit: COST_DEFAULTS.permit,
      includeElectrical: false,
      electrical: COST_DEFAULTS.electrical,
      zones,
    },
    [...DEFAULT_ROWS],
  );

  return (
    <section aria-labelledby="cost-comparison-heading" className="mt-12 max-w-4xl">
      <h2 id="cost-comparison-heading" className="text-2xl">
        2026 planning ranges by home size
      </h2>
      <p className="mt-3 max-w-3xl text-[1.05rem] leading-7 text-muted-foreground">
        Figures below use this page’s default bands with ducts reused (where applicable), efficiency 1.00, labor 1.00, and
        the US baseline region unless noted. Equipment vs labor columns are a 55% / 45% planning split of the same total so
        the arithmetic matches the calculator. They are not a surveyed local average.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[40rem] border-collapse text-sm">
          <caption className="border-b bg-muted px-3 py-2 text-left font-medium">{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Typical home size
              </th>
              <th scope="col" className="px-3 py-2 text-left font-medium">
                Nominal size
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
              <tr key={`${row.areaLabel}-${row.tons}`} className="border-t">
                <td className="px-3 py-2 align-top">{row.areaLabel}</td>
                <td className="px-3 py-2 align-top">{row.tons} ton{row.tons === 1 ? "" : "s"}</td>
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
