# Example 1: qa-bug-report (sample app "Acme Shop", fictional)

## Before: what the tester typed
> expired promo code gives a server error at checkout. staging. chrome. screenshot attached

## What the skill asked first
Sanity check: reproducible, a 5xx on bad input breaks a clear standard, no known rule applies. Verdict: file as bug. Medium / P3 (the buyer can remove the code and pay).

## After: the draft shown for approval
```
CHK-BUG-07: [BUG] Expired promo code returns a server error under the card number field

Project: Acme Shop (Staging)
Component: CHECKOUT / Checkout > Payment
Environment: https://staging.acme-shop.example/checkout, Chrome 130 on Windows 11, logged-in customer 'qa.buyer'
Severity: Medium | Priority: P3 (normal)
Reporter: QA | Date: 2026-11-15

1. Description & Technical Context
With 1 item in the cart, applying the expired code 'SPRING10' makes POST /api/cart/promo answer 500. The page shows 'Internal Server Error' under 'Card number', which points the buyer at the wrong field. A code that never existed ('ZZZ999') gets the correct inline message 'This code is not valid'. Reproduced 3 of 3 times on 2 accounts. Impact: the buyer thinks the card is refused and may abandon the order.
2. Steps to Reproduce
1. Add any product to the cart, go to Checkout > Payment
2. In 'Promo code' type SPRING10 (expired on 2026-04-30)
3. Click 'Apply'
3. Expected Behavior
A 4xx response and an inline message under 'Promo code' saying the code has expired, same pattern as for an unknown code. The order total is unchanged.
4. Actual Behavior
500. 'Internal Server Error' is shown under 'Card number'. The 'Promo code' field is cleared.
Attachment
<link> (server error under the card number field after 'Apply')
```
"Assignee: default dev. Jira priority: Medium. Go?"
