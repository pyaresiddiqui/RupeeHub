import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { deliverSubmission } from "@/lib/submissions";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }

  // Honeypot: silently accept to avoid tipping off bots, but do not deliver.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const result = await deliverSubmission("contact", parsed.data as Record<string, string>);

  if (!result.ok) {
    console.error("[contact] delivery failed:", result.error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't send your message right now. Please try again, or email us directly at payconnect48@gmail.com.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, via: result.via });
}
