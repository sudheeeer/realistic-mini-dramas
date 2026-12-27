# Realistic Mini Dramas — for DeepSeek Harness (VideoExpress)

**v1.6.1-dsh · DeepSeek Harness edition · 2026-12-27**

The DeepSeek Harness adaptation of [ai-playbooks/realistic-mini-dramas](https://github.com/ai-playbooks/realistic-mini-dramas) (v1.3.0). It is a prompt package — no app code and no automation script for VideoExpress. A DeepSeek Harness agent (`cua_run_code`, the Computer Use tool) produces a short mini drama (Vertical 9:16 or Landscape 16:9) or a fictional mock documentary end to end in the [VideoExpress web app](https://app.videoexpress.ai/), using **your real, signed-in Chrome window**: script, storyboard, consistent characters, start images, image-to-video clips, dead-air trimming, save and export. It first shows you the complete story in chat and generates nothing until you explicitly approve it.

**Changing for this edition — the Indian setting.** Every drama is Indian-set: Indian cast, Indian wardrobe and Indian locations, unless the user explicitly asks for a different setting for a particular story. This is a default of this edition that goes beyond upstream, written into PLAYBOOK Section 0 and into the style tags, Character Bible and shot checks. It relies on prompt words and on the agent looking at the returned pictures.

Adapted for DSH by [@sudheeeer](https://github.com/sudheeeer). App steps are the upstream playbook; this edition changes how the agent drives the app and where the production ledger lives.

## What changed from the upstream playbook

| Upstream (ChatGPT / Claude / Codex) | This DeepSeek Harness edition |
|---|---|
| Intake asked only Topic, Style and Length, silently assuming defaults | **Intake asks for ratio, style and duration every time** (plus topic and an optional reference video): Ratio **Vertical 9:16** or **Landscape 16:9**; Style Realistic / Mock Documentary / 3D / 2D / other; Duration 15–90 s (suggested 45 s). If you already gave some, it asks only for the rest; it never silently defaults a missing one. If you leave a choice to it: Vertical 9:16, Realistic, 45 s |
| No story approval — goes from intake straight to generating | **Story Approval Gate (Section 2c, mandatory):** after intake the agent writes the script and storyboard, shows the complete story in chat (ending included) and waits. Nothing is generated — not even character portraits — until you explicitly approve. Changes are revised and shown again |
| "Browser tool" / cloud browser | **Computer Use** (`cua_run_code`) driving **Google Chrome** on the desktop — the browser you are already signed in to. Verified patterns in [references/dsh-computer-use.md](skills/realistic-mini-dramas/references/dsh-computer-use.md) |
| Neutral casting and locations; a Western default in examples | **Indian setting by default** (Section 0): Indian names, Indian cast, Indian dress (saree, kurta, salwar kameez, handloom, office formals as fits the milieu) and Indian locations; Playbook and worked-example characters are Indian |
| ChatGPT **Full access** note and permission steps | Removed. DSH's own approval prompts, screen lock and browser prompts are respected; window-directed actions needed no system-input approval in testing |
| Project source / chat memory for the record | **`production/<slug>/PRODUCTION.md` in the workspace** (script, shot list, Bible lines, ledger, resume block), written with the file tools; chat carries the short card and checkpoints |
| Agent assumed it could hear audio | Computer Use returns pictures, not sound: keep recorded ranges for Mock Documentary, mark audio `unverified`, fall back to the default trims for standard formats when motion/audio can't be judged |
| "Play/sample" instructions for ChatGPT cloud browser | Replaced with DSH behaviour: re-read the accessibility tree and screenshot after every action, never reuse stale element ids, recover from `FOREGROUND_REQUIRED` / `WINDOW_OBSCURED` / `SESSION_LOCKED` |
| `CLAUDE.md`, `CHATGPT_SETUP.md` | Removed. New [DSH_SETUP.md](DSH_SETUP.md) and [AGENTS.md](AGENTS.md) for DeepSeek Harness |
| Prompt package only | Also a **DeepSeek Harness skill bundle** (`package.json`, `cordis.patch.yml`, `index.js`) that registers the `realistic-mini-dramas` skill and a short system-prompt section |
| GitHub URLs pointed at `ai-playbooks/…` | Point at `sudheeeer/realistic-mini-dramas`; local `PLAYBOOK.md` is the primary copy for DSH |

**Live verification status:** upstream's app steps were verified in a small two-shot 3D run on 2026-12-18; a full-length drama, Realistic and Mock Documentary were not. On 2026-12-27 this edition ran live probes with DSH Computer Use. **Safari probe (v1.4.0-dsh):** home screen, the **Create Video From Prompt** dialog, the **My Videos** dialog, the Image Type native select (Photorealistic (Cinematic)), Vertical 9:16, **one complete image generation** and **Save Image to My AI Images** (one vertical image in ~25–35 s, generation ID `6581d479-cffc-4de5-88b3-0e309a7eec2d`; screenshot under `production/test-one-generation/`, git-ignored). **Chrome probe (v1.5.0-dsh, the browser for this edition):** opened the dialog from the Create Video From Prompt card, selected `Vertical 9:16`, set Image Type to `Photorealistic (Cinematic)` through Chrome's native select (Down ×3 + Return), toggled a checkbox, typed the Image Prompt and read it back — no generation in that probe. **Chrome generation test (v1.5.1-dsh) — one Indian-set shot end to end:** `Vertical 9:16`, `Photorealistic (Cinematic)`, Creative mode OFF, auto-enhance OFF, Share OFF; **Create Image** returned one 9:16 still in ~8–10 s (generation `2393ba3b-8175-4866-8723-b87ef68b246e` — an Indian woman in a mustard handloom kurta with a braid and silver jhumkas holding masala chai at an old-Hyderabad roadside stall, an Indian chaiwala and steel kettle behind her); **Save Image** → toast `Your image has been saved in your Media Library in the category "My AI Images".`; then **Create Video** with a typed Video and Audio Prompt, Advanced Mode ON, Manual Video Length 4 s (video `f6edaa27-7634-416b-a473-7559f371c1e4`). About a minute later the toast read `The generation of your AI Video has been successfully completed.` with **Show me**. The clip was downloaded from the library card's context menu and measured: **1080×1920, 24 fps, 4.04 s, H.264 + AAC stereo 48 kHz**; sampled frames show her lifting the glass, sipping and smiling as the kettle pours — Indian casting and setting held in every sampled frame, no burned-in text. Details and evidence: `CHANGELOG.md` (1.5.1-dsh) and `production/test-image-and-video/PRODUCTION.md`. **Known deviations:** `Locked camera` did not prevent a push-in, and "Framed from mid-chest up" produced a three-quarter still — prompt wording is a request, so check the result and regenerate once within the attempt limit. Both probes showed that **typing the prompt re-ticks *Automatically enhance my image prompt***; in Chrome `win.setValue` does not change checkboxes or the select. **Not yet verified through DeepSeek Harness: selecting among multiple image results (only one appeared), in-app Play preview, audio content (an audio stream exists; the agent cannot hear it), timeline drag/trim, Auto Align, project Save, Export, My Videos download, and a full drama end to end.** The single Safari probe image predates the Indian-setting default and drifted Western; it is a control test, not a drama deliverable.

## Quick start

1. **Sign in to VideoExpress in Google Chrome** (https://app.videoexpress.ai/) on the machine running DeepSeek Harness. Make sure Computer Use has Screen Recording and Accessibility permission. The agent sees only the browser window it selects, not other apps' content.
2. **Give DSH this repository.** Either install it as a DSH skill bundle (see [DSH_SETUP.md](DSH_SETUP.md) for the one-line profile install) or open this folder as the chat's workspace (its [AGENTS.md](AGENTS.md) is auto-loaded). The `realistic-mini-dramas` skill tells the agent to follow [PLAYBOOK.md](PLAYBOOK.md).
3. **Send the short prompt** from [SYSTEM_PROMPT.md](SYSTEM_PROMPT.md) — or simply:

   > Mini Drama Producer. Topic: a nurse finds her own name on a stranger's chart. Ratio: Vertical 9:16. Style: Realistic. Duration: 45 s.

The agent asks once for **Topic, Ratio, Style and Duration**, plus an optional reference video — asking only for what you did not supply and never silently defaulting a missing ratio, style or duration. If you explicitly leave a choice to it, it uses Vertical 9:16, Realistic (or Mock Documentary if you asked for it) and 45 s. After your reply it writes the script and shot-by-shot storyboard into `production/<slug>/PRODUCTION.md`, posts the **complete story in chat** and asks whether to start generating. Nothing is generated before you explicitly approve at this **Story Approval Gate**; if you ask for changes, it revises the story and shows it again. After you approve, it records your approval, posts a 5-line production card and starts. It posts a checkpoint every five shots or fewer, trims, saves and exports — then reports the real status and the My Videos download link. Each image and video uses your VideoExpress credits.

### Three ways to run it in DeepSeek Harness

| Route | Good for | How |
|---|---|---|
| **Skill bundle** (recommended) | Every new chat can discover the skill | Install this repo into your DSH profile (`@local/realistic-mini-dramas`). The `realistic-mini-dramas` skill appears automatically; ask for a mini drama in any chat. See [DSH_SETUP.md](DSH_SETUP.md) |
| **Workspace repo** | No installation | Open this folder as the workspace; [AGENTS.md](AGENTS.md) is read first. Paste [SYSTEM_PROMPT.md](SYSTEM_PROMPT.md) or just name the topic, ratio, style and duration |
| **Paste the prompt** | Any DSH chat with Computer Use | Paste everything below the line in [SYSTEM_PROMPT.md](SYSTEM_PROMPT.md); it loads `PLAYBOOK.md` from the workspace or GitHub. [PROMPT_COMPACT.md](PROMPT_COMPACT.md) is a fallback if the playbook cannot be loaded |

## What the agent does

```text
Intake (one message: topic, ratio, style, duration, optional reference) → script and shot-by-shot storyboard → write production/<slug>/PRODUCTION.md
STORY APPROVAL GATE: post the complete story in chat → wait for explicit user approval
                 (changes → revise → show the full revised story → wait again)
→ production card → Section 3–4: style row → Character Bible (full + upper-body lines) → consistent character portraits
Section 5–6: per shot: Create Image → pick image → Create Video once → ledger
Section 7: My AI Videos → New timeline → drag clips → Auto Align Clips → caption QC
           → trim dead air (or the honest fallback) → Auto Align Clips → Save → Export mp4
Section 8: deliver the My Videos link, project name, duration, checked vs approximate
```

For **Mock Documentary** (mockumentary, Eschaton-style interview, or the reference video), the playbook switches to a slower interview format: one shared job, a mistaken assumption, a clarifying question, a changed return to work; serial takes, continuity between clips, and preserved thinking pauses. See [the directing guide](skills/realistic-mini-dramas/references/mock-documentary.md) and [the worked example](examples/mock-documentary-the-sound-archive.md). In DSH the agent cannot hear the audio, so it keeps the recorded ranges and marks audio checks unverified instead of pretending to evaluate them.

## Files

| Path | What it is |
|---|---|
| [PLAYBOOK.md](PLAYBOOK.md) | **The full instructions** the agent reads and follows. Ends with `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.6.1-dsh — Sections 0–9 complete.` |
| [playbook/part-1…part-4](playbook/) | The same playbook split into four parts (Sections 0–2, 3–4, 5–6, 7–9) for stage-by-stage reloading after interruptions |
| [SYSTEM_PROMPT.md](SYSTEM_PROMPT.md) | Short loader prompt for a DSH chat; shows the one-time setup facts and points at the playbook |
| [DSH_SETUP.md](DSH_SETUP.md) | How to put this repo into DeepSeek Harness, install the skill bundle, and what to expect from Computer Use |
| [AGENTS.md](AGENTS.md) | Auto-loaded by coding agents in this repo: use Computer Use, don't automate VideoExpress over HTTP, write the ledger to a file |
| [PROMPT_COMPACT.md](PROMPT_COMPACT.md) | Shortened playbook for when the full one can't be loaded |
| [skills/realistic-mini-dramas/](skills/realistic-mini-dramas/) | DSH Agent Skill: `SKILL.md` plus the verified [DSH Computer Use reference](skills/realistic-mini-dramas/references/dsh-computer-use.md), the [VideoExpress UI map](skills/realistic-mini-dramas/references/videoexpress-ui-map.md), [pacing and trim guide](skills/realistic-mini-dramas/references/fast-pacing-and-trim.md) and [mock documentary guide](skills/realistic-mini-dramas/references/mock-documentary.md) |
| [package.json](package.json), [cordis.patch.yml](cordis.patch.yml), [index.js](index.js) | DeepSeek Harness bundle glue: registers the skill and a system-prompt section; no code runs against VideoExpress |
| [examples/](examples/) | Complete storyboards (Realistic, Mock Documentary, 3D, 2D) with every prompt written out, recast and relocated for the Indian setting |
| [docs/troubleshooting.md](docs/troubleshooting.md) | Symptom → fix, with the DSH Computer Use rows |
| [docs/community-entry.md](docs/community-entry.md) | Copy-ready description of this edition |
| [GITHUB_UPLOAD.md](GITHUB_UPLOAD.md) | How this copy is maintained and pushed |
| [CHANGELOG.md](CHANGELOG.md) | What changed, per version |

## Good to know

- **You approve the story before anything is generated.** The agent shows the complete story, every shot and the cast in chat and waits for your explicit "approved" / "go ahead". Before that it cannot create images, character portraits or videos. Asking for changes brings you the revised full story to approve.
- **You choose the ratio, style and duration.** The first reply asks for Topic, Ratio (Vertical 9:16 or Landscape 16:9), Style (Realistic, Mock Documentary, 3D, 2D or other) and Duration (15–90 s, suggested 45 s). If you already gave some, the agent asks only for the rest. Leaving a choice to the agent uses Vertical 9:16, Realistic and 45 s.
- Each image and video generation uses your VideoExpress credits. A standard 45 s drama is about 15 images plus 15 videos, plus a few retries. The agent never buys credits or upgrades.
- Every image and video is prompted Indian-set by default (Indian people, dress and locations). To request another setting for a particular story, say so in your intake message; the agent records the override in the production card.
- VideoExpress renders up to 5 videos in parallel. Mock Documentary renders one at a time for continuity.
- **Screenshots are pictures only.** The agent cannot hear the generated takes. Where audio matters it says so rather than claiming a check it could not do.
- The production ledger is a file in your workspace. If the chat is interrupted, start again and point the agent at `production/<slug>/PRODUCTION.md`; it re-reads My AI Videos, saved projects and My Videos before resuming.
- VideoExpress hosts exports in **My Videos** for up to **50 days**. Download the mp4 when it's delivered.
- The agent never accepts legal terms, disclaimers, billing changes or public-sharing for you; it asks you to take over that browser window, or to unlock the desktop if DSH reports the session is locked.

## Credits and licence

Adapted from [ai-playbooks/realistic-mini-dramas](https://github.com/ai-playbooks/realistic-mini-dramas) v1.3.0 by the same authors' upstream prompt package; this DeepSeek Harness edition is maintained at [sudheeeer/realistic-mini-dramas](https://github.com/sudheeeer/realistic-mini-dramas). The workflow was tested against the live VideoExpress app; VideoExpress is a third-party service.

See [CHANGELOG.md](CHANGELOG.md) for what changed.
