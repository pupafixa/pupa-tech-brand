import { describe, expect, it } from "vitest";
import { products, services, site } from "@/lib/site";

describe("site identity configuration", () => {
  it("uses the approved company name and descriptor", () => {
    expect(site.name).toBe("Pupafixa Technologies");
    expect(site.descriptor).toBe("Digital Product Solutions");
  });

  it("shows the confirmed product development stages without inventing capabilities", () => {
    expect(products.map(({ name, status }) => [name, status])).toEqual([
      ["Pupafixa Invoice Studio", "In development"],
      ["ChopFlow", "In development"],
      ["PupafixaCare", "Planned / in development"],
    ]);
    expect(products.every((product) => product.description.includes("capability and release details have not been confirmed"))).toBe(true);
  });

  it("describes service outcomes without requiring product integrations", () => {
    expect(services).toHaveLength(3);
    expect(services.every((service) => service.outcome.length > 0)).toBe(true);
  });
});
