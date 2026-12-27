# Realistic Mini Dramas Workflow — DeepSeek Harness edition

**Slug:** `realistic-mini-dramas-workflow`
**Upstream creator:** @videoexpress · **DSH adaptation:** [@sudheeeer](https://github.com/sudheeeer)
**Version:** 1.6.1-dsh · 2026-12-27
**Tools:** VideoExpress (https://app.videoexpress.ai/) · DeepSeek Harness Computer Use (`cua_run_code`) in the user's signed-in Google Chrome window (macOS tested) · file tools for the production record
**Tags:** mini drama, Indian drama, Indian setting, Indian cast, mock documentary, mockumentary, short drama, TikTok, Instagram Reels, YouTube Shorts, 9:16, vertical video, AI video, realistic, 3D, 2D, anime, consistent character, DeepSeek Harness, Computer Use
**Thumbnail:** `assets/thumbnail/thumbnail-1200x630.png` (animated: `thumbnail-animated.gif` / `.mp4`)

## Short description

Give DeepSeek Harness a topic, a ratio, a style and a duration — or let it ask for whatever you have not supplied. It writes an Indian-set script, builds consistent Indian characters in Indian dress and Indian locations (another setting only if you ask for it), generates every shot in VideoExpress through Computer Use in the browser you're already signed in to, cuts out the dead air in the timeline, and exports a mini drama ready for TikTok, Reels and Shorts. One short paste, one answer. The full playbook loads from GitHub or the installed bundle. It first shows you the complete story and waits: nothing is generated until you approve the story at the Story Approval Gate. No audits and no extra approval rounds; after approval it posts a short checkpoint every few shots and keeps a ledger file so a stopped session can resume.

## What you get

- **You choose the ratio, style and duration at intake:** Ratio **Vertical 9:16** or **Landscape 16:9**; Style **Realistic**, **Mock Documentary**, **3D**, **2D** or other; Duration **15–90 s** (suggested 45 s). If you already gave some, the agent asks only for the rest; it never silently defaults a missing one (if you leave a choice to it: Vertical 9:16, Realistic, 45 s)
- A finished mini drama exported as **FullHD mp4** — 1080×1920 vertical or 1920×1080 landscape, in the ratio you chose
- **Indian setting by default** — Indian cast, Indian wardrobe and Indian locations, built into the style tags, Character Bible and shot checks
- **Realistic, Mock Documentary, 3D, 2D or any style** (anime, claymation, comic…), all Indian-set by default
- A **Story Approval Gate** — the complete story, shot-by-shot storyboard and cast are shown in chat first; nothing is generated (no image, portrait or video) until you explicitly approve or ask for changes
- A **hook in the first second**, escalating beats, a twist and a payoff
- **Consistent characters** across every shot
- **Standard pacing:** short 4–5 s generations trimmed to ~2.5–3.5 s, with no pauses, gaps or frozen holds between shots
- An optional **Mock Documentary** interview format in your chosen ratio (45 s suggested): slow, real-feeling speakers, listening pauses, minimal cuts, text slides
- A production record + ledger at `production/<slug>/PRODUCTION.md` so any session can resume

## How to run it in DeepSeek Harness

1. **Easiest:** install this repo as a DSH skill bundle (Plugins → Add plugin → this folder, or ask DSH with `plugin_manager` to install the local bundle), then start a chat with a Mini Drama Producer prompt.
2. **No install:** open this repo as the workspace (its `AGENTS.md` loads automatically) and paste `SYSTEM_PROMPT.md`.
3. **Paste only:** paste `SYSTEM_PROMPT.md`; the agent reads `PLAYBOOK.md` from GitHub.

You need DeepSeek Harness with Computer Use, Screen Recording + Accessibility permissions, and Google Chrome signed in to VideoExpress. Details: [DSH_SETUP.md](../DSH_SETUP.md).

## What changed from the ChatGPT/Claude edition

- **Mandatory Story Approval Gate (PLAYBOOK Section 2c):** the agent writes the script and storyboard, posts the whole story in chat (ending included) and waits for your explicit approval before generating any image, character portrait or video. Changes are revised and shown at the gate again. After approval it posts a 5-line production card and proceeds without per-shot approval.
- Browser control is **Computer Use** in the user's real **Google Chrome** window, not a built-in/cloud browser tool. The repo carries a verified click-and-type reference for DSH (`skills/realistic-mini-dramas/references/dsh-computer-use.md`), including Chrome's native Image Type select (Down ×3 + Return) and the `setValue` no-op.
- **Indian setting by default** (PLAYBOOK Section 0): Indian names, people, dress and locations in every style; the four worked examples are recast and relocated to India.
- The ChatGPT "Full access" note and Claude/Codex instructions are gone; this edition is for DeepSeek Harness.
- The "project source" memory is a real file: `production/<slug>/PRODUCTION.md`.
- Computer Use gives pictures, not sound — Mock Documentary audio checks are explicitly marked unverified; standard formats keep the default trims and report them as approximate.

## Links

- Repository: https://github.com/sudheeeer/realistic-mini-dramas
- Full playbook: https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/PLAYBOOK.md
- Upstream: https://github.com/ai-playbooks/realistic-mini-dramas
