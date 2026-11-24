const points = [
  {
    title: "No leakage between splits",
    body: "No speaker and no sentence appears in both training and test data.",
  },
  {
    title: "Contamination tracked",
    body: "Models that may have seen the test data are flagged and reported apart.",
  },
  {
    title: "Checked by ear",
    body: "Native speakers listen to a random sample of reference transcripts, and we publish the error rate we find.",
  },
  {
    title: "Reproducible",
    body: "The same inputs give byte-identical results, with every model version and setting recorded.",
  },
  {
    title: "Private set stays private",
    body: "Our held-out recordings are never published or used to train any model, ours included.",
  },
  {
    title: "Nothing dropped",
    body: "Failed or empty outputs count against the model. Every clip is scored.",
  },
];

export function TrustGrid() {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {points.map((point) => (
        <div key={point.title} className="flex flex-col gap-2 bg-background p-7">
          <h3 className="text-lg font-semibold">{point.title}</h3>
          <p className="text-[15px] leading-[1.6] text-body-muted">{point.body}</p>
        </div>
      ))}
    </div>
  );
}
