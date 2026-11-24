import { track } from "@vercel/analytics/react";

export function trackBookingClick() {
  track("booking_click");
}

export function trackFormSubmitted(form: "contact" | "speaker") {
  track("form_submitted", { form });
}
