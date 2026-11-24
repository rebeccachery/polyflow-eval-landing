import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";

export function SpeakersBand() {
  return (
    <section id="speakers" className="bg-dark-band text-dark-band-text">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-10 px-8 py-16 sm:py-22 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex w-full min-w-0 flex-[2] lg:basis-[520px] flex-col gap-4">
          <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-dark-band-muted">
            Built with native speakers
          </p>
          <h2 className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1]">
            The people who speak it decide what &ldquo;correct&rdquo; means.
          </h2>
          <p className="max-w-[620px] text-lg leading-[1.6] text-dark-band-body">
            Haitian Creole speakers record, transcribe and review our test data, and they are{" "}
            <Placeholder note="Rebecca to confirm compensation claim">paid</Placeholder> for it.
            We work with communities in{" "}
            <Placeholder note="Rebecca to confirm these cities">
              NYC, Miami, Montreal and Haiti
            </Placeholder>
            .
          </p>
        </div>
        <div className="flex w-full min-w-0 flex-1 lg:basis-[300px] flex-col gap-3">
          <Link
            href="/contribute"
            className="rounded-control bg-background px-[22px] py-[15px] text-center text-base font-semibold text-ink no-underline"
          >
            Become a speaker or reviewer
          </Link>
          <p className="text-center text-sm text-dark-band-muted">
            <Placeholder note="Rebecca to confirm compensation claim">Paid</Placeholder>, remote,
            with consent on every recording.
          </p>
        </div>
      </div>
    </section>
  );
}
