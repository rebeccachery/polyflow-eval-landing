import Link from "next/link";
import { bookingUrl } from "@/lib/env";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function Nav() {
  return (
    <header className="border-b border-border bg-background">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-8 py-[18px]"
      >
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="1" y="1" width="26" height="26" rx="7" stroke="#12151A" strokeWidth="2" />
            <path
              d="M7 17c2-6 4-6 5 0s3 6 5 0 3-6 4-2"
              stroke="#1D4ED8"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-heading text-xl font-bold tracking-[-0.01em]">Polyflow</span>
          <span className="rounded-md border border-border px-[7px] py-0.5 font-mono text-xs text-label-muted">
            eval
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-7 text-[15px]">
          <Link href="/benchmark" className="text-ink no-underline hover:text-accent">
            Benchmark
          </Link>
          <Link href="/methodology" className="text-ink no-underline hover:text-accent">
            Methodology
          </Link>
          <Link href="/contribute" className="text-ink no-underline hover:text-accent">
            For speakers
          </Link>
          <TrackedLink
            href={bookingUrl}
            className="rounded-control bg-accent px-[18px] py-3 font-semibold text-white no-underline hover:bg-accent-hover"
          >
            Book a call
          </TrackedLink>
        </div>
      </nav>
    </header>
  );
}
