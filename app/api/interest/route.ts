import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INTEREST_FROM_EMAIL; // e.g. "VAREL <hello@yourdomain.com>"
  const to = process.env.INTEREST_TO_EMAIL; // where signups land

  // Graceful degrade: until email env vars are configured, log and succeed
  // so the form works end-to-end in dev without secrets.
  if (!apiKey || !from || !to) {
    console.log("[interest] new signup (email not configured):", { name, email });
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `New interest: ${name}`,
        text: `Name: ${name}\nEmail: ${email}`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[interest] Resend error:", res.status, detail);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 502 },
      );
    }

    // Log Resend's message id: acceptance is not delivery, and without the id
    // there is no way to trace a signup that never landed in the inbox.
    const sent = (await res.json().catch(() => null)) as { id?: string } | null;
    console.log("[interest] queued with Resend:", {
      id: sent?.id ?? "unknown",
      to,
      name,
      email,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[interest] send failed:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 },
    );
  }
}
