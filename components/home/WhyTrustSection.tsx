import { TrustGrid } from "@/components/methodology/TrustGrid";

export function WhyTrustSection() {
  return (
    <section id="methodology" className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-16 sm:py-22">
      <div className="flex max-w-[760px] flex-col gap-4">
        <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
          Why trust our numbers
        </p>
        <h2 className="font-heading text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1]">
          Built to catch the ways evaluation goes wrong.
        </h2>
      </div>
      <TrustGrid />
    </section>
  );
}
