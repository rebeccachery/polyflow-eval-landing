import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-8 px-8 py-10 pb-14 text-sm text-label-muted">
        <div className="flex max-w-[520px] flex-col gap-2">
          <span className="font-heading text-[17px] font-bold text-ink">Polyflow</span>
          <span>Haitian Creole first. More under-resourced languages next.</span>
          <span>
            Public benchmark built from the CMU Haitian Creole Speech Databases (Carnegie
            Mellon University, 2010), with changes listed in each release.
          </span>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <Link href="/benchmark" className="text-ink">
            Benchmark
          </Link>
          <Link href="/methodology" className="text-ink">
            Methodology
          </Link>
          <Link href="/contribute" className="text-ink">
            For speakers
          </Link>
          <Link href="/privacy" className="text-ink">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
