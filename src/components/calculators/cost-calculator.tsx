"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LeadForm } from "@/components/lead-form";
import { SubscribeCta } from "@/components/subscribe-cta";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  COMMERCIAL_SYSTEMS,
  COST_DEFAULTS,
  RESIDENTIAL_SYSTEMS,
  SYSTEMS,
  estimateReplacementCost,
  type MoneyBand,
  type SystemId,
} from "@/lib/calc/replacement-cost";
import { REGIONS, getRegion, type RegionId } from "@/lib/calc/regions";
import { formatMoney } from "@/lib/format";
import { Formula, NumberField, ResultCard, SelectField, Stat, inRange, parseNumber } from "@/components/fields";

type BandKey =
  | "centralAcPerTon"
  | "furnaceStandard"
  | "furnaceCondensing"
  | "heatPumpPerTon"
  | "miniSplitFirst"
  | "miniSplitAdded"
  | "commercialPackagedPerTon"
  | "commercialSplitPerTon"
  | "commercialVrfPerTon"
  | "permit"
  | "electrical";

const BAND_LABELS: Record<BandKey, string> = {
  centralAcPerTon: "Central air, per ton",
  furnaceStandard: "Standard furnace, installed",
  furnaceCondensing: "Condensing furnace, installed",
  heatPumpPerTon: "Ducted heat pump, per ton",
  miniSplitFirst: "Mini-split, first zone",
  miniSplitAdded: "Mini-split, each added zone",
  commercialPackagedPerTon: "Packaged RTU, per ton",
  commercialSplitPerTon: "Commercial split, per ton",
  commercialVrfPerTon: "VRF commercial, per ton",
  permit: "Permit",
  electrical: "Electrical upgrade",
};

const RESIDENTIAL_BAND_KEYS: BandKey[] = [
  "centralAcPerTon",
  "furnaceStandard",
  "furnaceCondensing",
  "heatPumpPerTon",
  "miniSplitFirst",
  "miniSplitAdded",
  "permit",
  "electrical",
];

const COMMERCIAL_BAND_KEYS: BandKey[] = [
  "commercialPackagedPerTon",
  "commercialSplitPerTon",
  "commercialVrfPerTon",
  "permit",
  "electrical",
];

function bandState(band: MoneyBand): { low: string; high: string } {
  return { low: String(band.low), high: String(band.high) };
}

function isCommercialSystem(system: SystemId): boolean {
  return (COMMERCIAL_SYSTEMS as readonly string[]).includes(system);
}

export type CostCalculatorProps = {
  defaultSystem?: SystemId;
  allowedSystems?: readonly SystemId[];
  lockSystem?: boolean;
  defaultTons?: string;
  maxTons?: number;
  minTons?: number;
  defaultZones?: string;
};

export function CostCalculator({
  defaultSystem = "ducted-heat-pump",
  allowedSystems,
  lockSystem = false,
  defaultTons,
  maxTons,
  minTons = 1,
  defaultZones = "2",
}: CostCalculatorProps = {}) {
  const searchParams = useSearchParams();
  const systems = (() => {
    const pool = allowedSystems?.length
      ? SYSTEMS.filter((item) => allowedSystems.includes(item.id))
      : SYSTEMS.filter((item) => (RESIDENTIAL_SYSTEMS as readonly string[]).includes(item.id));
    return pool.length > 0 ? pool : SYSTEMS.filter((item) => (RESIDENTIAL_SYSTEMS as readonly string[]).includes(item.id));
  })();

  const initialSystem = systems.some((item) => item.id === defaultSystem) ? defaultSystem : systems[0].id;
  const commercialDefaults = isCommercialSystem(initialSystem);
  const tonsCeiling = maxTons ?? (commercialDefaults ? 50 : 7.5);
  const tonsFloor = commercialDefaults ? Math.max(minTons, 3) : minTons;
  const queryTons = searchParams.get("tons");
  const queryZones = searchParams.get("zones");
  const parsedQueryTons = queryTons != null ? parseNumber(queryTons) : null;
  const initialTons =
    parsedQueryTons != null && inRange(parsedQueryTons, tonsFloor, tonsCeiling)
      ? String(parsedQueryTons)
      : (defaultTons ?? (commercialDefaults ? "10" : "3"));
  const parsedQueryZones = queryZones != null ? parseNumber(queryZones) : null;
  const initialZones =
    parsedQueryZones != null && inRange(parsedQueryZones, 1, 8) ? String(Math.round(parsedQueryZones)) : defaultZones;

  const [system, setSystem] = useState<SystemId>(initialSystem);
  const [tons, setTons] = useState(initialTons);
  const [zones, setZones] = useState(initialZones);
  const [furnace, setFurnace] = useState<"standard" | "condensing">("condensing");
  const [efficiency, setEfficiency] = useState("1");
  const [ducts, setDucts] = useState("1");
  const [labor, setLabor] = useState("1");
  const [regionId, setRegionId] = useState<RegionId>("us-baseline");
  const [permitOn, setPermitOn] = useState(false);
  const [electricalOn, setElectricalOn] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [bands, setBands] = useState<Record<BandKey, { low: string; high: string }>>({
    centralAcPerTon: bandState(COST_DEFAULTS.centralAcPerTon),
    furnaceStandard: bandState(COST_DEFAULTS.furnaceStandard),
    furnaceCondensing: bandState(COST_DEFAULTS.furnaceCondensing),
    heatPumpPerTon: bandState(COST_DEFAULTS.heatPumpPerTon),
    miniSplitFirst: bandState(COST_DEFAULTS.miniSplitFirst),
    miniSplitAdded: bandState(COST_DEFAULTS.miniSplitAdded),
    commercialPackagedPerTon: bandState(COST_DEFAULTS.commercialPackagedPerTon),
    commercialSplitPerTon: bandState(COST_DEFAULTS.commercialSplitPerTon),
    commercialVrfPerTon: bandState(COST_DEFAULTS.commercialVrfPerTon),
    permit: bandState(commercialDefaults ? COST_DEFAULTS.commercialPermit : COST_DEFAULTS.permit),
    electrical: bandState(commercialDefaults ? COST_DEFAULTS.commercialElectrical : COST_DEFAULTS.electrical),
  });


  const commercial = isCommercialSystem(system);
  const editableBandKeys = commercial ? COMMERCIAL_BAND_KEYS : RESIDENTIAL_BAND_KEYS;
  const region = getRegion(regionId);

  const parsedBands = useMemo(() => {
    const output = {} as Record<BandKey, MoneyBand | null>;
    for (const key of Object.keys(bands) as BandKey[]) {
      const low = parseNumber(bands[key].low);
      const high = parseNumber(bands[key].high);
      output[key] = inRange(low, 0, 500000) && inRange(high, 0, 500000) && low <= high ? { low, high } : null;
    }
    return output;
  }, [bands]);

  const tonsN = parseNumber(tons);
  const zonesN = parseNumber(zones);
  const efficiencyN = parseNumber(efficiency);
  const ductsN = parseNumber(ducts);
  const laborN = parseNumber(labor);
  const bandsOk = editableBandKeys.every((key) => parsedBands[key] != null);
  const numbersOk =
    inRange(tonsN, tonsFloor, tonsCeiling) &&
    inRange(zonesN, 1, 8) &&
    inRange(efficiencyN, 1, 1.3) &&
    inRange(ductsN, 1, 1.3) &&
    inRange(laborN, 0.7, 1.6);

  const result =
    bandsOk && numbersOk
      ? estimateReplacementCost({
          system,
          tons: tonsN as number,
          zones: zonesN as number,
          furnace,
          centralAcPerTon: parsedBands.centralAcPerTon as MoneyBand,
          furnaceStandard: parsedBands.furnaceStandard as MoneyBand,
          furnaceCondensing: parsedBands.furnaceCondensing as MoneyBand,
          heatPumpPerTon: parsedBands.heatPumpPerTon as MoneyBand,
          miniSplitFirst: parsedBands.miniSplitFirst as MoneyBand,
          miniSplitAdded: parsedBands.miniSplitAdded as MoneyBand,
          commercialPackagedPerTon: parsedBands.commercialPackagedPerTon as MoneyBand,
          commercialSplitPerTon: parsedBands.commercialSplitPerTon as MoneyBand,
          commercialVrfPerTon: parsedBands.commercialVrfPerTon as MoneyBand,
          efficiencyMultiplier: efficiencyN as number,
          ductMultiplier: system === "ductless" || system === "commercial-vrf" ? 1 : (ductsN as number),
          laborMultiplier: laborN as number,
          regionMultiplier: region.multiplier,
          includePermit: permitOn,
          permit: parsedBands.permit as MoneyBand,
          includeElectrical: electricalOn,
          electrical: parsedBands.electrical as MoneyBand,
        })
      : null;

  const systemLabel = SYSTEMS.find((item) => item.id === system)?.label ?? "Replacement";
  const context = result
    ? `${systemLabel}. Region ${region.label} (${region.multiplier}). Planning range ${formatMoney(result.low)} to ${formatMoney(result.high)}. Assumptions were edited on the calculator.`
    : `${systemLabel}. Planning range not calculated.`;

  const jobType =
    system === "central-ac"
      ? "central-ac"
      : system === "gas-furnace"
        ? "furnace"
        : system === "ductless"
          ? "mini-split"
          : system === "ac-and-furnace"
            ? "not-sure"
            : commercial
              ? "not-sure"
              : "heat-pump";

  const showSystemSelect = !lockSystem && systems.length > 1;
  const ductLabel = commercial ? "Distribution multiplier" : "Duct multiplier";
  const ductHint = commercial
    ? "1.00 reuses existing distribution. 1.30 stands in for major trunk or curb work, not a full redesign."
    : "1.00 reuses existing ducts. 1.30 replaces main trunks and is not a full new duct installation.";

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {showSystemSelect ? (
            <SelectField
              id="cost-system"
              label="Equipment"
              value={system}
              onChange={(value) => setSystem(value as SystemId)}
              options={systems.map((item) => ({ value: item.id, label: item.label }))}
            />
          ) : (
            <div className="rounded-xl border bg-card px-4 py-3 sm:col-span-2">
              <p className="text-sm font-medium">Equipment</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{systemLabel}</p>
            </div>
          )}
          {system === "ductless" ? (
            <NumberField id="cost-zones" label="Indoor units" value={zones} onChange={setZones} min={1} max={8} step={1} />
          ) : system === "gas-furnace" ? (
            <SelectField
              id="cost-furnace"
              label="Furnace type"
              value={furnace}
              onChange={(value) => setFurnace(value as "standard" | "condensing")}
              options={[
                { value: "standard", label: "Standard, about 80% AFUE" },
                { value: "condensing", label: "Condensing, about 95% AFUE or higher" },
              ]}
            />
          ) : (
            <NumberField
              id="cost-tons"
              label="Nominal size"
              suffix="tons"
              value={tons}
              onChange={setTons}
              min={tonsFloor}
              max={tonsCeiling}
              step={commercial ? 1 : 0.5}
            />
          )}
          {system === "ac-and-furnace" ? (
            <SelectField
              id="cost-furnace-2"
              label="Furnace type"
              value={furnace}
              onChange={(value) => setFurnace(value as "standard" | "condensing")}
              options={[
                { value: "standard", label: "Standard, about 80% AFUE" },
                { value: "condensing", label: "Condensing, about 95% AFUE or higher" },
              ]}
            />
          ) : null}
          <SelectField
            id="cost-region"
            label="State / region"
            hint="Planning multiplier for US labor and market differences. California and New York metros often sit near 1.25; many Midwest markets near 0.90. This is not a ZIP price index."
            value={regionId}
            onChange={(value) => setRegionId(value as RegionId)}
            options={REGIONS.map((item) => ({
              value: item.id,
              label: `${item.label} (${item.multiplier.toFixed(2)}) — ${item.detail}`,
            }))}
          />
          <SelectField
            id="cost-eff"
            label="Efficiency multiplier"
            hint={
              commercial
                ? "Planning multipliers for higher-efficiency commercial equipment. Not IEER or SEER2 nameplate ratings."
                : "Applied to air conditioners, heat pumps, and mini-splits. Not applied again to the furnace band. These planning multipliers are not SEER2 ratings."
            }
            value={efficiency}
            onChange={setEfficiency}
            options={[
              { value: "1", label: "1.00 standard" },
              { value: "1.15", label: "1.15 higher efficiency" },
              { value: "1.3", label: "1.30 premium or cold-climate" },
            ]}
          />
          {system === "ductless" || system === "commercial-vrf" ? null : (
            <SelectField
              id="cost-ducts"
              label={ductLabel}
              hint={ductHint}
              value={ducts}
              onChange={setDucts}
              options={[
                { value: "1", label: commercial ? "1.00 reuse distribution" : "1.00 reuse the ducts" },
                { value: "1.1", label: "1.10 minor repairs" },
                { value: "1.3", label: commercial ? "1.30 major curb / trunk work" : "1.30 replace main trunks" },
              ]}
            />
          )}
          <NumberField
            id="cost-labor"
            label="Labor multiplier"
            hint="1.00 unless you already know your market runs higher or lower. Stacks with the state/region multiplier."
            value={labor}
            onChange={setLabor}
            min={0.7}
            max={1.6}
            step={0.05}
          />
        </div>
        <div className="grid gap-3">
          <div className="flex items-start gap-3">
            <Checkbox checked={permitOn} onCheckedChange={setPermitOn} className="mt-1" id="cost-permit" />
            <Label htmlFor="cost-permit" className="font-normal">
              Add the permit allowance
            </Label>
          </div>
          <div className="flex items-start gap-3">
            <Checkbox checked={electricalOn} onCheckedChange={setElectricalOn} className="mt-1" id="cost-electrical" />
            <Label htmlFor="cost-electrical" className="font-normal">
              Add an electrical upgrade allowance
            </Label>
          </div>
        </div>
        <details className="rounded-xl border bg-card p-4">
          <summary className="cursor-pointer font-medium">Edit the planning bands</summary>
          <div className="mt-4 grid gap-4">
            {editableBandKeys.map((key) => (
              <div key={key} className="grid gap-3 sm:grid-cols-[1fr_8rem_8rem] sm:items-end">
                <p className="text-sm font-medium">{BAND_LABELS[key]}</p>
                <NumberField
                  id={`${key}-low`}
                  label="Low"
                  value={bands[key].low}
                  onChange={(value) => setBands((current) => ({ ...current, [key]: { ...current[key], low: value } }))}
                  min={0}
                  max={500000}
                />
                <NumberField
                  id={`${key}-high`}
                  label="High"
                  value={bands[key].high}
                  onChange={(value) => setBands((current) => ({ ...current, [key]: { ...current[key], high: value } }))}
                  min={0}
                  max={500000}
                />
              </div>
            ))}
          </div>
        </details>
        <ResultCard>
          {result ? (
            <>
              <Stat
                label="Planning range"
                value={`${formatMoney(result.low)} – ${formatMoney(result.high)}`}
                detail={`Typical 2026 estimate with ${region.label} at ${region.multiplier.toFixed(2)}. Not a quote.`}
              />
              <ul className="grid gap-2 text-sm leading-6">
                {result.lines.map((line) => (
                  <li key={line.label}>
                    <span className="font-medium">
                      {line.label}: {formatMoney(line.low)} – {formatMoney(line.high)}
                    </span>
                    <span className="mt-1 block text-muted-foreground">{line.detail}</span>
                  </li>
                ))}
              </ul>
              <Formula
                title="How the total is built"
                text="Install lines are band × capacity (when the band is per ton or per added zone) × efficiency × ducts × labor × state/region. Permit and electrical bands are added afterward, and only if checked."
              />
              <div className="grid gap-3 text-sm leading-6">
                <p>
                  Regional labor differences are real across the United States. A California or New York metro job often
                  costs more than the same scope in the Midwest even when the equipment is identical. Use the state/region
                  control above, then refine with local bids.
                </p>
                <p>
                  Efficiency choices of 1.00, 1.15, and 1.30 are planning multipliers, not SEER2 or IEER ratings. The ZIP on
                  the quote form does not change this range and does not list local contractors.
                </p>
              </div>
            </>
          ) : (
            <p>
              Check the tons, zones, labor multiplier, and bands. Each low value has to be less than or equal to its high
              value.
            </p>
          )}
        </ResultCard>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        {result ? (
          showQuoteForm ? (
            <LeadForm
              defaultJobType={jobType}
              context={context}
              headline="Get formal quotes for your ZIP"
              intro="Share your name, ZIP, and a phone or email. We can connect you with up to three licensed HVAC contractors for free formal quotes. This does not reserve a price."
              submitLabel="Get free contractor quotes"
            />
          ) : (
            <div className="rounded-2xl border border-pine/30 bg-card p-5">
              <h2 className="text-2xl">Your free planning range is ready</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Want formal quotes from up to three licensed HVAC contractors for your ZIP code—for free? Continue when
                you are ready. You can keep adjusting the calculator first.
              </p>
              <p className="mt-3 text-lg font-medium">
                {formatMoney(result.low)} – {formatMoney(result.high)}
              </p>
              <Button type="button" className="mt-4 h-11 w-full" onClick={() => setShowQuoteForm(true)}>
                Get free quotes from 3 contractors
              </Button>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                No obligation. The ZIP is only used to route your request. It does not change the planning math above.
              </p>
              <SubscribeCta variant="inline" className="mt-4" />
            </div>
          )
        ) : (
          <div className="rounded-2xl border bg-card p-5">
            <h2 className="text-xl">Free cost range first</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Set the equipment, size, and state/region to see a 2026 planning range. The contractor quote form appears
              after your estimate so you can decide whether you want local bids.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
