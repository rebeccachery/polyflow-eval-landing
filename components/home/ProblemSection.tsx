const cards = [
  {
    title: "Claims without measurement",
    body: "Vendors grade themselves, on their own test sets, and rarely say which ones.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7" />
        <path d="M12 17h.01" />
      </>
    ),
  },
  {
    title: "Test data leaks into training",
    body: "The main public Haitian Creole corpus is already inside several fine-tuned models, so scores on it look better than they are.",
    icon: (
      <>
        <path d="M12 3v6" />
        <path d="M8 7l4 4 4-4" />
        <path d="M4 14h16v6H4z" />
      </>
    ),
  },
  {
    title: "Averages hide who it fails",
    body: "One headline number can hide a model that breaks for some regions, accents or genders.",
    icon: (
      <>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </>
    ),
  },
];

export function ProblemSection() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-10 px-8 py-18 sm:py-24 lg:pt-26">
      <div className="flex max-w-[760px] flex-col gap-4">
        <p className="font-mono text-[13px] uppercase tracking-[0.04em] text-accent">
          The problem
        </p>
        <h2 className="font-heading text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[44px] sm:leading-[1.1]">
          &ldquo;Supported&rdquo; is not the same as &ldquo;works.&rdquo;
        </h2>
        <p className="text-lg leading-[1.6] text-body-muted">
          Major speech models list Haitian Creole as a supported language. Almost nobody
          measures how well they handle it, so teams ship to millions of speakers on trust.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col gap-3 rounded-card border border-border bg-surface p-7"
          >
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#12151A"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {card.icon}
            </svg>
            <h3 className="text-[19px] font-semibold">{card.title}</h3>
            <p className="text-[15px] leading-[1.6] text-body-muted">{card.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
