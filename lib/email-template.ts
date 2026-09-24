// Email markup is deliberately old-fashioned: tables for layout and inline
// styles only. Mail clients strip <style> blocks, ignore flexbox and grid, and
// Outlook renders through Word, so anything more modern breaks somewhere.

/** Subject lines are a mail header: strip anything that could split it. */
function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim()
}

/** User input goes into HTML, so it must be escaped before it is interpolated. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

const BRAND = "#feae06"
const INK = "#09090b"
const MUTED = "#6b7280"
const LINE = "#e5e7eb"

function formatTimestamp(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date)
}

function row(label: string, value: string, isLink?: "email" | "tel") {
  const safe = escapeHtml(value)
  const inner =
    isLink === "email"
      ? `<a href="mailto:${safe}" style="color:${INK};text-decoration:none;border-bottom:1px solid ${BRAND};">${safe}</a>`
      : isLink === "tel"
        ? `<a href="tel:${safe.replace(/\s/g, "")}" style="color:${INK};text-decoration:none;border-bottom:1px solid ${BRAND};">${safe}</a>`
        : safe

  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid ${LINE};width:130px;vertical-align:top;font:600 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${MUTED};">${escapeHtml(label)}</td>
      <td style="padding:10px 0;border-bottom:1px solid ${LINE};font:400 15px/1.5 Arial,Helvetica,sans-serif;color:${INK};">${inner}</td>
    </tr>`
}

function shell(badge: string, rows: string, extra: string, footer: string) {
  return `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#f4f4f5;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid ${LINE};border-radius:12px;overflow:hidden;">
        <tr>
          <td style="background:${INK};padding:20px 28px;">
            <span style="font:700 18px/1 Arial,Helvetica,sans-serif;color:#ffffff;">Park</span><span style="font:700 18px/1 Arial,Helvetica,sans-serif;color:${BRAND};">Vahan</span>
            <span style="float:right;font:600 11px/1.6 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${BRAND};">${escapeHtml(badge)}</span>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 28px 8px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
          </td>
        </tr>
        ${extra}
        <tr>
          <td style="padding:16px 28px 24px;font:400 12px/1.6 Arial,Helvetica,sans-serif;color:${MUTED};border-top:1px solid ${LINE};">${footer}</td>
        </tr>
      </table>
    </td></tr>
  </table>
</body></html>`
}

export type EnquiryInput = {
  name?: string
  email: string
  phone?: string
  interest?: string
  message?: string
  receivedAt?: Date
}

export function renderEnquiryEmail(input: EnquiryInput) {
  const at = input.receivedAt ?? new Date()
  const name = input.name?.trim() || "Unnamed"
  const message = input.message?.trim() || "(no message)"

  const subject = headerSafe(`ParkVahan enquiry — ${name}`)

  const text = [
    "New enquiry from the ParkVahan website",
    "",
    `Name:          ${name}`,
    `Email:         ${input.email}`,
    `Phone:         ${input.phone?.trim() || "—"}`,
    `Interested in: ${input.interest?.trim() || "—"}`,
    `Received:      ${formatTimestamp(at)} IST`,
    "",
    "Message",
    "-------",
    message,
    "",
    `Reply to this email to respond to ${name} directly.`,
  ].join("\n")

  const rows =
    row("Name", name) +
    row("Email", input.email, "email") +
    row("Phone", input.phone?.trim() || "—", input.phone?.trim() ? "tel" : undefined) +
    row("Interested in", input.interest?.trim() || "—") +
    row("Received", `${formatTimestamp(at)} IST`)

  const messageBlock = `
    <tr>
      <td style="padding:16px 28px 0;">
        <div style="font:600 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:${MUTED};padding-bottom:8px;">Message</div>
        <div style="background:#fafafa;border:1px solid ${LINE};border-left:3px solid ${BRAND};border-radius:8px;padding:14px 16px;font:400 15px/1.6 Arial,Helvetica,sans-serif;color:${INK};white-space:pre-wrap;">${escapeHtml(message)}</div>
      </td>
    </tr>`

  const footer = `Reply to this email to respond to ${escapeHtml(name)} directly — the reply-to address is already set to theirs.`

  return { subject, text, html: shell("New enquiry", rows, messageBlock, footer) }
}

export type WaitlistInput = { email: string; phone?: string; receivedAt?: Date }

export function renderWaitlistEmail(input: WaitlistInput) {
  const at = input.receivedAt ?? new Date()
  const subject = "ParkVahan waitlist signup"

  const text = [
    "New waitlist signup",
    "",
    `Email:    ${input.email}`,
    `Phone:    ${input.phone?.trim() || "—"}`,
    `Received: ${formatTimestamp(at)} IST`,
  ].join("\n")

  const rows =
    row("Email", input.email, "email") +
    row("Phone", input.phone?.trim() || "—", input.phone?.trim() ? "tel" : undefined) +
    row("Received", `${formatTimestamp(at)} IST`)

  return {
    subject,
    text,
    html: shell("Waitlist signup", rows, "", "Someone asked to be told when ParkVahan launches."),
  }
}
