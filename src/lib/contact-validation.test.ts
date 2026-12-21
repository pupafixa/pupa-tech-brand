import { describe, expect, it } from "vitest";
import { validateContactInput } from "@/lib/contact-validation";

describe("contact form validation", () => {
  const validInput = {
    name: "Ada Example",
    email: "ada@example.com",
    subject: "Product conversation",
    message: "I would like to discuss a software project.",
    companyWebsite: "",
    elapsedMs: 5_000,
  };

  it("accepts valid bounded contact details", () => {
    expect(validateContactInput(validInput)).toMatchObject({ valid: true });
  });

  it("returns field errors for invalid and oversized input", () => {
    const result = validateContactInput({ ...validInput, name: "", email: "invalid", message: "short" });
    expect(result).toEqual({
      valid: false,
      errors: {
        name: "Enter your name.",
        email: "Enter a valid email address.",
        message: "Message must be at least 10 characters.",
      },
    });
    expect(validateContactInput({ ...validInput, subject: "s".repeat(121) })).toMatchObject({ valid: false });
  });

  it("does not accept non-object request bodies", () => {
    expect(validateContactInput(null)).toEqual({ valid: false, errors: { message: "Enter a valid message." } });
  });
});
