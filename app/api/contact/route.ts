import { isMailConfigured, sendMail } from "@/lib/mailer"
import { renderEnquiryEmail, renderWaitlistEmail } from "@/lib/email-template"
import { contactPayloadSchema } from "@/lib/validation"

// Nodemailer opens a TCP/TLS socket to the SMTP server, which the Edge runtime
// cannot do.
export const runtime = "nodejs"


// Per-IP throttle. In-memory, so it resets on deploy and is per-instance —
// enough to stop casual abuse, not a substitute for a shared store if this
// ever needs to be strict.
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

function clientIp(req: Request) {
  const fwd = req.headers.get("x-forwarded-for")
  return fwd?.split(",")[0]?.trim() || "unknown"
}

export async function POST(req: Request) {
  if (rateLimited(clientIp(req))) {
    return Response.json({ ok: false, reason: "rate_limited" }, { status: 429 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return Response.json({ ok: false, reason: "invalid_json" }, { status: 400 })
  }

  const parsed = contactPayloadSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ ok: false, reason: "invalid_input" }, { status: 400 })
  }

  const { kind, name, email, phone, interest, message, company } = parsed.data

  // A filled honeypot is a bot. Answer 200 so it cannot tell it was caught.
  if (company) return Response.json({ ok: true })

  if (!isMailConfigured) {
    return Response.json({ ok: false, reason: "not_configured" }, { status: 503 })
  }

  const mail =
    kind === "waitlist"
      ? renderWaitlistEmail({ email, phone })
      : renderEnquiryEmail({ name, email, phone, interest, message })

  try {
    await sendMail({ ...mail, replyTo: email })
    return Response.json({ ok: true })
  } catch (err) {
    console.error("[contact] send failed:", err)
    return Response.json({ ok: false, reason: "send_failed" }, { status: 502 })
  }
}
