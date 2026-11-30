import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const str = (k: string) => (typeof body[k] === "string" ? body[k].trim() : "");
  const name = str("name");
  const email = str("email");
  const subject = str("subject");
  const area = str("area") || "General Inquiry";
  const message = str("message");

  if (name.length < 2 || !EMAIL_RE.test(email) || subject.length < 2 || message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please provide your name, a valid email address, a subject, and a message of at least 10 characters.",
      },
      { status: 400 }
    );
  }

  // Only claim delivery when an outbound webhook transport is configured.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({
      ok: true,
      delivered: false,
      mode: "preview_validated",
      summary: `Validated locally for ${name} (${email}) — ${subject} [${area}]`,
    });
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, area, message, submittedAt: new Date().toISOString() }),
    });
    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, delivered: false, error: "Configured mail webhook rejected the submission." },
        { status: 502 }
      );
    }
    return NextResponse.json({
      ok: true,
      delivered: true,
      mode: "webhook_delivered",
      summary: `${subject} — ${area}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, delivered: false, error: "Unable to reach the configured contact delivery endpoint." },
      { status: 502 }
    );
  }
}
