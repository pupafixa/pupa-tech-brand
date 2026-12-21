import { describe, expect, it } from "vitest";
import { products, services, site } from "@/lib/site";

describe("site identity configuration", () => {
  it("uses the approved company name and descriptor", () => {
    expect(site.name).toBe("Pupafixa Technologies");
    expect(site.descriptor).toBe("Digital Product Solutions");
  });

  it("lists all requested products without asserting an unverified release state", () => {
    expect(products.map((product) => product.name)).toEqual([
      "Pupafixa Invoice Studio",
      "ChopFlow",
      "PupafixaCare",
    ]);
    expect(products.every((product) => product.status === "Status unconfirmed")).toBe(true);
  });

  it("describes service outcomes without requiring product integrations", () => {
    expect(services).toHaveLength(3);
    expect(services.every((service) => service.outcome.length > 0)).toBe(true);
  });
});
