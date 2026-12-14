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
          Models whose training data includes CMU recordings are listed separately below, as
          not comparable. Confidence intervals come from resampling speakers.
        </p>

        {/* Contamination-flagged models, from polyflow-eval reports/asr/cmu_ht_v0/asr_report.json */}
        <div className="flex max-w-[760px] flex-col gap-3">
          <h2 className="text-base font-semibold text-ink">
            Models trained on CMU data (not comparable)
          </h2>
          <p className="text-sm leading-[1.6] text-body-muted">
            Their model cards list CMU Haitian Creole recordings in training, so they may have
            seen these test clips. Shown for completeness only.
          </p>
          <div className="w-full min-w-0 overflow-x-auto rounded-card border border-border">
            <table className="w-full min-w-[520px] border-collapse text-[15px]">
              <thead>
                <tr className="bg-surface-sunken text-left text-xs uppercase tracking-[0.04em] text-label-muted">
                  <th className="px-5 py-3.5 font-semibold">Model</th>
                  <th className="px-4 py-3.5 font-semibold">WER ↓</th>
                  <th className="px-4 py-3.5 font-semibold">95% CI</th>
                  <th className="px-4 py-3.5 font-semibold">CER ↓</th>
                  <th className="px-5 py-3.5 font-semibold">Real-time factor</th>
                </tr>
              </thead>
              <tbody className="font-mono text-sm">
                <tr className="border-t border-row-border">
                  <td className="px-5 py-3.5 font-sans">phatjmo/whisper-medium-hat</td>
                  <td className="px-4 py-3.5">0.1%</td>
                  <td className="px-4 py-3.5 text-label-muted">[0.0, 0.4]</td>
                  <td className="px-4 py-3.5">0.1%</td>
                  <td className="px-5 py-3.5">0.098</td>
                </tr>
                <tr className="border-t border-row-border">
                  <td className="px-5 py-3.5 font-sans">jsbeaudry/Oswald-ASR-0.6-V2</td>
                  <td className="px-4 py-3.5">4.6%</td>
                  <td className="px-4 py-3.5 text-label-muted">[3.4, 6.5]</td>
                  <td className="px-4 py-3.5">2.0%</td>
                  <td className="px-5 py-3.5">0.203</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex max-w-[760px] flex-col gap-3 border-t border-border pt-8 text-sm leading-[1.6] text-body-muted">
          <h2 className="text-base font-semibold text-ink">Caveats</h2>
          <p>
            This split comes from the CMU Haitian Creole Speech Databases (Carnegie Mellon
            University, 2010). We checked and re-split 4,473 public recordings across 107
            speakers (82 train, 10 dev, 15 test), with no speaker shared across splits.
          </p>
          <p>
            References are the corpus&apos;s own transcripts, spot-checked but not fully
            human-verified: a reviewer listened to 50 randomly sampled test clips and rejected
            none (0.0%, 95% CI [0.0, 7.1]).
          </p>
          <p>
            Full per-model error breakdowns (by region, gender, error type and latency) are in
            the underlying report. See <a href="/methodology">methodology</a> for how splits,
            contamination and reproducibility are handled.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
