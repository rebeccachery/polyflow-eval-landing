export const bookingUrl = process.env.BOOKING_URL ?? "#";

export const resendApiKey = process.env.RESEND_API_KEY;

export const notifyEmail = process.env.NOTIFY_EMAIL;

// Resend's shared sending domain, usable before a custom domain is verified.
// Swap for a verified "Polyflow <...>" address once one exists.
export const resendFromEmail =
  process.env.RESEND_FROM_EMAIL ?? "Polyflow Eval <onboarding@resend.dev>";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
