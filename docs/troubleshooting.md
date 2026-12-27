# Troubleshooting (DeepSeek Harness edition)

Most failures during a production are VideoExpress UI states, not harness faults. The agent fixes those with PLAYBOOK Section 9. This page covers the DeepSeek Harness side.

## The bundle does not appear in Plugins

- Confirm you added the **repository folder** (the one with `package.json`, `cordis.patch.yml`, `index.js`), not `skills/realistic-mini-dramas` and not the zip.
- Check the plugin row in Plugins: if it is listed but disabled, enable it. Open its detail page for any error message. Then start a **new chat** (the skill list is read at session start).
- The bundle declares no runtime dependencies. If the row shows a Node import error, check `index.js` loads: `node -e "import('./index.js')"` from the repo folder should print nothing and exit 0.

## The skill is listed, but the agent ignores it

- New sessions pick up the bundle's prompt section automatically. In an old chat, ask the agent to **load the `realistic-mini-dramas` skill** or paste `SYSTEM_PROMPT.md`.
- If `PLAYBOOK.md` was loaded from GitHub and the agent says it is cut off, it should load the four `playbook/part-*.md` files. The full playbook ends with the line `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.4.0-dsh — Sections 0–9 complete.`
- If the agent starts producing without asking the intake questions and the request did not already name a topic and style, point it back to Section 1.

## Computer Use errors

| What the agent sees | What it should do |
|---|---|
| `cua.getCapabilities()` missing / false | Computer Use is not available on this machine or profile. Use a browser manually with the upstream ChatGPT/Claude edition — do not fall back to HTTP automation |
| Permission denied / no accessibility tree | Grant **Accessibility** and **Screen Recording** to the Computer Use helper in the Computer Use permission page / System Settings, then retry |
| `SESSION_LOCKED` | Stop using Computer Use. Ask the user to unlock the desktop, then resume from `production/<slug>/PRODUCTION.md` |
| No Safari window / only tiny helper windows | Run `open -a Safari "https://app.videoexpress.ai/"` once (shell), wait a few seconds, then list windows again |
| Two windows match "Safari" | Pick the one whose `title` contains `Video Express`; the small one titled `Window` is Safari's screen-sharing helper — never resize or invoke it |
| `FOREGROUND_REQUIRED` | An accessibility action was not enough. Tell the user, call `app.activate()` once, take a fresh screenshot, retry |
| `WINDOW_OBSCURED` | Re-read the screenshot. Close or move a DSH panel that covers the control, or scroll it into view. Do not repeat the same blind click |
| Element id no longer valid / `STALE_SNAPSHOT` | Call `getAccessibilityTree()` again and use the new id. Ids change after every dialog or re-render |
| A click or `invoke` reports dispatched but nothing changed | Take a screenshot to check. If the click was consumed by a Safari prompt, dismiss it ("Not today" for Safari password prompts; never accept terms) and retry once. Then report what is stuck |
| Operation times out | Image generation takes minutes. The tool keeps the final answer for a long timeout; the agent may wait, but should never fire the same generation twice. On a timeout it first checks the dialog/carousel for results |
| Screenshot is downscaled / small labels hard to read | The screenshot result carries a message ref; `acp_read_original_image(ref)` returns full resolution |
| System input needs approval | Window-directed `invoke`/`click`/`typeText` worked in testing. Only use `useSystemInput: true` if window-directed routing is refused, and only after the user approves |

## Browser and site prompts

- **Safari "Protect your account" / password prompts** — Safari-owned popup. Dismiss with "Not today" (or Escape). It is not a VideoExpress step.
- **VideoExpress Terms / verification / sign-in** — make the VideoExpress window visible and ask the user to take it over. Never ask for passwords or 2FA codes in chat, never accept legal terms for someone.
- **VideoExpress billing, credit purchase, upgrade or public gallery sharing** — ask the user; never toggle these.
- A **platform confirmation/takeover dialog** — pause only for that action, then resume from the ledger and checkpoint.

## Audio and previews

Computer Use screenshots do not carry sound. The agent cannot judge voice, breaths or room tone, and a screenshot of the preview cannot tell it everything about motion.

- **Standard formats:** keep the default trims (dialogue 0.3 s / 1.0 s; silent 0.5 s / 1.0 s), report trims as approximate, and say which checks were visual only. If the Clip Settings dialog does not show duration, skip numeric trim and say so.
- **Mock Documentary:** never guess silence or overlaps. Preserve the planned clip ranges around every selected line and text/montage beat. Mark audio checks `unverified` in the ledger and in the delivery. The user can trim further in the VideoExpress editor.

## Where did my files go?

- Everything the agent writes is under `production/<slug>/` in the chat's workspace. It is git-ignored in this repo.
- VideoExpress hosts project files for up to **50 days**; long-term masters belong in the user's own backup. The agent can download final videos only when the My Videos row's download control is reachable; otherwise it hands over the in-app link.

## A previous platform failed where DeepSeek Harness may not

Upstream v0.x shipped a Python CLI and an audit-first flow; sandboxed ChatGPT/Codex runs failed to launch processes and never reached the video. Upstream v1.x removed the CLI and moved everything to the browser; this edition moves that browser step to DeepSeek Harness Computer Use. There is no CLI, no install step and no pre-production audit here either — intake, then production.
