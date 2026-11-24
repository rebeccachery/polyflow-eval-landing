import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { TrustGrid } from "@/components/methodology/TrustGrid";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How Polyflow splits data, tracks contamination, checks references by ear, and keeps results reproducible.",
};

export default function MethodologyPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-16 sm:py-22">
        <div className="flex max-w-[760px] flex-col gap-4">
          <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
            Why trust our numbers
          </p>
          <h1 className="font-heading text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Built to catch the ways evaluation goes wrong.
          </h1>
        </div>
        <TrustGrid />
        <div className="flex max-w-[760px] flex-col gap-3 border-t border-border pt-8 text-sm leading-[1.6] text-body-muted">
          <h2 className="text-base font-semibold text-ink">Splits</h2>
          <p>
            The CMU Haitian Creole corpus is re-split by speaker: 82 speakers in train, 10 in
            dev, 15 in test, with no speaker or sentence crossing between them.
          </p>
          <h2 className="text-base font-semibold text-ink">Contamination</h2>
          <p>
            Before scoring a model, we check whether its training data is known or likely to
            include the CMU corpus, and report affected models separately from the main table.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
