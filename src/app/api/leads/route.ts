/**
 * POST /api/leads
 * Receives an enquiry from the contact form, validates it, applies a basic
 * in-memory rate limit, then sends it to Google Sheets and/or email.
 */
import { NextResponse } from "next/server";
import { validateLeadPayload } from "@/lib/lead-validation";
import { deliverLead } from "@/lib/notify";

// Node.js runtime gives us fetch timeouts and works well on Vercel.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 32_768;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5; // valid enquiries per IP per window

/**
 * Best-effort rate limit for a single server instance. Vercel can start more
 * than one instance, so this slows casual spam but is not a hard global limit.
 * For stronger protection later, add a shared store such as Upstash Redis.
 */
const recentRequests = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const fresh = (recentRequests.get(key) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );

  if (fresh.length >= RATE_LIMIT_MAX) {
    recentRequests.set(key, fresh);
    return true;
  }

  fresh.push(now);
  recentRequests.set(key, fresh);

  // Keep the map from growing forever on a long-running server.
  if (recentRequests.size > 5000) {
    for (const [entryKey, times] of recentRequests) {
      if (times.every((time) => now - time >= RATE_LIMIT_WINDOW_MS)) {
        recentRequests.delete(entryKey);
      }
    }
  }

  return false;
}

function getClientKey(request: Request): string {
  // On Vercel, x-forwarded-for is set by the platform. In local dev it may be absent.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function errorResponse(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json(
    { ok: false, message, ...extra },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  // 1. Reject very large bodies before reading them.
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return errorResponse("Request is too large.", 413);
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return errorResponse("Invalid request.", 400);
  }
  if (rawText.length > MAX_BODY_BYTES) {
    return errorResponse("Request is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawText);
  } catch {
    return errorResponse("Invalid request.", 400);
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return errorResponse("Invalid request.", 400);
  }

  // 2. Honeypot: real visitors never see or fill this field. Pretend it worked.
  const honeypot = (payload as Record<string, unknown>).website;
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  }

  // 3. Validate every field on the server.
  const validation = validateLeadPayload(payload);
  if (!validation.ok) {
    return errorResponse("Please check the highlighted fields and try again.", 400, {
      fieldErrors: validation.errors,
    });
  }

  // 4. Limit repeated valid submissions from the same connection.
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many enquiries from this connection. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(RATE_LIMIT_WINDOW_MS / 1000),
        },
      },
    );
  }

  // 5. Deliver the lead.
  const delivery = await deliverLead(validation.data);

  if (!delivery.configured) {
    // Local development without keys: show the success screen and log the lead
    // in the terminal so the full flow can be tested before signing up for services.
    if (process.env.NODE_ENV !== "production") {
      console.info("[leads] No provider configured (development only). Enquiry:", validation.data);
      return NextResponse.json(
        { ok: true, mode: "development" },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    console.error(
      "[leads] Lead capture is not configured. Set GOOGLE_SHEETS_WEBHOOK_URL and/or RESEND_API_KEY, RESEND_FROM, LEAD_NOTIFY_EMAIL.",
    );
    return errorResponse(
      "Our enquiry form is not ready yet. Please contact us on WhatsApp or by email.",
      503,
    );
  }

  const failed = delivery.results.filter((result) => !result.ok);
  for (const result of failed) {
    // Log the channel and reason only. Do not log medical details or personal data.
    console.error(`[leads] ${result.channel} delivery failed: ${result.error}`);
  }

  // Success needs only one channel. If both fail, ask the visitor to try again.
  if (failed.length === delivery.results.length) {
    return errorResponse(
      "We could not send your enquiry right now. Please try again, or contact us on WhatsApp or by email.",
      502,
    );
  }

  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
