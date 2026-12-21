export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string;
  elapsedMs: number;
};

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactValidationResult =
  | { valid: true; data: ContactInput }
  | { valid: false; errors: ContactFieldErrors };

const limits = {
  name: 100,
  email: 254,
  subject: 120,
  message: 5000,
} as const;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const readText = (record: Record<string, unknown>, field: string) =>
  typeof record[field] === "string" ? record[field].trim() : "";

export function validateContactInput(value: unknown): ContactValidationResult {
  if (!isRecord(value)) {
    return { valid: false, errors: { message: "Enter a valid message." } };
  }

  const data: ContactInput = {
    name: readText(value, "name"),
    email: readText(value, "email"),
    subject: readText(value, "subject"),
    message: readText(value, "message"),
    companyWebsite: readText(value, "companyWebsite"),
    elapsedMs: typeof value.elapsedMs === "number" ? value.elapsedMs : 0,
  };
  const errors: ContactFieldErrors = {};

  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > limits.name) errors.name = `Name must be ${limits.name} characters or fewer.`;

  if (!data.email) errors.email = "Enter your email address.";
  else if (data.email.length > limits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.subject) errors.subject = "Enter a subject.";
  else if (data.subject.length > limits.subject) errors.subject = `Subject must be ${limits.subject} characters or fewer.`;

  if (!data.message) errors.message = "Enter a message.";
  else if (data.message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (data.message.length > limits.message) errors.message = `Message must be ${limits.message} characters or fewer.`;

  return Object.keys(errors).length > 0 ? { valid: false, errors } : { valid: true, data };
}
