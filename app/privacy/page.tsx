import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Polyflow handles customer audio and transcripts.",
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto flex max-w-[1200px] flex-col gap-6 px-8 py-16 sm:py-22">
        <div className="flex max-w-[760px] flex-col gap-4">
          <h1 className="font-heading text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            Privacy
          </h1>
          <p className="rounded-card border border-badge-bg bg-badge-bg px-4 py-3 text-sm text-badge-text">
            Draft — this page has not been approved for wording yet. Rebecca to review before
            launch.
          </p>
        </div>

        <div className="flex max-w-[760px] flex-col gap-6 text-base leading-[1.6] text-body-muted">
          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold text-ink">Training</h2>
            <p>
              We never train on your data. Audio, transcripts and outputs you send us for
              evaluation are used only to produce your report.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold text-ink">What we keep</h2>
            <p>
              <Placeholder note="Rebecca to specify exactly what is retained">
                what is retained
              </Placeholder>
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold text-ink">How long</h2>
            <p>
              <Placeholder note="Rebecca to specify retention period">
                retention period
              </Placeholder>
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold text-ink">Our held-out evaluation set</h2>
            <p>
              Our private held-out recordings are never published and never used to train any
              model, ours included.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold text-ink">Questions</h2>
            <p>
              <Placeholder note="Rebecca to provide a contact address for privacy questions">
                contact address
              </Placeholder>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
