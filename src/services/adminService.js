// Demo repository only: in memory, grants nothing real. Production needs server-side authorization.
let users = [
  { id: 'demo-self', name: 'Demo user', monthly: 950, bonus: 500, self: true },
  { id: 'demo-102', name: 'Sample analyst', monthly: 1200, bonus: 0 },
  { id: 'demo-103', name: 'Sample developer', monthly: 300, bonus: 250 }
];
let grants = [];
export const demoAdmin = {
  search: (q) => users.filter((u) => `${u.name} ${u.id}`.toLowerCase().includes(q.trim().toLowerCase())),
  history: () => grants,
  grant(id, amount, reason) {
    const u = users.find((x) => x.id === id);
    if (!u || u.self) throw new Error('You cannot grant credits to this account.');
    if (!Number.isInteger(amount) || amount <= 0 || !reason.trim()) throw new Error('Enter a whole amount above 0 and a reason.');
    users = users.map((x) => x.id === id ? { ...x, bonus: x.bonus + amount } : x);
    grants = [{ key: grants.length + 1, to: u.name, amount, reason: reason.trim(), by: 'Demo administrator', at: new Date().toLocaleString() }, ...grants];
  }
};
