import { NextResponse } from "next/server";
import { validateContactInput } from "@/lib/contact-validation";

const maxBodyBytes = 12_000;
const minimumCompletionTimeMs = 1_500;

function jsonResponse(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type BodyReadResult = { body: unknown } | { tooLarge: true } | { invalidJson: true };

async function readBoundedJson(request: Request): Promise<BodyReadResult> {
  const reader = request.body?.getReader();
  if (!reader) return { invalidJson: true };

  const decoder = new TextDecoder();
  let text = "";
  let bytesRead = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytesRead += value.byteLength;
      if (bytesRead > maxBodyBytes) {
        await reader.cancel();
        return { tooLarge: true };
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return { body: JSON.parse(text) as unknown };
  } catch {
    return { invalidJson: true };
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return jsonResponse({ message: "Submit the form using the website." }, 415);
  }

  // Fetch Metadata provides a second cross-site request signal when browsers send it.
  // Origin remains the primary exact-origin check; non-browser clients may omit both.
  if (request.headers.get("sec-fetch-site")?.toLowerCase() === "cross-site") {
    return jsonResponse({ message: "This form request could not be verified." }, 403);
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return jsonResponse({ message: "This form request could not be verified." }, 403);
      }
    } catch {
      return jsonResponse({ message: "This form request could not be verified." }, 403);
    }
  }

  const result = await readBoundedJson(request);
  if ("tooLarge" in result) {
    return jsonResponse({ message: "The form submission is too large." }, 413);
  }
  if ("invalidJson" in result) {
    return jsonResponse({ message: "The form submission could not be read." }, 400);
  }

  const validation = validateContactInput(result.body);
  if (!validation.valid) {
    return jsonResponse({ message: "Check the highlighted fields and try again.", errors: validation.errors }, 400);
  }

  // A honeypot and minimum completion time filter simple bots. They do not store or forward submissions.
  if (validation.data.companyWebsite || validation.data.elapsedMs < minimumCompletionTimeMs) {
    return jsonResponse({
      status: "not-sent",
      message: "This message was not sent or stored. Contact delivery is not configured.",
    });
  }

  // No delivery provider is configured. Process only for validation and discard the request body.
  return jsonResponse({
    status: "validated-not-sent",
    message: "Your details passed validation, but your message was not sent or stored because contact delivery is not configured.",
  });
}
