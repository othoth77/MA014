import { describe, expect, it } from "vitest";
import { validatePriceProvenance, type PriceProvenance } from "../../src/core/provenance.js";

const price: PriceProvenance = {
  status: "verified-current",
  source: "example price list",
  effectiveDate: "2026-02-28",
  capturedAt: "2026-03-01T10:00:00Z"
};

describe("price provenance", () => {
  it("accepts real calendar dates, including a leap day", () => {
    for (const effectiveDate of ["2026-02-28", "2028-02-29", "2000-02-29", "2026-12-31"]) {
      expect(() => validatePriceProvenance({ ...price, effectiveDate })).not.toThrow();
    }
    expect(() => validatePriceProvenance({ ...price, capturedAt: "2026-03-01" })).not.toThrow();
  });

  it("rejects impossible or malformed effective dates", () => {
    const invalid = ["2026-02-29", "2026-02-31", "1900-02-29", "2026-04-31", "2026-13-01", "2026-00-10", "2026-01-00", "2026-1-5", ""];
    for (const effectiveDate of invalid) {
      expect(() => validatePriceProvenance({ ...price, effectiveDate }), effectiveDate).toThrow("Effective date");
    }
  });

  it("rejects an impossible captured date", () => {
    expect(() => validatePriceProvenance({ ...price, capturedAt: "2026-02-31T10:00:00Z" })).toThrow("Captured date");
  });

  it("requires a source", () => {
    expect(() => validatePriceProvenance({ ...price, source: "  " })).toThrow("source");
  });
});
