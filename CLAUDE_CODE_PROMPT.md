# Paste this into Claude Code, opened in this folder

---

I'm starting a new repo, `polyflow-site`, for Polyflow's evaluation-as-a-service landing page. It's separate from my learner app, because I may build consumer products later under their own subdomain.

Before you write any code, read these three files:

1. `CLAUDE.md`: stack, rules and definition of done.
2. `docs/landing-spec.md`: positioning, pages, section-by-section content, placeholders and design tokens.
3. `docs/mockup/reference.html`: the approved mockup. Open it to see the layout, and treat it as the source for the copy.

Then:

1. Give me a short plan: the file structure, how you'll split components, how forms are stored and how I'm notified, and any questions. Wait for my OK.
2. Run `git init` and scaffold Next.js (App Router, TypeScript, Tailwind). Turn the design tokens into Tailwind theme values. Load Inter, Space Grotesk and JetBrains Mono with `next/font`.
3. Build `/` to match the mockup, section by section, and make it responsive at 375, 768 and 1440 px.
4. Add shells for `/benchmark`, `/methodology`, `/contribute` and `/privacy`, using the spec's copy.
5. Wire the contact form and the speaker sign-up form through one server route handler with validation. Put the booking URL in an environment variable.
6. Add metadata, an Open Graph image, a sitemap, robots.txt and Vercel Analytics events.
7. Run lint, type-check and build. Then give me a summary listing every remaining `[placeholder]` and anything you were unsure about.

Rules that matter most: never invent numbers or customer names, keep placeholders visible, and don't push or deploy without asking.

Real numbers can be checked in `../polyflow-eval`. The 4,473 recordings are in `data/exports/cmu_ht_v0.export.json`. The 107 speakers are in `data/external/cmu_ht_v0/tasks.manifest.json`.
