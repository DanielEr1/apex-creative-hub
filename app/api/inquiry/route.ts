import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { inquiries } from "@/lib/db/schema"
import { budgets, services } from "@/lib/site"
import { collectFieldErrors, inquirySchema } from "@/lib/validation"

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 6
const requestLog = new Map<string, number[]>()

// Best-effort per-instance throttle to blunt form spam. Durable rate limiting
// would belong at the edge, this keeps a single burst from reaching Postgres.
function isRateLimited(key: string) {
  const now = Date.now()
  const recent = (requestLog.get(key) ?? []).filter((time) => now - time < WINDOW_MS)

  if (recent.length >= MAX_PER_WINDOW) {
    requestLog.set(key, recent)
    return true
  }

  recent.push(now)
  requestLog.set(key, recent)

  if (requestLog.size > 5000) {
    for (const [entryKey, times] of requestLog) {
      if (times.every((time) => now - time >= WINDOW_MS)) requestLog.delete(entryKey)
    }
  }

  return false
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? ""
  const clientKey =
    forwardedFor.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, message: "Too many messages in a short time. Please try again in a few minutes." },
      { status: 429 },
    )
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 })
  }

  const parsed = inquirySchema.safeParse(payload)
  if (!parsed.success) {
    const fieldErrors = collectFieldErrors(parsed.error.issues)
    delete fieldErrors.website
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", fieldErrors },
      { status: 400 },
    )
  }

  const data = parsed.data

  // Honeypot field: accept silently so bots believe the submission succeeded.
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 201 })
  }

  const service = services.find((item) => item.id === data.service)
  const budget = budgets.find((item) => item.id === data.budget)
  if (!service || !budget) {
    return NextResponse.json(
      { ok: false, message: "Please choose a service and an estimated budget." },
      { status: 400 },
    )
  }

  try {
    await db.insert(inquiries).values({
      fullName: data.fullName,
      email: data.email,
      company: data.company ? data.company : null,
      service: service.title,
      budget: budget.label,
      description: data.description,
      source: "website",
    })

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error("[inquiry] Failed to store inquiry", error)
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong on our side. Please try again, or email us directly.",
      },
      { status: 500 },
    )
  }
}
