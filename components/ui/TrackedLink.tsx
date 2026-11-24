"use client";

import { trackBookingClick } from "@/lib/analytics";

type TrackedLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/** Anchor that fires the booking_click analytics event before navigating. */
export function TrackedLink({ href, onClick, ...props }: TrackedLinkProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        trackBookingClick();
        onClick?.(event);
      }}
      {...props}
    />
  );
}
