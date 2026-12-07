import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getGaMeasurementId } from "../src/lib/ga";

describe("getGaMeasurementId", () => {
  it("accepts a trimmed GA4 measurement ID", () => {
    assert.equal(getGaMeasurementId("  G-XXXXXXXXXX  "), "G-XXXXXXXXXX");
  });

  it("rejects missing, empty, or invalid values", () => {
    assert.equal(getGaMeasurementId(undefined), null);
    assert.equal(getGaMeasurementId(null), null);
    assert.equal(getGaMeasurementId(""), null);
    assert.equal(getGaMeasurementId("   "), null);
    assert.equal(getGaMeasurementId("G-xxxx"), null);
    assert.equal(getGaMeasurementId("UA-123456789-1"), null);
    assert.equal(getGaMeasurementId("GTM-XXXX"), null);
    assert.equal(getGaMeasurementId("G-ABC-DEF"), null);
    assert.equal(getGaMeasurementId("G-XXXXXXXXXX';alert(1)"), null);
  });
});
