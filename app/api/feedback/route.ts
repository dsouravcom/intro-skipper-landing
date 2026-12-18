import nodemailer from "nodemailer";
import { feedbackCategories } from "../../feedback/categories";

const MAX_BODY_BYTES = 32 * 1024;
const TURNSTILE_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function errorResponse(error: string, status: number) {
  return Response.json({ error }, { status });
}

async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error("Body too large");
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function field(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getMailConfig() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM;
  const to = process.env.FEEDBACK_TO_EMAIL;
  const secure =
    process.env.SMTP_SECURE === undefined
      ? port === 465
      : process.env.SMTP_SECURE === "true";

  if (
    !host ||
    !user ||
    !pass ||
    !from ||
    !to ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  )
    return null;
  return { host, port, user, pass, from, to, secure };
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return errorResponse("Expected JSON feedback data.", 415);
  }

  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    return errorResponse("Feedback is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = await readBody(request);
  } catch {
    return errorResponse("Invalid feedback data.", 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return errorResponse("Invalid feedback data.", 400);
  }

  const data = payload as Record<string, unknown>;
  const name = field(data.name);
  const email = field(data.email);
  const category = feedbackCategories.find((item) => item === data.category);
  const message = field(data.message);
  const token = field(data.token);

  if (!name || name.length > 100 || /[\r\n]/.test(name)) {
    return errorResponse(
      "Please enter a valid name (up to 100 characters).",
      400,
    );
  }
  if (data.email !== undefined && typeof data.email !== "string") {
    return errorResponse(
      "Please enter a valid email address or leave it blank.",
      400,
    );
  }
  if (
    email &&
    (email.length > 254 ||
      !/^[^\s@,<>;"\\]+@[^\s@,<>;"\\]+\.[^\s@,<>;"\\]+$/.test(email))
  ) {
    return errorResponse(
      "Please enter a valid email address or leave it blank.",
      400,
    );
  }
  if (!category) return errorResponse("Please select a valid category.", 400);
  if (!message || message.length > 5000) {
    return errorResponse(
      "Please enter a message (up to 5,000 characters).",
      400,
    );
  }
  if (!token || token.length > 2048) {
    return errorResponse("Please complete the verification challenge.", 400);
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  const mail = getMailConfig();

  if (!secret || !mail) {
    return errorResponse(
      "Feedback is temporarily unavailable. Please try again later.",
      503,
    );
  }

  try {
    const verification = await fetch(TURNSTILE_URL, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });

    if (!verification.ok) throw new Error("Turnstile unavailable");

    const result: { success?: boolean; action?: string } =
      await verification.json();
    if (!result.success || result.action !== "feedback") {
      return errorResponse(
        "Verification failed or expired. Please complete it again.",
        400,
      );
    }
  } catch {
    return errorResponse(
      "Verification is unavailable right now. Please try again.",
      503,
    );
  }

  const transport = nodemailer.createTransport({
    host: mail.host,
    port: mail.port,
    secure: mail.secure,
    requireTLS: !mail.secure,
    auth: { user: mail.user, pass: mail.pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });

  try {
    await transport.sendMail({
      from: mail.from,
      to: mail.to,
      ...(email ? { replyTo: email } : {}),
      subject: `[Intro Skipper] ${category}`,
      text: [
        "New Intro Skipper feedback",
        "",
        `Name: ${name}`,
        `Email: ${email || "Not provided"}`,
        `Category: ${category}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });
    return Response.json({ success: true });
  } catch {
    console.error("Intro Skipper feedback email could not be sent.");
    return errorResponse(
      "Your feedback could not be sent. Please try again.",
      502,
    );
  } finally {
    transport.close();
  }
}
