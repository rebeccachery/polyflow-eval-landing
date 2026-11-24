# polyflow-site: instructions for Claude Code

This is the marketing site for Polyflow's evaluation service: independent benchmarks of speech and language AI for under-resourced languages, Haitian Creole first. It is separate from the learner app (`polyflow-platform`) and from the evaluation pipeline (`polyflow-eval`).

Read `docs/landing-spec.md` first. The visual and copy reference is `docs/mockup/reference.html`.

## Stack

- Next.js (App Router) with TypeScript and Tailwind CSS, deployed on Vercel.
- Mostly static pages. The only server code is one small route handler for the forms.
- Forms: validate on the server, store each submission, and email Rebecca. Pick the simplest option and explain the choice.
- "Book a call" links to an external scheduling page; the URL comes from an environment variable.
- Analytics: Vercel Analytics. Count form submissions and booking-link clicks as conversion events.
- Do not add a CMS, a database ORM, an auth system or a component library unless asked.

## Rules

1. **Never invent numbers, quotes, logos or customer names.** Anything unknown stays a visible `[placeholder]` or is hidden behind a flag. Real numbers come from polyflow-eval output files; cite the file in a code comment.
2. **The copy in the spec is the source of truth.** Ask before rewriting it. Flag copy that overclaims.
3. **Accessibility:** semantic HTML, a `<label>` on every field, 4.5:1 text contrast, keyboard navigation and visible focus states.
4. **Responsive:** test at 375, 768 and 1440 px.
5. **Performance:** aim for a Lighthouse score of 95+ on all four categories. Load fonts with `next/font`.
6. **SEO:** title, description, an Open Graph image, sitemap and robots.txt for every page.
7. **Haitian Creole text** is marked `lang="ht"`.
8. **Secrets** live in `.env.local`, which is never committed. Keep `.env.example` up to date.
9. **Git:** small, logically scoped commits. Do not push or deploy without asking.

## Definition of done

The page matches the reference at all three widths, lint, type-check and build pass, the forms work end to end locally, and every placeholder appears in a list in the PR or summary.
