const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/;

/** Returns a valid GA4 measurement ID, or null when unset or malformed. */
export function getGaMeasurementId(raw?: string | null): string | null {
  const id = raw?.trim() ?? "";
  return GA_MEASUREMENT_ID_PATTERN.test(id) ? id : null;
}
