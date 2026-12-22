// The only source of account and credit data. The browser never computes charges or changes balances.
export const DEMO = (import.meta.env.VITE_DATA_MODE || 'demo') === 'demo';

const sample = {
  account: { username: 'Demo user', plan: 'Sample plan' },
  balance: { monthly: 950, bonus: 500, total: 1450, allowance: 2000, cycleStart: '2026-12-01', nextRefresh: '2027-01-01' },
  transactions: [
    { id: 't4', type: 'analysis_refund', source: 'monthly', description: 'Failed analysis (sample)', amount: 120, at: '2026-12-18' },
    { id: 't3', type: 'analysis_deduction', source: 'monthly', description: 'Code review (sample)', amount: -1050, at: '2026-12-10' },
    { id: 't3b', type: 'analysis_deduction', source: 'monthly', description: 'Failed analysis charge (sample)', amount: -120, at: '2026-12-17' },
    { id: 't2', type: 'bonus_grant', description: 'Administrator grant (sample)', amount: 500, at: '2026-12-03' },
    { id: 't1', type: 'monthly_allocation', description: 'December allocation (sample)', amount: 2000, at: '2026-12-01' }
  ]
};

const demo = {
  getOverview: async () => sample,
  getEstimate: async () => ({ credits: 120 }) // sample value, demo only
};
// Fill in once the backend contract is agreed (see BACKEND_CONTRACT.md).
const live = {
  getOverview: async () => null,
  getEstimate: async () => null
};
export const credits = DEMO ? demo : live;
