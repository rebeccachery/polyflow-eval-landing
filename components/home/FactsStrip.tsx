import { Placeholder } from "@/components/ui/Placeholder";

// 4,473 and 107 verified against polyflow-eval:
//   data/exports/cmu_ht_v0.export.json -> counts.exported
//   data/external/cmu_ht_v0/tasks.manifest.json -> splits.{train,dev,test}.speakers_with_id (82+10+15)
// 5 verified against polyflow-eval reports/asr/cmu_ht_v0/asr_report.json -> models
// (count excludes the 2 models flagged there as trained on CMU data, not comparable).
const facts = [
  { value: "4,473", label: "checked public recordings" },
  { value: "107", label: "speakers, none shared across train, dev and test" },
  {
    value: <Placeholder note="Hours of private speech; Rebecca to confirm consent covers this">60+ hrs</Placeholder>,
    label: "private held-out speech, never used for training",
  },
  { value: "5", label: "models benchmarked" },
];

export function FactsStrip() {
  return (
    <section aria-label="Dataset facts" className="border-y border-border bg-surface">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-7 px-8 py-9 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <span className="font-heading text-[36px] font-semibold">{fact.value}</span>
            <span className="text-sm text-label-muted">{fact.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
