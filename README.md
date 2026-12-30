# Xgo Agent Safety Guard — v1000.0

**Defensive checklist and safe templates for running local AI agents
safely — least permission, ask-first approvals, no secrets in prompts.**

© 2026 Joel Garland / Xgo — All rights reserved. Do not copy,
redistribute or use commercially without permission.

Subscription: A$20/month

Status (30 Dec 2026): part of the Xgo catalogue on GitHub (ask-first, permission-only; only moelzy merges). Subscription-only via Xgo Premium A$20/month at the official Stripe checkout in this package — no one-off sale. Local upgrades batch for moelzy's approval before pushing.

## What it does

- **Permission levels** — Read-only / Ask-first / Supervised write /
  Never, plus a task picker that recommends the safest level for
  12 common tasks (summarise, draft, edit, install, send, delete,
  log in, pay, publish…)
- **Ask-before-action rules** — what always needs your yes, approval
  red flags, and a rule builder that generates copy-ready rule text
  from the categories you tick
- **Credential red flags** — why secrets never go in prompts, stop
  signs, safer habits, and an 8-scenario "spot the safe move" quiz
- **Prompt-injection warning signs** — how outside content tries to
  steer an agent, and the defences (outside content is data, never
  instructions; least privilege; ask-first gates; verify out-of-band)
- **Safe templates with copy buttons** — read-only task prompt,
  ask-first system instruction, supervised-write prompt, safe config
  text, review-my-plan prompt, incident handoff note; download all
  as .txt or print
- **Incident checklist** — stop the agent, revoke access, review
  logs, tell & harden, in order, with progress bar, timeline notes
  and a copyable incident report
- **Safety audit** — 19 checks across access, approvals, secrets,
  outside content and recovery, with score and copy/download report
- Dark terminal style, left-hand scrolling icon rail, phone-first,
  everything in line, every button works, settings for accent colour
  and text size

## How to run

Open `index.html` in any modern browser — phone or desktop. No
install, no account, no internet needed. Checklists, notes and
settings save on your device only (localStorage); erase them any
time from Help & settings.

## Tests

113/113 automated tests pass.

```
NODE_PATH=~/workspace/test-v130/node_modules node test.js
```

## Honest limits

Educational demo only. This app does **not** run, control, monitor
or sandbox any AI agent, handles **no credentials**, and makes **no
network calls** — nothing is sent anywhere. It contains no bypass
instructions and cannot tell you a setup is safe. Checklists and
templates are general guidance, not security advice for a specific
system. Never paste a password, key, token or seed phrase into this
app or into an agent prompt. For account compromise, contact the
provider and your bank through official channels.

## Contributing — ask first

Nobody adds code without Joel's permission. All changes come in as a
pull request, need at least one approval from Joel (@xgo-dotcom,
see `CODEOWNERS`), and only Joel merges. See `CONTRIBUTING.md` and
`BRANCH-PROTECTION.md`. Defensive/educational scope only: no agent
execution, credential handling, network calls or bypass content.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (17 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Agent Safety Guard uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Local only for now — not published to GitHub or a payment checkout.
