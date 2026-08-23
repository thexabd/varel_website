import { NextResponse } from "next/server";
import { createHash } from "crypto";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mailchimp keys carry their datacenter as a suffix ("...-us21"), and every
// request has to go to that datacenter's host or it 401s. Derive it rather than
// asking for the same fact twice, but allow an override for odd key formats.
function serverPrefix(apiKey: string): string | null {
  const explicit = process.env.MAILCHIMP_SERVER_PREFIX;
  if (explicit) return explicit;
  const suffix = apiKey.split("-").pop();
  return suffix && suffix !== apiKey ? suffix : null;
}

// The form takes one name field, but the audience has FNAME and LNAME. Keep
// them separate so a *|FNAME|* merge tag in a later campaign greets "Jane" and
// not "Jane Doe"; a single-word name simply leaves LNAME empty.
function splitName(name: string): { FNAME: string; LNAME: string } {
  const gap = name.indexOf(" ");
  if (gap === -1) return { FNAME: name, LNAME: "" };
  return { FNAME: name.slice(0, gap), LNAME: name.slice(gap + 1).trim() };
}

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

  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;

  // Graceful degrade: until the Mailchimp env vars are configured, log and
  // succeed so the form works end-to-end in dev without secrets.
  if (!apiKey || !audienceId) {
    console.log("[interest] new signup (mailchimp not configured):", { name, email });
    return NextResponse.json({ ok: true });
  }

  const dc = serverPrefix(apiKey);
  if (!dc) {
    console.error("[interest] cannot derive datacenter from MAILCHIMP_API_KEY");
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 },
    );
  }

  try {
    const res = await fetch(
      `https://${dc}.api.mailchimp.com/3.0/lists/${encodeURIComponent(audienceId)}/members`,
      {
        method: "POST",
        headers: {
          // Any username works; the API key is the password.
          Authorization: `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email_address: email,
          status: "subscribed",
          merge_fields: splitName(name),
        }),
      },
    );

    if (!res.ok) {
      const detail = (await res.json().catch(() => null)) as
        | { title?: string; detail?: string }
        | null;

      // Signing up twice is not a user error. Mailchimp 400s on a duplicate,
      // but from the visitor's side they are on the list either way.
      if (detail?.title === "Member Exists") {
        console.log("[interest] already subscribed:", { email });
        return NextResponse.json({ ok: true });
      }

      // Someone who previously unsubscribed cannot be re-added via the API for
      // compliance reasons. Nothing the visitor can fix, so do not show an error
      // that implies they typed something wrong.
      if (detail?.title === "Forgotten Email Not Subscribed") {
        console.warn("[interest] previously unsubscribed, needs manual re-opt-in:", { email });
        return NextResponse.json({ ok: true });
      }

      console.error("[interest] Mailchimp error:", res.status, detail?.title, detail?.detail);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 502 },
      );
    }

    // The contact id is the md5 of the lowercased address; log it so a signup
    // can be found in the audience without a search.
    const id = createHash("md5").update(email.toLowerCase()).digest("hex");
    console.log("[interest] subscribed to Mailchimp audience:", { id, name, email });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[interest] subscribe failed:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 502 },
    );
  }
}
