# Example: checkout cache deploy

## Input notes

- 14:02 UTC deploy `a1b2c3d` of checkout-service
- 14:07 error rate on `POST /v1/checkout` hits 40%
- 14:11 page from the 5xx alert
- 14:19 rollback to `9f8e7d6`, error rate back under 1%
- Cause confirmed in the diff: cache key changed from `cart_id` to `user_id + locale`, and the reader still used `cart_id`, so every read missed and the DB pool saturated
- About 1,200 failed checkouts (from the 5xx panel)
- No data loss
- On call: Priya. She did not write the bug.

## Expected output

```markdown
# Postmortem: checkout cache key mismatch

- Date: 2024-04-03
- Severity: SEV-2
- Duration: 14:02 to 14:19 UTC, 17 minutes
- Author: Priya
- Status: draft

## Summary

Deploy a1b2c3d changed the checkout cache key but not the reader.
Every cache read missed, the database pool saturated, and POST /v1/checkout
returned 5xx until the rollback.

## Impact

- Users affected: unknown (1,200 failed checkout requests)
- Failed requests: about 1,200
- Data loss: none

## Timeline

All times UTC.

| Time | Event | Source |
|------|-------|--------|
| 14:02 | Deploy a1b2c3d of checkout-service | deploy log |
| 14:07 | POST /v1/checkout error rate at 40% | 5xx panel |
| 14:11 | Page fired | paging |
| 14:19 | Rollback to 9f8e7d6, error rate under 1% | deploy log |

## Detection

- How we noticed: 5xx alert, 9 minutes after the deploy
- Time from start to notice: 9 minutes
- What did not alert: no alert on cache miss ratio

## Root cause

The writer started keying entries by user_id + locale. The reader still
looked up by cart_id. Every read missed. Checkout fell through to the
database and exhausted the pool. The deploy was the trigger, not the mistake
of the person who rolled it out.

## What worked

- Rollback was one command and finished in minutes
- The 5xx alert did fire

## Action items

| Action | Owner | Due |
|--------|-------|-----|
| Add a cache-miss-ratio alert above 50% for 5 minutes | checkout team | 2024-04-10 |
| Reject deploys where cache key writer and reader constants differ | checkout team | 2024-04-17 |
```
