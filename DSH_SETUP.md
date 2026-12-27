# Using this repository in DeepSeek Harness

This is the DeepSeek Harness edition (v1.5.0-dsh) of the realistic-mini-dramas prompt package. It can be used three ways — the first is recommended, the other two need no installation.

Two things mark this edition out from upstream: the agent drives **Google Chrome** through DeepSeek Harness Computer Use, and **every drama is Indian-set by default** — Indian cast, Indian wardrobe and Indian locations — unless you explicitly ask for a different setting for a particular story (PLAYBOOK Section 0).

## What you need

| Need | Why / how |
|---|---|
| **DeepSeek Harness desktop** with the **Computer Use** tool (`cua_run_code`) | The agent drives the browser with CUA. `cua.getCapabilities()` shows whether the platform supports it |
| **Screen Recording + Accessibility** for the Computer Use helper | Needed to read the browser window's accessibility tree and take screenshots. Grant them in the Computer Use permission page / macOS System Settings if DSH reports them missing |
| **Google Chrome signed in to https://app.videoexpress.ai/** | Chrome is the browser of this edition (v1.5.0-dsh). `open -a "Google Chrome" "https://app.videoexpress.ai/"` opens it; the agent then selects the window titled "Video Express - Google Chrome" |
| **This repository reachable** | Installed as a skill bundle, or open as the chat's workspace, or the playbook loaded from GitHub |

The agent never needs your VideoExpress password. If VideoExpress shows a login/verification page, a one-time Terms or disclaimer screen, or a billing/upgrade screen, it stops and asks you to take over that same browser window.

## Route A — install the skill bundle (recommended)

The repository root is a DeepSeek Harness bundle: `package.json` (`dsh.bundle.patch`), `cordis.patch.yml`, `index.js`. It registers:

- the skill **`realistic-mini-dramas`** (from `skills/realistic-mini-dramas/SKILL.md` plus its references, examples and `PLAYBOOK.md`), and
- a short **system-prompt section** telling every new chat when to load that skill.

No code in the bundle talks to VideoExpress; `index.js` only registers the skill and the prompt section.

**Install from the DeepSeek Harness UI:** **Plugins → Add plugin** → choose the local directory of this repository (the folder holding `package.json`).

**Or ask DSH in a chat that has the `plugin_manager` tool** (e.g. "install the local plugin at `/path/to/realistic-mini-dramas`"). That tool's `install_bundle` action takes the **absolute package directory** as `target`. Installing changes your profile for every session and needs your approval; it survives restarts.

**Verify:** open the Plugins settings — the bundle should appear as **Realistic mini dramas** with the vertical-video icon and this description: "Produce a fast vertical mini drama or mock documentary in VideoExpress through Computer Use in your signed-in browser: script, storyboard, characters, shots, trim and export." In a new session ask "what does the realistic-mini-dramas skill do?" or simply start with the prompt from `SYSTEM_PROMPT.md`.

On the author's Mac this exact install was run through `plugin_manager install_bundle` on 2026-12-27: it returned `application: "applied"` and the `realistic-mini-dramas` skill appeared in the catalog immediately, without a restart.

**If the bundle does not appear after installation:** check the plugin row in Plugins (enable it if disabled), then start a new chat or restart DeepSeek Harness. If a row reports an error, the plugin's detail page shows the message.

To uninstall: Plugins → the bundle → remove (this only removes the registered skill; your files and productions stay).

## Route B — open this repository as the workspace

No install. In DeepSeek Harness open a chat whose working directory is this repository. Its `AGENTS.md` is auto-loaded and tells the agent to follow `PLAYBOOK.md`, read `skills/realistic-mini-dramas/references/dsh-computer-use.md` first, use Computer Use, and keep the ledger in `production/<slug>/PRODUCTION.md`.

Then paste everything below the line in `SYSTEM_PROMPT.md` into the chat (it already has your topic/style options at the bottom), or type:

> Mini Drama Producer. Topic: … Style: … Length: 45 s

## Route C — paste the short prompt in any DSH chat with Computer Use

Paste `SYSTEM_PROMPT.md`. It tells the agent to read `PLAYBOOK.md` from this repository, or fetch

- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/PLAYBOOK.md
- fallback parts: https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-1-rules-intake-script.md, `part-2-style-and-character.md`, `part-3-shots-and-prompts.md`, `part-4-edit-deliver-troubleshoot.md`

`PROMPT_COMPACT.md` is the shortened fallback if none of those can be read. The full playbook ends with the line `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.5.0-dsh — Sections 0–9 complete.` — the agent checks that line so a truncated fetch is never mistaken for the whole playbook.

## How DeepSeek Harness differs from the ChatGPT/Claude edition

| Topic | In this edition |
|---|---|
| Browser | **Computer Use** drives the real Google Chrome window you're signed in to. No cloud browser, no browser extension, no connection to the site's API |
| Setting | **Indian-set by default** (Section 0): Indian names, Indian cast, Indian dress and Indian locations, checked in the Character Bible and in every returned picture. Another setting only when you ask for it for that story |
| Permissions | No ChatGPT "Full access" setting. DSH's own approval prompts apply. In testing, window-directed `click`/typing on the Chrome window needed no system-input approval; `useSystemInput: true` was not needed. If DSH asks for approval, use that operation only when needed. Chrome's `setValue` does not change its checkboxes or the Image Type select — the agent clicks checkboxes and picks the select with Down ×3 + Return |
| Tool names | `cua_run_code` (JS/TS program using the `cua` object). Everything else in the playbook that says "click", "read the page", "type" means a CUA action, described concretely in `skills/realistic-mini-dramas/references/dsh-computer-use.md` |
| Production record | The upstream "Project source / chat memory" becomes a **file**: `production/<slug>/PRODUCTION.md` in the workspace, written with the file tools and kept current every shot. Chat gets only the 5-line card and compact checkpoints |
| Sound | **Computer Use returns pictures, not audio.** The agent can inspect screenshots while the preview plays, but it cannot hear voice, breaths or room tone. For Mock Documentary it keeps the recorded clip ranges and marks audio `unverified`. For standard formats it uses the default trims when motion/audio can't be judged and reports them as approximate |
| Recovery | `SESSION_LOCKED` → ask the user to unlock the desktop. `FOREGROUND_REQUIRED` / `WINDOW_OBSCURED` → re-observe, optionally `chrome.activate()` once (tell the user), dismiss browser-owned prompts. Window gone → reopen Chrome on the app URL (`open -a "Google Chrome" "https://app.videoexpress.ai/"`). Never replay uncertain input; re-read the tree/screenshot first |
| Prompt files | `SYSTEM_PROMPT.md`, `PROMPT_COMPACT.md`, `PLAYBOOK.md` and the skill all point at DeepSeek Harness; `CLAUDE.md` and `CHATGPT_SETUP.md` were removed. The old upstream copy stays at [ai-playbooks/realistic-mini-dramas](https://github.com/ai-playbooks/realistic-mini-dramas) |

## What was verified, and what wasn't

On **2026-12-27** on the live app, two probes were run with DeepSeek Harness Computer Use.

**Chrome probe (v1.5.0-dsh — the browser of this edition):**

- found the Chrome window titled "Video Express - Google Chrome" among Chrome's other tabs; the page briefly showed `/login`, then loaded signed in;
- opened the **Create Video From Prompt** dialog from the right-rail card;
- selected `Vertical 9:16` in the dialog; the highlight turned purple;
- opened the **Image Type** native select and chose **Photorealistic (Cinematic)** with keyboard Down ×3 + Return (starting from Human); read the chosen value back;
- toggled **Use Creative mode** ON and back OFF, and read it back both times (the Image Type select greys out while it is ON);
- unticked **Share this in the public gallery** (it was ON by default);
- clicked the **Image Prompt** textarea and typed a prompt with `chrome.typeText`; the full value read back in the tree; typing re-ticked **Automatically enhance my image prompt**;
- closed the dialog without generating a second image. Chrome's own "Protect your account" prompt appeared on first launch and cleared itself before the page finished loading; it was not clicked.

**Safari probe (v1.4.0-dsh, the first run of that day):**

- the Safari page, accessibility tree, **My Videos** dialog, and the prompt dialog's two text areas with typing and `setValue` (Safari only — `setValue` does nothing in Chrome);
- an Image Type choice via Safari's `AXMenuItem` invoke; **Vertical 9:16**; **Create Image** → **Save Image** → toast `Your image has been saved in your Media Library in the category "My AI Images".` One test image came back in ~25–35 s as a single 9:16 image (generation ID `6581d479-cffc-4de5-88b3-0e309a7eec2d`, screenshot in `production/test-one-generation/`); typing the prompt re-ticked **Automatically enhance my image prompt** there too;
- that test image predates the Indian-setting default and shows a Western-looking woman; it is a control test, not a drama deliverable.

No video was generated and no project saved, exported or shared in either probe.

**Not yet verified through DeepSeek Harness:** Create Image and Create Video in Chrome, video completion, selecting among multiple image results (only one appeared in the generation test), scrolling, dragging clips or trim edges, timeline alignment/trim, project save, export, and sampling a playing preview. The app steps for those come from upstream's v1.3.0 live test. Treat first attempts with the Section 9 retry rules and the fallbacks in Section 7.

## Where things are

- The production agent needs `PLAYBOOK.md`, `skills/realistic-mini-dramas/` and `examples/` — all in this repo or bundle.
- The ledger directory `production/` is git-ignored: your productions stay local.
- `tools/split_playbook.py` regenerates `playbook/part-*.md` from `PLAYBOOK.md` when you edit the playbook. It is a maintenance helper only; the production agent does not run it.
