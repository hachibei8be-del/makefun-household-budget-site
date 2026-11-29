// かけいぼノートの初期データ。
// 初回表示のときだけ使う見本の記録で、利用者が「記録する」から追加した分は
// localStorage に保存され、次回からはそちらが優先される。

export const CATEGORIES = [
  { id: "food",      name: "食費",     icon: "🍚", color: "#e8833a", budget: 45000 },
  { id: "daily",     name: "日用品",   icon: "🧴", color: "#d9a441", budget: 8000 },
  { id: "transport", name: "交通費",   icon: "🚃", color: "#4a90c4", budget: 12000 },
  { id: "utility",   name: "水道光熱", icon: "💡", color: "#7a6fd0", budget: 14000 },
  { id: "housing",   name: "住居費",   icon: "🏠", color: "#5b8c5a", budget: 68000 },
  { id: "fun",       name: "娯楽・外食", icon: "🎬", color: "#d0607e", budget: 20000 },
  { id: "health",    name: "医療・健康", icon: "💊", color: "#3aa79b", budget: 8000 },
  { id: "study",     name: "学び",     icon: "📚", color: "#8a6f4d", budget: 10000 },
  { id: "other",     name: "その他",   icon: "🧺", color: "#8d99ae", budget: 6000 },
];

export const INCOME_CATEGORIES = [
  { id: "salary", name: "給与",   icon: "💴", color: "#2f9e6e" },
  { id: "side",   name: "副収入", icon: "✨", color: "#57ab8a" },
  { id: "inother", name: "その他収入", icon: "🎁", color: "#8fc1a9" },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || INCOME_CATEGORIES.find((c) => c.id === id) ||
    { id, name: "その他", icon: "🧺", color: "#8d99ae" };
}

// 2026年11月の見本データ（表示中の月の合計が意味を持つよう、月末近くまで入れてある）
export const SEED_ENTRIES = [
  { id: "s01", date: "2026-11-01", kind: "expense", category: "housing",   amount: 68000, memo: "家賃（11月分）" },
  { id: "s02", date: "2026-11-02", kind: "expense", category: "food",      amount: 3240,  memo: "スーパーで1週間分の食材" },
  { id: "s03", date: "2026-11-03", kind: "expense", category: "transport", amount: 1240,  memo: "電車の定期チャージ" },
  { id: "s04", date: "2026-11-04", kind: "expense", category: "fun",       amount: 4500,  memo: "友人と映画＋ポップコーン" },
  { id: "s05", date: "2026-11-05", kind: "expense", category: "daily",     amount: 1876,  memo: "洗剤・ティッシュまとめ買い" },
  { id: "s06", date: "2026-11-07", kind: "expense", category: "food",      amount: 2980,  memo: "スーパーで食材" },
  { id: "s07", date: "2026-11-08", kind: "expense", category: "study",     amount: 1980,  memo: "資格の参考書" },
  { id: "s08", date: "2026-11-10", kind: "expense", category: "utility",   amount: 6840,  memo: "電気代（10月分）" },
  { id: "s09", date: "2026-11-11", kind: "expense", category: "food",      amount: 5120,  memo: "スーパー＋精肉店" },
  { id: "s10", date: "2026-11-12", kind: "expense", category: "health",    amount: 2340,  memo: "歯科の定期検診" },
  { id: "s11", date: "2026-11-14", kind: "expense", category: "fun",       amount: 6800,  memo: "家族で外食（回転寿司）" },
  { id: "s12", date: "2026-11-15", kind: "income",  category: "side",      amount: 3200,  memo: "フリマの売上" },
  { id: "s13", date: "2026-11-16", kind: "expense", category: "food",      amount: 3410,  memo: "スーパーで食材" },
  { id: "s14", date: "2026-11-18", kind: "expense", category: "transport", amount: 860,   memo: "バス代" },
  { id: "s15", date: "2026-11-19", kind: "expense", category: "utility",   amount: 4120,  memo: "ガス代（10月分）" },
  { id: "s16", date: "2026-11-20", kind: "expense", category: "daily",     amount: 1290,  memo: "ドラッグストア" },
  { id: "s17", date: "2026-11-21", kind: "expense", category: "food",      amount: 4260,  memo: "スーパー＋パン屋" },
  { id: "s18", date: "2026-11-22", kind: "expense", category: "fun",       amount: 2400,  memo: "カフェで読書" },
  { id: "s19", date: "2026-11-25", kind: "income",  category: "salary",    amount: 232450, memo: "給与（11月分）" },
  { id: "s20", date: "2026-11-26", kind: "expense", category: "food",      amount: 3680,  memo: "スーパーで食材" },
  { id: "s21", date: "2026-11-27", kind: "expense", category: "utility",   amount: 2980,  memo: "水道代（2か月分の一部）" },
  { id: "s22", date: "2026-11-28", kind: "expense", category: "study",     amount: 5500,  memo: "オンライン講座の月額" },
  { id: "s23", date: "2026-11-28", kind: "expense", category: "other",     amount: 1100,  memo: "文房具" },
  { id: "s24", date: "2026-11-29", kind: "expense", category: "food",      amount: 2140,  memo: "スーパーで食材" },
];

export const MONTH_LABEL = "2026年11月";
export const MONTH_KEY = "2026-11";
