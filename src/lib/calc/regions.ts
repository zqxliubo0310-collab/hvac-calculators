/**
 * Regional planning multipliers for US labor and market cost differences.
 * These are editable assumptions for budgeting, not a BLS or RSMeans index.
 */
export const REGIONS = [
  {
    id: "us-baseline",
    label: "US baseline",
    detail: "National planning default",
    multiplier: 1,
  },
  {
    id: "midwest",
    label: "Midwest",
    detail: "OH, IN, IL, MI, WI, IA, MO, and similar markets",
    multiplier: 0.9,
  },
  {
    id: "south",
    label: "South / Southeast",
    detail: "TX, FL, GA, NC, TN, and similar markets",
    multiplier: 0.95,
  },
  {
    id: "mountain",
    label: "Mountain West",
    detail: "CO, AZ, UT, NM, and similar markets",
    multiplier: 1.05,
  },
  {
    id: "northeast",
    label: "Northeast",
    detail: "PA, CT, and non-metro Northeast markets",
    multiplier: 1.1,
  },
  {
    id: "pacific-nw",
    label: "Pacific Northwest",
    detail: "WA, OR, and similar coastal Northwest markets",
    multiplier: 1.15,
  },
  {
    id: "high-cost",
    label: "California / New York / high-cost metros",
    detail: "CA, NY, NJ, MA metros, and similar high-cost markets",
    multiplier: 1.25,
  },
  {
    id: "hawaii-alaska",
    label: "Hawaii / Alaska",
    detail: "Remote shipping and limited labor pools",
    multiplier: 1.35,
  },
] as const;

export type RegionId = (typeof REGIONS)[number]["id"];

export function getRegion(id: string) {
  return REGIONS.find((region) => region.id === id) ?? REGIONS[0];
}
