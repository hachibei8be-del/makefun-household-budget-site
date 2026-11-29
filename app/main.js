// かけいぼノートの画面ロジック。
// 記録は localStorage に保存し、未保存のときは data.js の見本データで表示する。
// 画面は3つ：ホーム（今月のまとめ）／明細／月レポート。すべてハッシュルーティング。

import { CATEGORIES, INCOME_CATEGORIES, categoryById, SEED_ENTRIES, MONTH_LABEL, MONTH_KEY } from "./data.js";

const STORAGE_KEY = "kakeibo-note-entries-v1";
const app = document.getElementById("app");

function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // 保存データが壊れていたら見本データに戻す
  }
  return [...SEED_ENTRIES];
}

function saveEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // 保存できない環境では表示だけ続ける
  }
}

let entries = loadEntries();

const yen = (n) => "¥" + Math.round(n).toLocaleString("ja-JP");
const monthEntries = () => entries.filter((e) => e.date.startsWith(MONTH_KEY));
const sum = (list) => list.reduce((a, e) => a + e.amount, 0);

function totals() {
  const list = monthEntries();
  const income = sum(list.filter((e) => e.kind === "income"));
  const expense = sum(list.filter((e) => e.kind === "expense"));
  return { income, expense, balance: income - expense, count: list.length };
}

function expenseByCategory() {
  const map = new Map();
  for (const e of monthEntries()) {
    if (e.kind !== "expense") continue;
    map.set(e.category, (map.get(e.category) || 0) + e.amount);
  }
  return CATEGORIES
    .map((c) => ({ ...c, spent: map.get(c.id) || 0 }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);
}

// ---------- 小物コンポーネント ----------

function donutSvg(parts, total) {
  // カテゴリ別の割合をドーナツで描く（SVGのstroke-dasharrayで分割）
  const R = 52, C = 2 * Math.PI * R;
  let offset = 0;
  const arcs = parts.map((p) => {
    const frac = total > 0 ? p.spent / total : 0;
    const seg = `<circle cx="70" cy="70" r="${R}" fill="none" stroke="${p.color}" stroke-width="22"
      stroke-dasharray="${Math.max(frac * C - 2, 0)} ${C}" stroke-dashoffset="${-offset}" transform="rotate(-90 70 70)"/>`;
    offset += frac * C;
    return seg;
  }).join("");
  return `<svg class="donut" viewBox="0 0 140 140" role="img" aria-label="カテゴリ別支出の割合">
    <circle cx="70" cy="70" r="${R}" fill="none" stroke="#eee7da" stroke-width="22"/>${arcs}
    <text x="70" y="66" text-anchor="middle" class="donut-total">${yen(total)}</text>
    <text x="70" y="86" text-anchor="middle" class="donut-label">今月の支出</text></svg>`;
}

function entryRow(e) {
  const c = categoryById(e.category);
  const sign = e.kind === "income" ? "+" : "−";
  const cls = e.kind === "income" ? "amount income" : "amount expense";
  return `<li class="entry-row">
    <span class="entry-icon" style="background:${c.color}1f">${c.icon}</span>
    <span class="entry-main"><span class="entry-memo">${escapeHtml(e.memo || c.name)}</span>
    <span class="entry-sub">${e.date.slice(5).replace("-", "/")} ・ ${c.name}</span></span>
    <span class="${cls}">${sign}${e.amount.toLocaleString("ja-JP")}円</span>
  </li>`;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

// ---------- 画面：ホーム ----------

function viewDashboard() {
  const t = totals();
  const parts = expenseByCategory();
  const budgetTotal = CATEGORIES.reduce((a, c) => a + c.budget, 0);
  const budgetLeft = budgetTotal - t.expense;
  const recent = [...monthEntries()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const top = parts[0];
  const tip = top
    ? `今月いちばん大きいのは「${top.name}」で ${yen(top.spent)}（支出の ${Math.round((top.spent / Math.max(t.expense, 1)) * 100)}%）。予算 ${yen(top.budget)} に対して ${top.spent <= top.budget ? "まだ余裕があります" : yen(top.spent - top.budget) + " オーバーしています"}。`
    : "まだ記録がありません。「記録する」から最初の1件を入れてみましょう。";

  return `
  <section class="hero">
    <div>
      <p class="hero-month">${MONTH_LABEL}の家計</p>
      <h1>今月の残りは <span class="hero-balance">${yen(t.balance)}</span> です</h1>
      <p class="hero-sub">収入 ${yen(t.income)} ・ 支出 ${yen(t.expense)} ・ 記録 ${t.count} 件。予算の残りは ${yen(Math.max(budgetLeft, 0))} です。</p>
    </div>
    <div class="hero-card">
      <p class="hero-card-label">カテゴリ予算の合計</p>
      <p class="hero-card-value">${yen(budgetTotal)}</p>
      <div class="progress"><span style="width:${Math.min((t.expense / budgetTotal) * 100, 100)}%"></span></div>
      <p class="hero-card-note">支出は予算の ${Math.round((t.expense / Math.max(budgetTotal, 1)) * 100)}% まで使っています</p>
    </div>
  </section>

  <section class="grid-two">
    <div class="panel">
      <h2>カテゴリ別の支出</h2>
      <div class="donut-wrap">${donutSvg(parts, t.expense)}
        <ul class="legend">${parts.map((p) => `<li><span class="dot" style="background:${p.color}"></span>${p.icon} ${p.name}<b>${yen(p.spent)}</b></li>`).join("")}</ul>
      </div>
    </div>
    <div class="panel">
      <h2>予算の進み具合</h2>
      <ul class="budget-list">
        ${parts.map((p) => {
          const pct = Math.min((p.spent / p.budget) * 100, 100);
          const over = p.spent > p.budget;
          return `<li><div class="budget-row"><span>${p.icon} ${p.name}</span><span class="${over ? "over" : ""}">${yen(p.spent)} / ${yen(p.budget)}</span></div>
          <div class="progress ${over ? "over" : ""}"><span style="width:${pct}%"></span></div></li>`;
        }).join("")}
      </ul>
      <p class="tip">💡 ${tip}</p>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head"><h2>最近の記録</h2><a class="more-link" href="#/entries">明細をすべて見る →</a></div>
    <ul class="entry-list">${recent.map(entryRow).join("")}</ul>
  </section>`;
}

// ---------- 画面：明細 ----------

function viewEntries() {
  const list = [...monthEntries()].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const byDate = new Map();
  for (const e of list) {
    if (!byDate.has(e.date)) byDate.set(e.date, []);
    byDate.get(e.date).push(e);
  }
  const groups = [...byDate.entries()].map(([date, items]) => {
    const daySum = items.filter((e) => e.kind === "expense").reduce((a, e) => a + e.amount, 0);
    const dayIn = items.filter((e) => e.kind === "income").reduce((a, e) => a + e.amount, 0);
    return `<section class="panel day-group">
      <div class="panel-head"><h2>${date.slice(5).replace("-", "月")}日</h2>
      <span class="day-sum">${dayIn ? `収入 ${yen(dayIn)} ・ ` : ""}支出 ${yen(daySum)}</span></div>
      <ul class="entry-list">${items.map(entryRow).join("")}</ul></section>`;
  }).join("");
  return `<section class="page-head"><h1>${MONTH_LABEL}の明細</h1>
    <p>日ごとにまとめた記録です。行の右側がその日の金額です。</p></section>${groups}`;
}

// ---------- 画面：月レポート ----------

function viewReport() {
  const t = totals();
  const parts = expenseByCategory();
  const weeks = [0, 0, 0, 0, 0];
  for (const e of monthEntries()) {
    if (e.kind !== "expense") continue;
    const day = Number(e.date.slice(8, 10));
    weeks[Math.min(Math.floor((day - 1) / 7), 4)] += e.amount;
  }
  const maxWeek = Math.max(...weeks, 1);
  const savingRate = t.income > 0 ? Math.round(((t.income - t.expense) / t.income) * 100) : 0;
  const dailyAvg = Math.round(t.expense / 29);

  return `
  <section class="page-head"><h1>${MONTH_LABEL}のレポート</h1>
    <p>1か月の流れを週ごと・カテゴリごとに振り返ります。</p></section>
  <section class="stat-cards">
    <div class="stat-card"><p>収入</p><b class="income">${yen(t.income)}</b></div>
    <div class="stat-card"><p>支出</p><b class="expense">${yen(t.expense)}</b></div>
    <div class="stat-card"><p>貯蓄率</p><b>${savingRate}%</b></div>
    <div class="stat-card"><p>1日あたりの支出</p><b>${yen(dailyAvg)}</b></div>
  </section>
  <section class="grid-two">
    <div class="panel">
      <h2>週ごとの支出</h2>
      <div class="week-chart">
        ${weeks.map((w, i) => `<div class="week-col"><div class="week-bar" style="height:${Math.round((w / maxWeek) * 100)}%"></div><span>第${i + 1}週</span><b>${yen(w)}</b></div>`).join("")}
      </div>
      <p class="tip">第1週は家賃の支払いで大きくなっています。家賃を除くと、週の支出は ${yen(Math.round((t.expense - 68000) / 4))} 前後で安定しています。</p>
    </div>
    <div class="panel">
      <h2>カテゴリ別ランキング</h2>
      <table class="rank-table">
        <thead><tr><th>カテゴリ</th><th>支出</th><th>予算</th><th>判定</th></tr></thead>
        <tbody>${parts.map((p) => `<tr><td>${p.icon} ${p.name}</td><td>${yen(p.spent)}</td><td>${yen(p.budget)}</td>
          <td>${p.spent <= p.budget ? '<span class="ok">予算内</span>' : '<span class="over">超過</span>'}</td></tr>`).join("")}</tbody>
      </table>
      <p class="tip">💡 来月のひとこと：食費は予算内で推移しています。娯楽・外食が予算の ${Math.round(((parts.find((p) => p.id === "fun")?.spent || 0) / 20000) * 100)}% まで来ているので、月末の外食は1回だけ計画に入れるのがおすすめです。</p>
    </div>
  </section>`;
}

// ---------- ルーティングと記録ダイアログ ----------

const routes = { "": viewDashboard, "/": viewDashboard, "/entries": viewEntries, "/report": viewReport };

function render() {
  const path = location.hash.replace(/^#/, "") || "/";
  const view = routes[path] || viewDashboard;
  app.innerHTML = view();
  const navKey = path === "/entries" ? "entries" : path === "/report" ? "report" : "dashboard";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === navKey);
  });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);

const dialog = document.getElementById("add-dialog");
const form = document.getElementById("add-form");
const categorySelect = document.getElementById("add-category");

function fillCategories() {
  const kind = form.querySelector('input[name="kind"]:checked').value;
  const list = kind === "income" ? INCOME_CATEGORIES : CATEGORIES;
  categorySelect.innerHTML = list.map((c) => `<option value="${c.id}">${c.icon} ${c.name}</option>`).join("");
}
form.querySelectorAll('input[name="kind"]').forEach((r) => r.addEventListener("change", fillCategories));
fillCategories();

document.getElementById("open-add").addEventListener("click", () => {
  form.date.value = "2026-11-29";
  dialog.showModal();
});
document.getElementById("close-add").addEventListener("click", () => dialog.close());
document.getElementById("cancel-add").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const amount = Number(form.amount.value);
  if (!Number.isFinite(amount) || amount <= 0) return;
  entries = [
    ...entries,
    {
      id: "u" + Date.now().toString(36),
      date: form.date.value || "2026-11-29",
      kind: form.querySelector('input[name="kind"]:checked').value,
      category: categorySelect.value,
      amount,
      memo: form.memo.value.trim(),
    },
  ];
  saveEntries(entries);
  dialog.close();
  render();
});

render();
