import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { SpeakerForm } from "@/components/forms/SpeakerForm";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = {
  title: "For speakers",
  description:
    "Sign up to record, transcribe or review Haitian Creole speech data for Polyflow's evaluation sets.",
};

export default function ContributePage() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-16 sm:py-22 lg:flex-row lg:gap-14">
        <div className="flex w-full min-w-0 flex-1 lg:basis-[460px] flex-col gap-4">
          <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
            Built with native speakers
          </p>
          <h1 className="font-heading text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            The people who speak it decide what &ldquo;correct&rdquo; means.
          </h1>
          <p className="text-lg leading-[1.6] text-body-muted">
            Haitian Creole speakers record, transcribe and review our test data, and they are{" "}
            <Placeholder note="Rebecca to confirm compensation claim">paid</Placeholder> for it.
            We work with communities in{" "}
            <Placeholder note="Rebecca to confirm these cities">
              NYC, Miami, Montreal and Haiti
            </Placeholder>
            .
          </p>
          <p className="text-sm text-label-muted">
            <Placeholder note="Rebecca to confirm compensation claim">Paid</Placeholder>, remote,
            with consent on every recording.
          </p>
        </div>
        <div className="flex w-full min-w-0 flex-1 lg:basis-[460px]">
          <SpeakerForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
