// Display summary only. Backend-supplied usage always wins; deriving from transactions is for demo data.
export function cycleUsage({ usage, balance, transactions }, demo) {
  if (usage) return usage;
  if (!demo) return null;
  const out = { total: 0, monthly: 0, bonus: 0, unattributed: 0 };
  for (const t of transactions) {
    if (!['analysis_deduction', 'analysis_refund'].includes(t.type)) continue;
    if (t.at < balance.cycleStart || t.at >= balance.nextRefresh) continue;
    out.total -= t.amount;
    out[t.source ?? 'unattributed'] -= t.amount;
  }
  return out;
}
