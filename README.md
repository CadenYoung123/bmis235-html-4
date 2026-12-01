# BMIS 235 · HTML-4 · Accounting Study Tools (Path 2)

**By:** Caden Young
**Live site:** https://bmis235-html-4.cyoung13.workers.dev

Interactive study tools for Chapters 8–11 of my financial accounting class
(receivables, long-lived assets, liabilities, stockholders' equity), built to
fix one problem: connecting journal entries and adjustments to the financial
statements and net income.

## The tools

| # | Page | What it is | Built from |
|---|------|------------|------------|
| 1 | `learn.html` | Chapter walkthroughs: every objective in Ch 8–11 with interactive visuals, net income callouts, and pop-ups showing how concepts connect across chapters | My Ch 8–11 lecture slides |
| 2 | `flashcards.html` | 30 flashcards of key terms, rules, formulas and dates, each tagged with its slide number | My Ch 8–11 lecture slides |
| 3 | `practice.html` | 30 practice exercises broken into 148 chained steps, with instant feedback and a "Walk me through it" tab on every step | My instructor's Ch 8–11 Practice Exercises (same numbers) |

## Files

- `index.html`: home page (problem statement → my tools → did it work?)
- `learn.html` + `learn-ch8.js` … `learn-ch11.js` + `learn-xref.js`: Tool 1 (one content file per chapter, plus the cross-chapter pop-ups)
- `flashcards.html` + `flashcards-data.js`: Tool 2
- `practice.html` + `practice-problems.js`: Tool 3
- `styles.css`: shared brand (Sofia Sans Semi Condensed font, navy and pastel blue)
- `img/home.png`: the Home button used on every tool page

## Hosting

Plain HTML, CSS and JavaScript with no build step. Deployed from this GitHub repo
through Cloudflare Workers, so every push to `main` updates the live site.
