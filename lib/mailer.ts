import "server-only"

import nodemailer, { type Transporter } from "nodemailer"

// SMTP credentials are server-only: they grant the ability to send AS us, so
// they must never carry a NEXT_PUBLIC_ prefix (that would inline them into the
// browser bundle).
const SMTP_HOST = process.env.SMTP_HOST
const SMTP_PORT = Number(process.env.SMTP_PORT ?? 465)
const SMTP_USER = process.env.SMTP_USER

// Google displays app passwords as four space-separated groups while SMTP
// expects the bare 16 characters, so spaces are stripped for Gmail only.
// Other providers allow spaces in a real password, and stripping them there
// would cause an auth failure that looks like a wrong password.
const rawPass = process.env.SMTP_PASS ?? process.env.SMTP_PASSWORD
const isGmail = (process.env.SMTP_HOST ?? "").includes("gmail")
const SMTP_PASS = isGmail ? rawPass?.replace(/\s+/g, "") : rawPass

/** Where enquiries are delivered. Falls back to the sending account. */
export const CONTACT_TO = process.env.CONTACT_TO ?? SMTP_USER

/**
 * Configurable rather than hardcoded, so switching provider or sending address
 * is an env change only. Note Gmail rewrites this to the authenticated account
 * unless the address is a verified alias; most other providers send it as-is.
 */
const SMTP_FROM = process.env.SMTP_FROM ?? SMTP_USER

export const isMailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS)

// Created once per server instance so the connection pool is reused rather
// than renegotiating TLS on every submission.
let transporter: Transporter | null = null

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      // Port 465 is implicit TLS; 587 upgrades via STARTTLS. Cloud Run blocks
      // port 25 outright, so that is never a valid option here.
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      pool: true,
      maxConnections: 1,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    })
  }
  return transporter
}

export type MailMessage = {
  subject: string
  /** Plain-text alternative. Always sent alongside the HTML: text-only clients
   *  need it, and HTML-only mail scores worse with spam filters. */
  text: string
  html?: string
  /** The visitor's address, so replying from the inbox reaches them. */
  replyTo?: string
}

export async function sendMail({ subject, text, html, replyTo }: MailMessage) {
  if (!isMailConfigured) throw new Error("SMTP is not configured")

  await getTransporter().sendMail({
    from: `"ParkVahan" <${SMTP_FROM}>`,
    to: CONTACT_TO,
    replyTo,
    subject,
    text,
    html,
  })
}
