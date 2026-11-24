import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { formSubmissionSchema } from "@/lib/forms-schema";
import { sendFormNotification } from "@/lib/email";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = formSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission", issues: (parsed.error as ZodError).issues },
      { status: 400 }
    );
  }

  try {
    await sendFormNotification(parsed.data);
  } catch (error) {
    console.error("Failed to send form notification", error);
    return NextResponse.json(
      { error: "We couldn't send your submission. Please try again shortly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
