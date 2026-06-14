# 🏃 Race Training Lab

An interactive, three-part running training & race-day planning suite that supports **any distance** — 5K, 10K, Half Marathon, 30K, Marathon, 50K, 100K, or a custom distance. Built with **Tailwind CSS** (browser CDN) and **vanilla JavaScript** — no build step, just open the HTML.

## Activities

| # | Page | What it does |
|---|------|--------------|
| **1** | [`activity-1.html`](activity-1.html) | **Goal Setting** — pick any race distance (5K–100K or custom), Riegel-formula finish prediction from any reference race, dynamic goal tiers scaled per distance, personalised training paces (Easy → VO2Max). |
| **2** | [`gemini-code-1781405582084.html`](gemini-code-1781405582084.html) | **Race Day Simulator** — duration-based gel/fueling plan, breakfast timing, target pace, hydration & calorie plan, days-to-race countdown, elevation profile with distance-scaled labels, adaptive milestone table. |
| **3** | [`activity-3.html`](activity-3.html) | **Weekly Planner** — dynamically generated N-week schedule (8 weeks for 5K → 24 weeks for 100K), 7 day-cards per week, phase progression (Base → Build → Peak → Taper → Race Week), per-run paces scaled to your distance, print layout. |

All three activities are linked via the header tab bar and share race configuration through `localStorage`.

## Distance Support

| Distance | Plan Weeks | Peak Long Run |
|----------|-----------|---------------|
| 5K       | 8 weeks   | 10 km         |
| 10K      | 10 weeks  | 16 km         |
| 15K      | 12 weeks  | 20 km         |
| Half Marathon | 12 weeks | 24 km    |
| 30K      | 14 weeks  | 28 km         |
| Marathon | 18 weeks  | 35 km         |
| 50K      | 20 weeks  | 45 km         |
| 100K     | 24 weeks  | 60 km         |
| Custom   | user-set  | user-set      |

## Run locally

Just open any of the HTML files in a browser, or serve the folder:

```bash
python -m http.server 3333
# then visit http://localhost:3333/activity-1.html
```

## Features

- ⚡ Live recalculation on every input change
- 🏃 Supports any running distance 5K → 100K + custom
- 📐 Pace zones derived from goal time, in **km or miles**
- 🖨️ Print-friendly plans
- ♿ Accessibility: `aria-live` regions, `role="img"` charts, `aria-pressed` toggles
- 🎨 Consistent dark-mode design system with a single orange accent

---

*Built as an educational race-planning prototype.*
