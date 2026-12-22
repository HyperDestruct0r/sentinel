# Proposed contract (nothing here exists yet; agree paths and auth together)
- Overview: account {username, plan}; balance {monthly, bonus, total, allowance, cycleStart, cycleEnd, nextRefresh}; transactions [{id, type, amount, at, description, resultingBalance?, analysisId?}]
- Types: monthly_allocation, analysis_deduction, analysis_refund, bonus_grant, admin_adjustment
- Estimate: {operation, credits, sizeInfo?, guaranteed}
- Analysis: {id, status: completed|failed|processing|unknown|rejected_insufficient_credits, result?, charged?, refunded?}
- Admin grant: {recipientId, amount, reason, grantedBy, at}
Server must: verify admin rights, allocate monthly, spend monthly before bonus, deduct atomically, refund failures, log every transaction, reject duplicate requests (idempotency key).
