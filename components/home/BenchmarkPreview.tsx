import Link from "next/link";
import { BenchmarkTable } from "@/components/benchmark/BenchmarkTable";

export function BenchmarkPreview() {
  return (
    <section id="benchmark" className="border-y border-border bg-surface">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-16 sm:py-22 lg:flex-row lg:gap-14">
        <div className="flex w-full min-w-0 flex-1 lg:basis-[340px] flex-col gap-4">
          <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
            Public benchmark
          </p>
          <h2 className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[40px] sm:leading-[1.1]">
            Haitian Creole ASR benchmark v0
          </h2>
          <p className="text-base leading-[1.6] text-body-muted">
            Open speech models on the CMU Haitian Creole test split, re-split so no speaker or
            sentence crosses from training into test.
          </p>
          <Link href="/benchmark" className="mt-2 text-base font-semibold">
            Read the full results and caveats →
          </Link>
        </div>
        <div className="flex w-full min-w-0 flex-[2] lg:basis-[560px] flex-col gap-4">
          <BenchmarkTable />
          <p className="text-[13px] leading-[1.6] text-label-muted">
            Results are added after the first full run. Models whose training data includes
            CMU recordings are listed separately, as not comparable. Confidence intervals come
            from resampling speakers.
          </p>
        </div>
      </div>
    </section>
  );
}
