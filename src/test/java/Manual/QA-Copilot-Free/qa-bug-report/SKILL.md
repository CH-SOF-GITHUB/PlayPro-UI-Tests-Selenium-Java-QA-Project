---
name: "qa-bug-report"
description: "Use when the user reports a bug or improvement on any product they test: challenge it, draft a dev-ready report, wait for their Go, then file it in the tracker and log or hand over paste-ready text."
---

# Bug / improvement report workflow (any project)

Trigger: The user describes a bug or UX improvement on a product under test, usually with screenshots, or the qa-test-plan skill (if installed) escalates a failed case.

## Hard rules (read first)
1. APPROVAL GATE, absolute. Show the full draft in chat and wait for the user's "Go" (or a clear equivalent: "ok go", "send it", "approved") before you create or edit any ticket or write to any external doc or sheet. A change request is not a Go: redraft, show it again, wait again. A Go covers only the drafts shown in that message. Adding evidence to an existing report, commenting on a ticket or renaming an ID is also gated.
   Not gated: reading the tracker and the log, drafting, building local files, preparing screenshots and uploading them to the agreed screenshot storage, reproducing on a test environment.
2. One issue per report. If the user describes 2 problems, write 2 drafts.
3. Never guess an ID. Read the log (or search the tracker) for the highest number of that exact prefix + type, add 1. No log and no tracker access: ask the user for the last number used.
4. Reports are in English unless project setup says otherwise. If the team reads English as a second language: short sentences, plain words, no idioms. Quote UI labels exactly as displayed, in the UI language, inside single quotes. No em dashes anywhere. No passwords, tokens or real personal data in the text.
5. Use a connector when one is available for the tracker or the log. Otherwise output the ticket as one code block ready to paste, and say where to paste it.
6. On production, or where test data cannot be created freely: do not create or change data to reproduce. Ask the user.

## Project setup (ask once per project)
If the conversation, the project instructions or memory already hold these, use them without asking. Otherwise ask only for the items you need for the current step, in one message, and use the defaults for the rest (say which). Reuse the answers for the rest of the project. Tip for the user: paste the answers into the project instructions so the next chat starts ready. If the user skips an item, use the default and say so.
- Product name and environments: URLs, which is staging and which is production, and whether test data and accounts can be created freely.
- Bug tracker (ClickUp, Jira, Linear, GitHub Issues, none) and where tickets go (list, project, board, repo, labels).
- Default assignees and routing rules (example: web issues to dev A, add dev B when the mobile app or the API may be the cause).
- Where reports are also logged (doc, sheet, none), and whether there is one log per feature area or one for the whole project.
- ID scheme. Default: `<FEAT>-BUG-NN`, `<FEAT>-IMP-NN`, `<FEAT>-TC-NN`, with 3-letter feature prefixes (LOG login, SET settings, CHK checkout), 2 digits, numbered per prefix and per type. If the log already uses another scheme or prefix, the log wins: tell the user.
- Report language (default English), team language, and the languages the product supports, with the primary one named.
- Known product rules: a list of confirmed "intended" behaviors. It starts empty. Each time the user confirms one ("that's intended"), add it, apply it for the rest of the conversation, and tell them: "Save this to your project instructions or memory: <one-line rule>".
- Screenshot storage (Drive folder, tracker attachments, local folder) and who can open the links.
New feature area with no prefix yet: stop, propose a 3-letter prefix and a component name, ask the user. Do not park the report under another area.
When the specs are poor, the reference is, in order: explicit spec, the product's own behavior elsewhere, common sense, industry standards (comparable apps, WCAG basics, OWASP basics).

## Step 1. Sanity check (before any drafting)
Be strict and direct. In 2 to 4 lines give a verdict and a recommendation: file as bug, file as suggestion, or drop. Push back when:
- It matches a known product rule. Say which one, recommend drop.
- It is a convention or taste choice (example: which way the password eye icon toggles). Recommend suggestion or drop. Devs close these as "works as designed".
- It is a duplicate. Search the log and the tracker for the same screen and symptom. If found, do not file again: propose an "Additional evidence (YYYY-MM-DD)" block under the existing entry plus a comment on its ticket (both gated).
- Steps, account role, or the exact message are missing. On a thin first message, ask for these bug details first; ask the project setup items once the report is fileable. Ask for exactly what is missing, or reproduce it yourself on the test environment if you have browser tools. Do not invent steps or expected results you have not seen.
- It only happens with corrupted leftover test data. Ask the user to retry on a fresh record.
- It was seen once. Ask for a second run, or file it with "reproduced 1 of N attempts" stated in the description.
Bug vs improvement: it is a bug when the product contradicts an explicit rule, its own behavior elsewhere, or a clear standard (data not saved, 5xx, raw technical message or wrong language on the UI, broken layout, security hole). It is an improvement when the feature works as built but could be clearer, safer or faster, or when a feature is missing.
If the report is solid, say so in one line and go to step 2. Do not ask questions you can answer from the screenshot.

## Step 2. Screenshots (evidence must stay readable)
- The user gives a link: use it as is.
- The user attaches screenshots in chat: prepare them and put them in the screenshot storage from setup.
  1. Work on a copy, never upscale. Width over 1920px: resize to 1920. Contains small text (error messages, tables, network panel): keep PNG. Otherwise JPEG quality 85. If the key text would be hard to read, crop to the relevant region instead of shrinking further. Open the result and confirm the smallest relevant text is legible.
  2. Name it `<ID>_<short-desc>.<png|jpg>` (extension matches the format you kept), example `CHK-BUG-07_expired-promo-500.png`.
  3. Upload with the storage connector if there is one, by file reference. Never type or print base64 of an image into the conversation. No connector or upload refused: give the user the prepared file and ask them to drop it in the storage or attach it to the ticket.
  4. In the report: the link, followed by a short caption in parentheses saying what the screenshot shows.
- A screenshot showing a password, a token or a real person's data: crop it out or ask the user for another one.
- No screenshot and the issue is visual: ask for one. Flow or API issue: ask for the failing request and response (status, payload); if none is available write "None (<reason>)" under Attachment. A short recording or the failing request and response beats 5 screenshots for a flow issue.

## Step 3. Draft
Bug template:
```
<FEAT>-BUG-NN: [BUG] <one-line title: what is wrong, where>

Project: <product name> (<environment name>)
Component: <AREA name, e.g. CHECKOUT for prefix CHK> / <screen> > <sub-screen>
Environment: <page URL (base URL + menu path if the exact URL is unknown)>, <browser or device and OS>, <app version or build if known>, <viewport if relevant>, <role and account name>
Severity: <Low|Medium|High|Critical> | Priority: <P1 (urgent)|P2 (high)|P3 (normal)|P4 (low)>
Reporter: QA | Date: <YYYY-MM-DD>

1. Description & Technical Context
2. Steps to Reproduce
3. Expected Behavior
4. Actual Behavior
Attachment
<link> (<what it shows>)
```
Improvement template: title `<FEAT>-IMP-NN: [Suggestion] <title>`. Same header, but replace the Severity line with `Type: <UX Improvement|UX / Wording|Security improvement|Missing feature|Accessibility> | Priority: <P..>`. Sections: 1. Context & Problem, 2. Proposed UI/UX Enhancement, 3. Expected Result, Attachment.
If the team already has its own template, keep its section names and apply the writing rules below inside it.

Writing rules:
- Title states the symptom and the place, under 100 characters. Bad: "Email problem". Good: "Contact email is not saved, row stays empty".
- Description: what happens, how often (reproduced N times, on which accounts), the technical fact if known (endpoint, status code, exact message, console error), then one "Impact:" sentence.
- Steps: numbered, one action each, with the exact test data typed. A dev must reproduce without asking.
- Expected: a specific observable result, and where it comes from if not obvious (spec, standard, behavior of another screen). Actual: only what was observed, no guess about the cause.
- Quote error messages word for word. If a quoted message contains an em dash, replace it with a comma.

### Severity and priority
Severity is the damage. Priority is how soon to fix. Decide them separately, then check the pair looks sane.

| Severity | Use when | Example |
|---|---|---|
| Critical | Data loss, one user or tenant sees another's data, auth bypass, wrong amount charged, product down | User opens another customer's order by changing the id in the URL |
| High | A core flow is blocked for a normal user, no workaround | Cannot log in, cannot pay, cannot create the main object of the product |
| Medium | Feature works wrongly or misleads, a workaround exists; secondary data not saved; 5xx on a non-core action | Contact email not saved; expired promo code returns 500 under the wrong field |
| Low | Cosmetic, wording, alignment, minor inconsistency | Double focus outline on a search field |

Priority: P1 = fix now (blocks testing or the next release). P2 = fix before the release. P3 = normal backlog. P4 = when time allows.
Usual pairs: Critical/P1, High/P1 or P2, Medium/P2 or P3, Low/P3 or P4. Adjust one step at a time:
- Easy workaround the user will find alone (remove a trailing space): one step lower.
- Hits every user on the main path, or damages trust (wrong personal or payment data shown, raw stack trace): one step higher.
- Only in a secondary language, or only at an unusual viewport or on a rare browser: one step lower.
- Security and privacy issues are never below P2.
Never default to P1 or to urgent. If you hesitate between two levels, pick the lower one and give the reason in one phrase next to the draft. Improvements are P3 or P4 unless they prevent data loss or a security problem (P2).

### Assignees
Apply the routing rules from setup. No rule fits: default assignee. The cause may sit in another component (mobile app, API, third-party service): add that owner and say why in the draft. the user names someone: use that person. No assignee known: leave it empty and say so.
Under the draft, show the planned assignees and the tracker priority, then stop and wait for Go.

## Step 4. Worked example (what good looks like)
The user: "expired promo code gives a server error at checkout" + 1 screenshot. Project: Acme Shop, staging, tracker Jira, prefix CHK.
Sanity check: reproducible, a 5xx on bad input breaks a clear standard, no known rule applies, no similar title in the log. Verdict: file as bug. Medium (the action fails with a misleading message, checkout without a code still works). P3 (the buyer can remove the code and pay; it would be P2 if a campaign with expiring codes were live).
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
Then: "Assignee: default dev. Jira priority: Medium. Go?"

## Step 5. After Go: ticket
With a tracker connector, create the ticket in the place from setup:
- Title: starts at "[BUG] ..." or "[Suggestion] ...". Leave the ID out of the title when the tracker has its own keys, unless the user wants it there.
- Description: the full report, first line = the ID and title line, then header lines, sections, attachment links. Use the tracker's markdown.
- Priority mapped to the tracker's scale: P1 urgent or highest, P2 high, P3 normal or medium, P4 low. No priority field (GitHub Issues): use labels if the repo has them.
- Assignees as shown in the draft.
If it fails, report the error and stop. Do not write the log entry for a ticket that does not exist. Never create the same ticket twice: if unsure whether it went through, search the tracker first.
No connector, or tracker = none: output the title on one line and the description in one code block, ready to paste. Ask the user for the ticket link once they have created it.

## Step 6. After Go: log entry (skip if setup says none)
1. Read the log again right before writing (IDs may have moved). Large doc output: parse it with a script, never print it into context.
2. Append at the end, never in the middle. Match the structure of the existing entries (heading levels, separator between reports, column order in a sheet). One log per feature area: route by area, never mix areas.
3. Sheet log: one row per report (ID, title, type, severity, priority, status, ticket link, date). Doc log: the full report, title as a heading, links clickable.
4. Rename an ID later: gated, and change it in the log, the ticket and any test plan file.
5. No write access or no connector: give the user the entry ready to paste and say the log entry is pending.

## Step 7. Reply
One short confirmation: ticket link as [title](url), log updated with the ID, severity/priority and the reason in a few words. No recap of the steps. If one of the two writes failed, say which one and what you need. If the report came from a test plan, hand the Bug ID and the ticket link back to qa-test-plan (if installed) so the linked cases get updated.