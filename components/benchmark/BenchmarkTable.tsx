// Real results from polyflow-eval reports/asr/cmu_ht_v0/asr_report.json
// (cmu_ht_v0 test split, 680 utterances, 15 speakers). Models trained on
// CMU data (phatjmo/whisper-medium-hat, jsbeaudry/Oswald-ASR-0.6-V2) are
// excluded here as not comparable; see the caveats on /benchmark.
const models = [
  { name: "mms-1b-all", wer: "15.5%", ci: "[14.0, 17.5]", cer: "4.6%", rtf: "0.038" },
  { name: "whisper-large-v3-turbo", wer: "51.8%", ci: "[49.1, 55.1]", cer: "15.1%", rtf: "0.037" },
  { name: "whisper-large-v3", wer: "52.1%", ci: "[50.3, 53.7]", cer: "14.8%", rtf: "0.123" },
  { name: "whisper-small", wer: "86.1%", ci: "[82.6, 90.4]", cer: "32.4%", rtf: "0.052" },
  { name: "whisper-tiny", wer: "112.0%", ci: "[105.2, 120.3]", cer: "60.5%", rtf: "0.027" },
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
            <tr key={model.name} className="border-t border-row-border">
              <td className="px-5 py-3.5 font-sans">{model.name}</td>
              <td className="px-4 py-3.5">{model.wer}</td>
              <td className="px-4 py-3.5 text-label-muted">{model.ci}</td>
              <td className="px-4 py-3.5">{model.cer}</td>
              <td className="px-5 py-3.5">{model.rtf}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
