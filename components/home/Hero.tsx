import { SampleReportCard } from "@/components/home/SampleReportCard";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-[1200px] flex-col items-start gap-10 px-8 py-16 sm:py-20 lg:flex-row lg:items-center lg:gap-14 lg:py-22 lg:pb-18"
    >
      <div className="flex w-full min-w-0 flex-1 lg:basis-[480px] flex-col gap-6">
        <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-label-muted">
          Speech AI evaluation · Haitian Creole first
        </p>
        <h1 className="font-heading text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[46px] lg:text-[60px] lg:leading-[1.04] lg:tracking-[-0.025em]">
          Know how well your speech AI really works in Haitian Creole.
        </h1>
        <p className="max-w-[560px] text-[17px] leading-[1.55] text-body-muted sm:text-[19px]">
          Independent benchmarks for under-resourced languages, built on held-out recordings
          from native speakers. You get numbers you can defend, not a vendor&rsquo;s own
          claims.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-control bg-accent px-[22px] py-[15px] text-base font-semibold text-white no-underline hover:bg-accent-hover"
          >
            Get your model evaluated
          </a>
          <a
            href="#benchmark"
            className="rounded-control border border-ink px-[21px] py-[14px] text-base font-semibold text-ink no-underline"
          >
            See the benchmark
          </a>
        </div>
        <p className="mt-2 text-sm text-label-muted">
          <span lang="ht" className="italic">
            Mwen pale kreyòl.
          </span>{" "}
          — I speak Creole. Your model should too.
        </p>
      </div>

      <SampleReportCard />
    </section>
  );
}
