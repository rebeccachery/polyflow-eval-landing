import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { BenchmarkTable } from "@/components/benchmark/BenchmarkTable";

export const metadata: Metadata = {
  title: "Haitian Creole ASR benchmark v0",
  description:
    "Open speech models on the CMU Haitian Creole test split, re-split so no speaker or sentence crosses from training into test.",
};

export default function BenchmarkPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 py-16 sm:py-22">
        <div className="flex max-w-[760px] flex-col gap-4">
          <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
            Public benchmark
          </p>
          <h1 className="font-heading text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Haitian Creole ASR benchmark v0
          </h1>
          <p className="text-lg leading-[1.6] text-body-muted">
            Open speech models on the CMU Haitian Creole test split, re-split so no speaker or
            sentence crosses from training into test.
          </p>
        </div>

        <BenchmarkTable />

        <p className="max-w-[760px] text-sm leading-[1.6] text-label-muted">
          Results are added after the first full run. Models whose training data includes CMU
          recordings are listed separately, as not comparable. Confidence intervals come from
          resampling speakers.
        </p>

        <div className="flex max-w-[760px] flex-col gap-3 border-t border-border pt-8 text-sm leading-[1.6] text-body-muted">
          <h2 className="text-base font-semibold text-ink">Caveats</h2>
          <p>
            This split comes from the CMU Haitian Creole Speech Databases (Carnegie Mellon
            University, 2010). We checked and re-split 4,473 public recordings across 107
            speakers (82 train, 10 dev, 15 test), with no speaker shared across splits.
          </p>
          <p>
            Full per-model results, error breakdowns and the contamination list will appear
            here after the first full benchmark run. See{" "}
            <a href="/methodology">methodology</a> for how splits, contamination and
            reproducibility are handled.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
