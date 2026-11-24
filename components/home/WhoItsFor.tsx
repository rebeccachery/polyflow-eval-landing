const audiences = [
  {
    title: "Speech and ASR vendors",
    body: "Back up your Haitian Creole claims with an independent result.",
  },
  {
    title: "AI labs",
    body: "Track progress on an under-resourced language with clean, held-out data.",
  },
  {
    title: "Language-access and humanitarian teams",
    body: "Know a tool works before people depend on it.",
  },
  {
    title: "Health and public services",
    body: "Compare vendors on evidence, not on a sales deck.",
  },
];

export function WhoItsFor() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 pb-18 sm:pb-26">
      <div className="flex max-w-[760px] flex-col gap-4">
        <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
          Who it&rsquo;s for
        </p>
        <h2 className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[40px] sm:leading-[1.1]">
          For teams that build or buy speech AI.
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((audience) => (
          <div
            key={audience.title}
            className="flex flex-col gap-2 rounded-card border border-border bg-surface p-6"
          >
            <h3 className="text-[17px] font-semibold">{audience.title}</h3>
            <p className="text-[15px] leading-[1.55] text-body-muted">{audience.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
