import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  brief?: string;
  budget?: string;
  scope?: string[];
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const { name, email, brief } = body;
  if (!name || !email || !brief) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email address." },
      { status: 400 }
    );
  }
  if (brief.length < 20) {
    return NextResponse.json(
      { ok: false, error: "Tell me a bit more (min. 20 characters)." },
      { status: 400 }
    );
  }

  // In production, wire this to Resend / Postmark / SES / Slack / your CRM.
  // For now we log the submission and return a success envelope so the UI
  // can demonstrate the full flow.
  // eslint-disable-next-line no-console
  console.log("[contact] new brief", {
    name,
    email,
    company: body.company,
    budget: body.budget,
    scope: body.scope,
    brief: brief.slice(0, 240),
    at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
