import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";

const validSubmission = {
  name: "Ada Example",
  email: "ada@example.com",
  subject: "Product conversation",
  message: "I would like to discuss a software project.",
  companyWebsite: "",
  elapsedMs: 5_000,
};

function post(body: string, headers?: Record<string, string>) {
  return POST(new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "http://localhost", ...headers },
    body,
  }));
}

describe("contact route", () => {
  it("validates a message but explicitly does not deliver or store it", async () => {
    const response = await post(JSON.stringify(validSubmission));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toMatchObject({
      status: "validated-not-sent",
      message: expect.stringContaining("not sent or stored"),
    });
  });

  it("rejects a cross-origin request", async () => {
    const response = await post(JSON.stringify(validSubmission), { Origin: "https://example.invalid" });
    expect(response.status).toBe(403);
  });

  it("rejects cross-site fetch metadata even when Origin is absent", async () => {
    const response = await post(JSON.stringify(validSubmission), {
      Origin: "",
      "Sec-Fetch-Site": "cross-site",
    });
    expect(response.status).toBe(403);
  });

  it("rejects invalid fields and oversized bodies", async () => {
    const invalid = await post(JSON.stringify({ ...validSubmission, email: "bad" }));
    expect(invalid.status).toBe(400);
    expect(await invalid.json()).toMatchObject({ errors: { email: "Enter a valid email address." } });

    const oversized = await post(JSON.stringify({ content: "x".repeat(13_000) }));
    expect(oversized.status).toBe(413);
  });
});
