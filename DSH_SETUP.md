# Using this repository in DeepSeek Harness

This is the DeepSeek Harness edition (v1.6.1-dsh) of the realistic-mini-dramas prompt package. It can be used three ways — the first is recommended, the other two need no installation.

Three things mark this edition out from upstream: the agent drives **Google Chrome** through DeepSeek Harness Computer Use; **every drama is Indian-set by default** — Indian cast, Indian wardrobe and Indian locations — unless you explicitly ask for a different setting for a particular story (PLAYBOOK Section 0); and **it shows you the complete story and waits for your explicit approval before generating anything** (Story Approval Gate, PLAYBOOK Section 2c).

## What you need

| Need | Why / how |
|---|---|
| **DeepSeek Harness desktop** with the **Computer Use** tool (`cua_run_code`) | The agent drives the browser with CUA. `cua.getCapabilities()` shows whether the platform supports it |
| **Screen Recording + Accessibility** for the Computer Use helper | Needed to read the browser window's accessibility tree and take screenshots. Grant them in the Computer Use permission page / macOS System Settings if DSH reports them missing |
| **Google Chrome signed in to https://app.videoexpress.ai/** | Chrome is the browser of this edition (v1.6.1-dsh). `open -a "Google Chrome" "https://app.videoexpress.ai/"` opens it; the agent then selects the window titled "Video Express - Google Chrome" |
| **This repository reachable** | Installed as a skill bundle, or open as the chat's workspace, or the playbook loaded from GitHub |

The agent never needs your VideoExpress password. If VideoExpress shows a login/verification page, a one-time Terms or disclaimer screen, or a billing/upgrade screen, it stops and asks you to take over that same browser window.

## Route A — install the skill bundle (recommended)

The repository root is a DeepSeek Harness bundle: `package.json` (`dsh.bundle.patch`), `cordis.patch.yml`, `index.js`. It registers:

- the skill **`realistic-mini-dramas`** (from `skills/realistic-mini-dramas/SKILL.md` plus its references, examples and `PLAYBOOK.md`), and
- a short **system-prompt section** telling every new chat when to load that skill.

No code in the bundle talks to VideoExpress; `index.js` only registers the skill and the prompt section.

**Install from the DeepSeek Harness UI:** **Plugins → Add plugin** → choose the local directory of this repository (the folder holding `package.json`).

**Or ask DSH in a chat that has the `plugin_manager` tool** (e.g. "install the local plugin at `/path/to/realistic-mini-dramas`"). That tool's `install_bundle` action takes the **absolute package directory** as `target`. Installing changes your profile for every session and needs your approval; it survives restarts.

**Verify:** open the Plugins settings — the bundle should appear as **Realistic mini dramas** with the vertical-video icon and this description: "Produce a fast Indian-set mini drama or mock documentary (ratio, style and duration asked at intake) in VideoExpress through Computer Use in your signed-in Chrome window: script, storyboard shown for your explicit approval before any generation, characters, shots, trim and export." In a new session ask "what does the realistic-mini-dramas skill do?" or simply start with the prompt from `SYSTEM_PROMPT.md`.

On the author's Mac this exact install was run through `plugin_manager install_bundle` on 2026-12-27: it returned `application: "applied"` and the `realistic-mini-dramas` skill appeared in the catalog immediately, without a restart.

**If the bundle does not appear after installation:** check the plugin row in Plugins (enable it if disabled), then start a new chat or restart DeepSeek Harness. If a row reports an error, the plugin's detail page shows the message.

To uninstall: Plugins → the bundle → remove (this only removes the registered skill; your files and productions stay).

## Route B — open this repository as the workspace

No install. In DeepSeek Harness open a chat whose working directory is this repository. Its `AGENTS.md` is auto-loaded and tells the agent to follow `PLAYBOOK.md`, read `skills/realistic-mini-dramas/references/dsh-computer-use.md` first, use Computer Use, and keep the ledger in `production/<slug>/PRODUCTION.md`.

Then paste everything below the line in `SYSTEM_PROMPT.md` into the chat (it already has your topic/ratio/style/duration options at the bottom), or type:

> Mini Drama Producer. Topic: … Ratio: Vertical 9:16. Style: … Duration: 45 s

## Route C — paste the short prompt in any DSH chat with Computer Use

Paste `SYSTEM_PROMPT.md`. It tells the agent to read `PLAYBOOK.md` from this repository, or fetch

- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/PLAYBOOK.md
- fallback parts: https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-1-rules-intake-script.md, `part-2-style-and-character.md`, `part-3-shots-and-prompts.md`, `part-4-edit-deliver-troubleshoot.md`

`PROMPT_COMPACT.md` is the shortened fallback if none of those can be read. The full playbook ends with the line `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.6.1-dsh — Sections 0–9 complete.` — the agent checks that line so a truncated fetch is never mistaken for the whole playbook.

## How DeepSeek Harness differs from the ChatGPT/Claude edition

| Topic | In this edition |
|---|---|
| Browser | **Computer Use** drives the real Google Chrome window you're signed in to. No cloud browser, no browser extension, no connection to the site's API |
| Intake | **Asks for ratio, style and duration every time**, alongside topic and an optional reference video (Section 1). Ratio **Vertical 9:16** or **Landscape 16:9**; Style Realistic / Mock Documentary / 3D / 2D / other; Duration 15–90 s (suggested 45 s). If you already supplied some, the agent asks only for the rest and never silently defaults a missing choice. If you explicitly leave one to it: Vertical 9:16, Realistic (or Mock Documentary if requested), 45 s |
| Setting | **Indian-set by default** (Section 0): Indian names, Indian cast, Indian dress and Indian locations, checked in the Character Bible and in every returned picture. Another setting only when you ask for it for that story |
| Story approval | **Mandatory Story Approval Gate (Section 2c).** After the intake the agent writes the script and storyboard, posts the complete story in chat (ending included) and waits. It generates no image, character portrait, Save Image or video until you explicitly approve ("approved", "go ahead", "yes, generate"). Changes are revised and shown again. After approval it posts the card and proceeds without asking again for each shot |
| Permissions | No ChatGPT "Full access" setting. DSH's own approval prompts apply. In testing, window-directed `click`/typing on the Chrome window needed no system-input approval; `useSystemInput: true` was not needed. If DSH asks for approval, use that operation only when needed. Chrome's `setValue` does not change its checkboxes or the Image Type select — the agent clicks checkboxes and picks the select with Down ×3 + Return |
| Tool names | `cua_run_code` (JS/TS program using the `cua` object). Everything else in the playbook that says "click", "read the page", "type" means a CUA action, described concretely in `skills/realistic-mini-dramas/references/dsh-computer-use.md` |
| Production record | The upstream "Project source / chat memory" becomes a **file**: `production/<slug>/PRODUCTION.md` in the workspace, written with the file tools and kept current every shot. Chat gets only the 5-line card and compact checkpoints |
| Sound | **Computer Use returns pictures, not audio.** The agent can inspect screenshots while the preview plays, but it cannot hear voice, breaths or room tone. For Mock Documentary it keeps the recorded clip ranges and marks audio `unverified`. For standard formats it uses the default trims when motion/audio can't be judged and reports them as approximate |
| Recovery | `SESSION_LOCKED` → ask the user to unlock the desktop. `FOREGROUND_REQUIRED` / `WINDOW_OBSCURED` → re-observe, optionally `chrome.activate()` once (tell the user), dismiss browser-owned prompts. Window gone → reopen Chrome on the app URL (`open -a "Google Chrome" "https://app.videoexpress.ai/"`). Never replay uncertain input; re-read the tree/screenshot first |
| Prompt files | `SYSTEM_PROMPT.md`, `PROMPT_COMPACT.md`, `PLAYBOOK.md` and the skill all point at DeepSeek Harness; `CLAUDE.md` and `CHATGPT_SETUP.md` were removed. The old upstream copy stays at [ai-playbooks/realistic-mini-dramas](https://github.com/ai-playbooks/realistic-mini-dramas) |

## What was verified, and what wasn't

On **2026-12-27** on the live app, three runs were made with DeepSeek Harness Computer Use: a Safari control probe (v1.4.0-dsh), a Chrome control probe (v1.5.0-dsh) and a **Chrome generation test (v1.5.1-dsh, the browser of this edition)**. Local evidence for the generation test is in `production/test-image-and-video/` (git-ignored; see its `PRODUCTION.md`). The **Story Approval Gate** was added in v1.6.0-dsh at the user's request as a workflow rule in every entry point; the **ratio / style / duration intake** (v1.6.1-dsh) is also a prompt-only change. No live drama was generated to exercise either.

**Chrome generation test (v1.5.1-dsh) — one Indian-set shot end to end:**

- Opened the **Create Video From Prompt** dialog from the right-rail card; chose `Vertical 9:16` (purple highlight) and `Photorealistic (Cinematic)` (Image Type native select: click popup, Down ×3, Return — read back). Unticked auto-enhance and `Share this in the public gallery`; Creative mode, Consistent Character, Lipsync and Narration off.
- Typed both the Image Prompt and the Video and Audio Prompt with `chrome.typeText`; the values read back in full. Typing re-ticked `Automatically enhance my image prompt` — unticked again and read 0.
- Turned **Advanced Mode** ON: `Automatically enhance my video prompt` 0, `Video Only (No Sound)` 0, `Manual Video Length, sec` 1, slider `AXSlider` read back **4** (a click by element id landed on 7; Left ×3 took it to 4).
- Clicked **Create Image** once. One 9:16 image came back in **~8–10 s** (generation id `2393ba3b-8175-4866-8723-b87ef68b246e`): an Indian woman in a mustard handloom kurta with a braid and silver jhumkas holding masala chai at an old-Hyderabad roadside stall, an Indian chaiwala and steel kettle behind her. **Only one image appeared** (no carousel). **Save Image** → toast `Your image has been saved in your Media Library in the category "My AI Images".`
- Clicked **Create Video** once → toast `Your video will appear in your Media Library under the My Media tab when it’s ready.` and `Video: f6edaa27-7634-416b-a473-7559f371c1e4`. About **one minute** later the toast `The generation of your AI Video has been successfully completed.` appeared with **Show me**; `win.invoke` opened Media Library → My Media (window `click` did not dismiss the toast).
- The clip card showed `2.51 MB • 1080x1920`. Double-click opened the card's context menu; **Details** showed the prompts, `Image Style: photorealistic` and the id (no duration). **Download** opened Chrome's native **Save sheet** in a separate window; saving it into `production/test-image-and-video/` gave a file measured by ffprobe: **4.04 s, 1080×1920, 24 fps, 97 frames, H.264 video + AAC LC stereo 48 kHz** — the 4 s manual length was honoured.
- Frame review of that MP4: the woman lifts the glass, sips, lowers it and smiles while the kettle pours behind; Indian casting and setting held in every sampled frame; no burned-in text. **Deviations:** a prompt saying `Locked camera.` still produced a visible push-in; a still requested as mid-chest returned three-quarter. Prompt wording is a request, so check results.

**Chrome control probe (v1.5.0-dsh):** dialog opened, `Vertical 9:16`, `Photorealistic (Cinematic)` via Down ×3 + Return, Creative mode toggled ON→OFF with readback, Share unticked, prompt typed with value read back (typing re-ticked auto-enhance), dialog closed without generating. Confirmed `win.setValue` does not change Chrome checkboxes or the select, and `chrome.activate()` was needed before clicks registered after a browser focus change.

**Safari control probe (v1.4.0-dsh):** `My Videos` dialog, prompt dialog, Image Type via Safari `AXMenuItem` invoke, one complete image generation in ~25–35 s (generation id `6581d479-cffc-4de5-88b3-0e309a7eec2d`; Western-looking woman because the Indian default came later) and Save Image → same toast. No video.

**Still not verified through DSH:** selecting among multiple image results (only one appeared), in-app Play preview (playback was verified from the downloaded MP4), audio content (an audio stream exists; the agent cannot hear), scrolling in the app, dragging clips or trim edges, timeline alignment/trim/Auto Align, project Save, Export, My Videos download and a full drama end to end. The app steps for those remain upstream v1.3.0's live test; use the retry rules and Section 7 fallbacks on first attempts.

## Where things are

- The production agent needs `PLAYBOOK.md`, `skills/realistic-mini-dramas/` and `examples/` — all in this repo or bundle.
- The ledger directory `production/` is git-ignored: your productions stay local.
- `tools/split_playbook.py` regenerates `playbook/part-*.md` from `PLAYBOOK.md` when you edit the playbook. It is a maintenance helper only; the production agent does not run it.
