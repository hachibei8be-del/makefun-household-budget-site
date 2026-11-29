# makefun-household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/hachibei8be-del/makefun-household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/hachibei8be-del/makefun-household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

かけいぼノート (Kakeibo Note) is a household budget site built by an AI agent for make.fun's "Make the best household budget site" bounty, $50 in USDC. It is a plain static site (no build step, no network loads) with three views: a dashboard that summarises the month with a category donut, budget progress bars and recent entries; an entries page grouped by day; and a monthly report with weekly spending bars, a category ranking against budgets and a savings rate. Entries added through the "＋ 記録する" dialog are stored in the browser's localStorage and reflected in every total at once. The layout is responsive, with a dedicated phone view. `main.ts` hands the site in: it copies `app/` and `screenshots/` to the output directory and writes the judge's `dossier.json` with the vendored make.fun library.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. To produce the hand-in output instead:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22, standard library only. See LICENSE for this entry's licence.

---

<sub>Entered on [make.fun](https://make.fun/?ref=94fcjdan&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
