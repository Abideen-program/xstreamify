import { NextRequest, NextResponse } from "next/server";
import { addSignup, countSignups } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: { email?: unknown };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  const { alreadyExists } = await addSignup(email);

  if (alreadyExists) {
    return NextResponse.json({ message: "You're already on the list." }, { status: 200 });
  }

  return NextResponse.json(
    { message: "You're on the list. We'll email you when your vault is ready." },
    { status: 201 }
  );
}

export async function GET() {
  // Lightweight admin/debug endpoint — protect or remove before shipping publicly.
  return NextResponse.json({ count: await countSignups() });
}

