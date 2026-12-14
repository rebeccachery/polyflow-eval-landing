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
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 120 120">
            <rect x="0" y="0" width="120" height="120" rx="24" fill="#0E1B3D" />
            <g transform="translate(6 33) scale(0.9)" fill="none" strokeLinecap="round">
              <path d="M18 48H102" stroke="#FFFFFF" strokeWidth="10" />
              <path
                d="M30 48v-14M42 48v-24M66 48v-20M78 48v-28M90 48v-12"
                stroke="#FFFFFF"
                strokeWidth="10"
              />
              <path d="M54 48v-36" stroke="#0F9D7A" strokeWidth="10" />
            </g>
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
