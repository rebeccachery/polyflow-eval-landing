import { Placeholder } from "@/components/ui/Placeholder";

const steps = [
  {
    number: "01",
    title: "You send outputs or access",
    body: "Transcripts for our clips, or an endpoint we can call. Your weights never leave your hands.",
  },
  {
    number: "02",
    title: "We run the held-out set",
    body: "Public and private Haitian Creole recordings, scored the same way for every model.",
  },
  {
    number: "03",
    title: "You get the full report",
    body: "Error rates with confidence intervals, a breakdown by speaker group, error types, latency, and how you compare.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-16 sm:py-22">
      <div className="flex max-w-[760px] flex-col gap-4">
        <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
          What you get
        </p>
        <h2 className="font-heading text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1]">
          A report you can act on, in <Placeholder note="Turnaround time; Rebecca to confirm">X</Placeholder> days.
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <div key={step.number} className="flex flex-col gap-2.5 border-t-2 border-ink pt-5">
            <span className="font-mono text-sm text-accent">{step.number}</span>
            <h3 className="text-xl font-semibold">{step.title}</h3>
            <p className="text-[15px] leading-[1.6] text-body-muted">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
