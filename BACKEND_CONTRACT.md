# Proposed contract (nothing here exists yet; agree paths and auth together)
- Overview: account {username, plan}; balance {monthly, bonus, total, allowance, cycleStart, cycleEnd, nextRefresh}; transactions [{id, type, amount, at, description, resultingBalance?, analysisId?}]
- Types: monthly_allocation, analysis_deduction, analysis_refund, bonus_grant, admin_adjustment
- Estimate: {operation, credits, sizeInfo?, guaranteed}
- Analysis: {id, status: completed|failed|processing|unknown|rejected_insufficient_credits, result?, charged?, refunded?}
- Admin grant: {recipientId, amount, reason, grantedBy, at}
Server must: verify admin rights, allocate monthly, spend monthly before bonus, deduct atomically, refund failures, log every transaction, reject duplicate requests (idempotency key).

## Additional proposed operations (no endpoints exist)
| Operation | Request | Response | Errors | Authorization |
|---|---|---|---|---|
| Submit analysis | files [{name, size, content}], mode, idempotencyKey | {id, status} | unsupported type, too large, insufficient credits, duplicate | signed-in user |
| Status and result | analysisId | status, result, charged, refunded | not found, unavailable | owner |
| Cost estimate | operation, file sizes | {credits, guaranteed} | unavailable | signed-in user |
| Balance and transactions | date, type, page | balance with cycleStart/End, items, nextPage | unavailable | own account |
| Scan history | query, filters, page | items, nextPage | unavailable | own scans |
| Settings read/write | preferences | account, preferences | invalid value | own account |
| User lookup | query | [{id, name, monthly, bonus}] | forbidden | server-verified admin |
| Grant bonus | recipientId, amount, reason, idempotencyKey | audit record | forbidden, self-grant, invalid amount, duplicate | server-verified admin |
| Grant history | filters, page | audit records | forbidden | server-verified admin |

## Integration notes
- Analysis request: {message, mode, files: [{name, content}]}, in attachment order; pasted code is the last entry; content may be empty.
- Overview should include balance.cycleStart, nextRefresh and usage {total, monthly, bonus}, net of refunds. Transactions may carry source: monthly | bonus.
- Settings are stored only in the browser today. Account sync needs preference read/write.
