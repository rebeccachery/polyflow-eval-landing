# Polyflow Eval landing page: spec

Source of truth for the first version of the site. The visual reference is `docs/mockup/reference.html`; open it in a browser. Design mockup on Claude: https://claude.ai/artifact/F79nfCEkECy6aiZhbRwERR

## Positioning

- **What Polyflow sells now:** independent evaluation of speech and language AI for under-resourced languages, starting with Haitian Creole.
- **Main reader:** a technical decision-maker at a speech or ASR vendor or an AI lab, or someone at a language-access, humanitarian, health or public-service organisation choosing a vendor.
- **Main action:** request an evaluation or book a call.
- **Second action:** sign up as a paid Haitian Creole speaker or reviewer.
- **One-liner:** "Polyflow independently measures how well speech AI works in Haitian Creole, on held-out data from native speakers."
- **Not on this site:** the consumer learning app (Echo). Consumer products get their own subdomain and repo later.

## Pages (v1)

| Route | Purpose | Status |
|---|---|---|
| `/` | Landing page (sections below) | Build now |
| `/benchmark` | Haitian Creole ASR benchmark v0: table and caveats | Shell now; results after the first full benchmark run |
| `/methodology` | Splits, contamination handling, reference checks, reproducibility | Build now from the "Why trust our numbers" copy |
| `/contribute` | Speaker and reviewer sign-up | Build now |
| `/privacy` | How customer audio and transcripts are handled | Draft; Rebecca to approve the wording |

## Homepage sections, in order

1. **Nav:** Polyflow wordmark with an "eval" tag. Links: Benchmark, Methodology, For speakers. Button: "Book a call".
2. **Hero**
   - Eyebrow: "Speech AI evaluation · Haitian Creole first"
   - H1: "Know how well your speech AI really works in Haitian Creole."
   - Subline: "Independent benchmarks for under-resourced languages, built on held-out recordings from native speakers. You get numbers you can defend, not a vendor's own claims."
   - Buttons: "Get your model evaluated" (to the contact form) and "See the benchmark".
   - Small line: *Mwen pale kreyòl.* — I speak Creole. Your model should too.
   - Right side: a sample report card labelled "Sample layout". It shows a table of models with WER ↓, 95% CI and CER ↓, and a footer listing: by region and gender; error types (sub / del / ins); latency p50 / p90; contamination flag.
3. **Facts strip**
   - 4,473 checked public recordings
   - 107 speakers, none shared across train, dev and test
   - [60+ hrs] private held-out speech, never used for training
   - [N] models benchmarked
4. **Problem:** "'Supported' is not the same as 'works.'" Three cards:
   - Claims without measurement
   - Test data leaks into training
   - Averages hide who it fails
5. **What you get:** "A report you can act on, in [X] days." Three steps:
   1. You send outputs or access
   2. We run the held-out set
   3. You get the full report
6. **Benchmark preview:** a table for whisper-large-v3, whisper-large-v3-turbo, mms-1b-all, whisper-small and whisper-tiny, with WER, 95% CI, CER and real-time factor. Every value is a placeholder until real results exist. Footnote: CMU-trained models are listed separately as not comparable; confidence intervals come from resampling speakers.
7. **Why trust our numbers:** six points:
   - No leakage between splits
   - Contamination tracked
   - Checked by ear
   - Reproducible
   - Private set stays private
   - Nothing dropped
8. **Who it's for:** four cards:
   - Speech and ASR vendors
   - AI labs
   - Language-access and humanitarian teams
   - Health and public services
9. **Built with native speakers:** a dark band. "The people who speak it decide what 'correct' means." Cities: NYC, Miami, Montreal, Haiti. Button: "Become a speaker or reviewer".
10. **Contact form:** fields are name, work email, company, what you're evaluating (select), and notes (optional). Button: "Request an evaluation". Note under it: "We never train on your data."
11. **Footer:** "Haitian Creole first. More under-resourced languages next." Plus the CMU acknowledgement and links.

The exact copy for every section is in `docs/mockup/reference.html`. Treat that file as the copy source.

## Placeholders: never invent values

Anything in `[brackets]` is unknown. Keep it visibly marked, or hide the element behind a flag, until Rebecca supplies the value.

| Placeholder | Who supplies it |
|---|---|
| `[60+ hrs]` private speech | Rebecca, after confirming consent covers evaluation use |
| `[X] days` turnaround, `[two business days]` reply time | Rebecca |
| "paid" speakers and reviewers, the four cities | Rebecca to confirm |

The numbers that are already real come from polyflow-eval:

- **4,473** recordings: `data/exports/cmu_ht_v0.export.json`.
- **107** speakers (82 train + 10 dev + 15 test): `data/external/cmu_ht_v0/tasks.manifest.json`.
- **5** models benchmarked, and all ASR benchmark scores (WER, CER, CI, RTF): `reports/asr/cmu_ht_v0/asr_report.json`
  (cmu_ht_v0 test split, first published run). Count excludes 2 models flagged there as
  trained on CMU data, listed separately on `/benchmark` as not comparable.

## Design tokens

| Token | Value |
|---|---|
| Background | `#F6F5F1` |
| Surface | `#FFFFFF` |
| Ink | `#12151A` |
| Body muted | `#3A414D` |
| Label muted | `#4A5260` |
| Border | `#DDDBD3` |
| Input border | `#A9AEB7` |
| Accent | `#1D4ED8` (hover `#1E3A8A`) |
| Dark band | `#12151A`, text `#F6F5F1`, muted `#B8BEC8` |
| Badge | text `#7A3E00` on `#FDF1E3` |
| Fonts | Inter (body), Space Grotesk (headings, 600), JetBrains Mono (data and eyebrows) |
| Radii | 8 px buttons and inputs, 12 px cards, 14 px large panels |
| Layout | max-width 1200 px, 32 px side padding, sections 88–104 px vertical |

Every text colour must reach 4.5:1 contrast on its background. Use only real `<button>`, `<a>` and `<label>` elements. No emoji.

## Legal and trust

- Credit CMU wherever benchmark results based on its corpus appear. Its license requires keeping the notice, marking changes and acknowledging the source.
- A native Haitian Creole speaker checks every Creole sentence before launch.
- The privacy page states what is kept, for how long, and that customer data is never used for training.
