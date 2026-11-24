import { Placeholder } from "@/components/ui/Placeholder";

const models = [
  "whisper-large-v3",
  "whisper-large-v3-turbo",
  "mms-1b-all",
  "whisper-small",
  "whisper-tiny",
];

export function BenchmarkTable() {
  return (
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
          {models.map((model) => (
            <tr key={model} className="border-t border-row-border">
              <td className="px-5 py-3.5 font-sans">{model}</td>
              <td className="px-4 py-3.5">
                <Placeholder note="Added after the first full benchmark run">—</Placeholder>
              </td>
              <td className="px-4 py-3.5 text-label-muted">
                <Placeholder note="Resampled confidence interval">—</Placeholder>
              </td>
              <td className="px-4 py-3.5">
                <Placeholder note="Added after the first full benchmark run">—</Placeholder>
              </td>
              <td className="px-5 py-3.5">
                <Placeholder note="Added after the first full benchmark run">—</Placeholder>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
