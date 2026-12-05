import { NextResponse } from "next/server";
import { partnerSchema } from "@/lib/validation";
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

  const parsed = partnerSchema.safeParse(json);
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

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const result = await deliverSubmission("partner", parsed.data as Record<string, string>);

  if (!result.ok) {
    console.error("[partner] delivery failed:", result.error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't submit your enquiry right now. Please try again, or email us directly at payconnect48@gmail.com.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, via: result.via });
}
