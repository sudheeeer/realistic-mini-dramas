# Troubleshooting (DeepSeek Harness edition)

Most failures during a production are VideoExpress UI states, not harness faults. The agent fixes those with PLAYBOOK Section 9. This page covers the DeepSeek Harness side.

## The bundle does not appear in Plugins

- Confirm you added the **repository folder** (the one with `package.json`, `cordis.patch.yml`, `index.js`), not `skills/realistic-mini-dramas` and not the zip.
- Check the plugin row in Plugins: if it is listed but disabled, enable it. Open its detail page for any error message. Then start a **new chat** (the skill list is read at session start).
- The bundle declares no runtime dependencies. If the row shows a Node import error, check `index.js` loads: `node -e "import('./index.js')"` from the repo folder should print nothing and exit 0.

## The skill is listed, but the agent ignores it

- New sessions pick up the bundle's prompt section automatically. In an old chat, ask the agent to **load the `realistic-mini-dramas` skill** or paste `SYSTEM_PROMPT.md`.
- If `PLAYBOOK.md` was loaded from GitHub and the agent says it is cut off, it should load the four `playbook/part-*.md` files. The full playbook ends with the line `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.6.1-dsh — Sections 0–9 complete.`
- If the agent starts producing without asking for a missing one of **topic, ratio, style and duration**, or silently assumes a ratio, style or duration you did not choose, point it back to Section 1. It must ask once for each missing item (topic; ratio Vertical 9:16 or Landscape 16:9; style Realistic / Mock Documentary / 3D / 2D / other; duration 15–90 s, suggested 45 s; optional reference video) and wait. A fallback default is allowed only when you explicitly left that choice to it (Vertical 9:16, Realistic or Mock Documentary as requested, 45 s). **If it generates any image, character portrait, Save Image or video before showing you the story or before you approved it, stop it:** the **Story Approval Gate (PLAYBOOK Section 2c)** is mandatory. Ask it to post the complete story and wait for your explicit "approved" / "go ahead" first. Silence, a delayed reply or a vague comment is not approval; if it treated one as approval, say so. Asking for changes should bring you the full revised story at the gate again.
- If the pictures come out Western, or the cast/dress/locations ignore the Indian setting, the edition's default (PLAYBOOK Section 0) was not loaded or not applied. Ask the agent to re-read Section 0 and the Indian-setting rules in Sections 3–6, check the style tag and Character Bible, and regenerate only if the user's request did not explicitly ask for another setting.

## Computer Use errors

| What the agent sees | What it should do |
|---|---|
| `cua.getCapabilities()` missing / false | Computer Use is not available on this machine or profile. Use a browser manually with the upstream ChatGPT/Claude edition — do not fall back to HTTP automation |
| Permission denied / no accessibility tree | Grant **Accessibility** and **Screen Recording** to the Computer Use helper in the Computer Use permission page / System Settings, then retry |
| `SESSION_LOCKED` | Stop using Computer Use. Ask the user to unlock the desktop, then resume from `production/<slug>/PRODUCTION.md` |
| No Chrome window with the app | Run `open -a "Google Chrome" "https://app.videoexpress.ai/"` once (shell), wait for the page to load, then list windows again. The page may briefly show `/login` before the signed-in app appears |
| Chrome has many windows / tabs | Pick the on-screen window whose `title` contains `Video Express - Google Chrome`. Ignore Chrome's other tabs/windows and never read their content |
| `FOREGROUND_REQUIRED` | An accessibility action was not enough. Tell the user, call `chrome.activate()` once, take a fresh screenshot, retry |
| `WINDOW_OBSCURED` | Re-read the screenshot. Close or move a DSH panel that covers the control, or scroll it into view. Do not repeat the same blind click |
| Element id no longer valid / `STALE_SNAPSHOT` | Call `getAccessibilityTree()` again and use the new id. Ids change after every dialog or re-render |
| A `click` reports dispatched but nothing changed | Take a screenshot: if Chrome's title bar is dimmed, call `chrome.activate()` once (tell the user), re-read the tree and retry. If a Chrome prompt consumed the click, dismiss it ("Not today" for the password prompt; never accept terms or turn on 2FA) and retry once. Then report what is stuck |
| `win.setValue` reports dispatched but a checkbox / Image Type did not change | Chrome ignores `setValue` on these controls. Click the checkbox and read the tree back; choose Image Type with the popup click, then `chrome.pressKey('Down')` ×3 and `chrome.pressKey('Return')` (Human → 2D → 3D → Photorealistic (Cinematic); count from the current value). See the DSH Computer Use reference §4 |
| The tree shows `AXPopUpButton expanded=true = "Image Type: ..."` | Chrome's native select menu is open. Press `Down` the right number of times and then `Return`; do not `win.click` the `AXMenuItem` ids |
| Typed the prompt and checked the boxes, but auto-enhance is ticked again | Typing re-ticks **Automatically enhance my image prompt**. Untick it (click, wait, read `= "0"`) immediately before **Create Image** |
| A checkbox label lost its leading glyph / id changed after clicking it | Normal in Chrome: the focused checkbox loses the glyph and ids shift. Re-read the tree and match the readable label |
| Operation times out | Image generation takes minutes. The tool keeps the final answer for a long timeout; the agent may wait, but should never fire the same generation twice. On a timeout it first checks the dialog/carousel for results |
| Screenshot is downscaled / small labels hard to read | The screenshot result carries a message ref; `acp_read_original_image(ref)` returns full resolution |
| System input needs approval | Window-directed `click` and typing worked in testing. Only use `useSystemInput: true` if window-directed routing is refused, and only after the user approves |

## Browser and site prompts

- **Chrome "Protect your account" / password prompts** — Chrome-owned popup (it appeared on first launch in testing and cleared itself after a few seconds). If it stays: dismiss with **Not today** (or Escape). It is not a VideoExpress step. Never click **Turn on** or change a password for the user.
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

Upstream v0.x shipped a Python CLI and an audit-first flow; sandboxed ChatGPT/Codex runs failed to launch processes and never reached the video. Upstream v1.x removed the CLI and moved everything to the browser; this edition moves that browser step to DeepSeek Harness Computer Use. There is no CLI, no install step and no pre-production audit here either — intake, then the Story Approval Gate, then production.
