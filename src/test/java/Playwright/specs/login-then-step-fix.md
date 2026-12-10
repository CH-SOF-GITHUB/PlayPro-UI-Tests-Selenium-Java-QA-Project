# Fix plan: login "Invalid user login" Then step

## Scope
- Feature: `tests/BDD/features/login.feature` (scenario "Invalid user login")
- Step def: `tests/BDD/steps/login.step.ts` — `Then('The sign-in error {string} is displayed', ...)`

## Failure
`expect(errorAuth.innerText()).toEqual(msg)` compared a `Promise {}` to the expected string because `locator.innerText()` was not awaited and a non-retrying equality matcher was used.

## Root cause
1. `innerText()` is async (returns `Promise<string>`) but was called without `await`.
2. `toEqual` is a sync, non-auto-waiting assertion (no retry).

## Fix
Replace the sync equality with a Playwright web-first assertion:
- `await expect(errorAuth).toHaveText(msg);`

Keep existing locators and the visible/count assertions. No sleeps, no locator changes.

## Verification
- Re-run the "Invalid user login" scenario; the error banner should be asserted via auto-waiting `toHaveText`.
- Confirm the "Valid user login" scenario remains unaffected (different steps).
