import { NextRequest, NextResponse } from "next/server";
import { getContactFormSchema } from "@/lib/validators";
import type { Locale } from "@/i18n/config";
import { getApiMessages } from "@/i18n/api-messages";
import { sendContactEmail } from "@/lib/resend";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const locale: Locale = body?.locale === "en" ? "en" : "es";
  const api = getApiMessages(locale);

  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    const { allowed, remaining } = checkRateLimit(ip);

    if (!allowed) {
      return NextResponse.json(
        { error: api.rateLimit },
        {
          status: 429,
          headers: { "X-RateLimit-Remaining": String(remaining) },
        }
      );
    }

    const { locale: _locale, ...formData } = body ?? {};
    const result = getContactFormSchema(locale).safeParse(formData);

    if (!result.success) {
      const firstError = result.error.issues[0]?.message ?? api.invalidData;
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: api.emailNotConfigured },
        { status: 500 }
      );
    }

    const { error } = await sendContactEmail(result.data);

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: api.sendFailed },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true },
      { headers: { "X-RateLimit-Remaining": String(remaining) } }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: api.serverError },
      { status: 500 }
    );
  }
}
