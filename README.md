# 🏃 Marathon Digital Lab

An interactive, three-part marathon training & race-day planning suite. Built with **Tailwind CSS** (browser CDN) and **vanilla JavaScript** — no build step, just open the HTML.

## Activities

| # | Page | What it does |
|---|------|--------------|
| **1** | [`activity-1.html`](activity-1.html) | **Goal Setting** — runner profile, Riegel-formula finish prediction, goal-tier selection, personalised training paces (Easy → VO2Max), and a readiness checklist. |
| **2** | [`gemini-code-1781405582084.html`](gemini-code-1781405582084.html) | **Race Day Simulator** — live fueling/gel count, breakfast timing, target pace, hydration & calorie plan, days-to-race countdown, elevation profile, and a corrected 18-week milestone table. |
| **3** | [`activity-3.html`](activity-3.html) | **Weekly Planner** — full 18-week schedule with 7 day-cards per week, phase progression (Base → Build → Peak → Taper → Race Week), per-run paces, and a print-friendly layout. |

The three activities are linked via the header tab bar and share the goal time through `localStorage`.

## Run locally

Just open any of the HTML files in a browser, or serve the folder:

```bash
python -m http.server 3333
# then visit http://localhost:3333/activity-1.html
```

## Features

- ⚡ Live recalculation on every input change
- 📐 Pace zones derived from goal time, in **km or miles**
- 🖨️ Print-friendly plans
- ♿ Accessibility: `aria-live` regions, `role="img"` charts, `aria-pressed` toggles
- 🎨 Consistent dark-mode design system with a single orange accent

---

*Built as an educational race-planning prototype.*
