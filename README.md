# Xgo Agent Safety Guard — v1000.0

**Defensive checklist and safe templates for running local AI agents
safely — least permission, ask-first approvals, no secrets in prompts.**

© 2026 Joel Garland / Xgo — All rights reserved. Do not copy,
redistribute or use commercially without permission.

Suggested price: **US$19**

Local only for now — not published to GitHub or Gumroad.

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
pull request, need at least one approval from Joel (@mrj101-dotcom,
see `CODEOWNERS`), and only Joel merges. See `CONTRIBUTING.md` and
`BRANCH-PROTECTION.md`. Defensive/educational scope only: no agent
execution, credential handling, network calls or bypass content.
