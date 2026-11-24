type PlaceholderProps = {
  children: React.ReactNode;
  note?: string;
};

/**
 * Visually flags a value that is not yet real (per CLAUDE.md rule 1).
 * Renders in brackets with a dashed underline so it reads as unfinished,
 * not as a shipped number.
 */
export function Placeholder({ children, note }: PlaceholderProps) {
  return (
    <span
      className="underline decoration-dashed decoration-badge-text/70 underline-offset-4"
      title={note ?? "Placeholder — not yet confirmed"}
    >
      [{children}]
    </span>
  );
}
