import { describe, expect, it } from "vitest";
import { site } from "@/lib/site";

describe("site identity configuration", () => {
  it("uses the approved company name and descriptor", () => {
    expect(site.name).toBe("Pupafixa Technologies");
    expect(site.descriptor).toBe("Digital Product Solutions");
  });
});
