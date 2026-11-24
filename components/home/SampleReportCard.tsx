import { Placeholder } from "@/components/ui/Placeholder";

const rows = [
  { model: "Your model", highlight: true },
  { model: "whisper-large-v3" },
  { model: "mms-1b-all" },
  { model: "whisper-small" },
];

export function SampleReportCard() {
  return (
    <div className="w-full flex-1 min-w-0 lg:basis-[460px] overflow-hidden rounded-panel border border-border bg-surface shadow-[0_1px_2px_rgba(18,21,26,0.05),0_12px_32px_rgba(18,21,26,0.06)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft px-5 py-4">
        <div className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold">Evaluation report</span>
          <span className="font-mono text-xs text-label-muted">
            cmu_ht_v0 · test · 680 clips · 15 speakers
          </span>
        </div>
        <span className="rounded-full bg-badge-bg px-2.5 py-1 text-xs font-semibold text-badge-text">
          Sample layout
        </span>
      </div>
      <div className="w-full min-w-0 overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-[0.04em] text-label-muted">
              <th className="px-5 py-3 font-semibold">Model</th>
              <th className="px-3 py-3 font-semibold">WER ↓</th>
              <th className="px-3 py-3 font-semibold">95% CI</th>
              <th className="px-5 py-3 font-semibold">CER ↓</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {rows.map((row) => (
              <tr key={row.model} className="border-t border-row-border">
                <td className="px-5 py-3 font-sans">{row.model}</td>
                <td className={`px-3 py-3 ${row.highlight ? "font-medium text-accent" : ""}`}>
                  <Placeholder note="Real WER from the benchmark run">WER</Placeholder>
                </td>
                <td className="px-3 py-3 text-label-muted">
                  <Placeholder note="Resampled confidence interval">lo–hi</Placeholder>
                </td>
                <td className="px-5 py-3">
                  <Placeholder note="Real CER from the benchmark run">CER</Placeholder>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 border-t border-border-soft bg-surface-sunken px-5 py-4 text-[13px] text-body-muted">
        <span>By region and gender</span>
        <span>Error types: sub / del / ins</span>
        <span>Latency p50 / p90</span>
        <span>Contamination flag</span>
      </div>
    </div>
  );
}
