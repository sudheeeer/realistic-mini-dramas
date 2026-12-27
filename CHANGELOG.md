# Changelog

## 1.6.1-dsh (2026-12-27) — intake asks for ratio, style and duration

- **Intake (PLAYBOOK Section 1) now asks for four things every time: topic, ratio, style and duration**, plus an optional reference video. Ratio: **Vertical 9:16** (TikTok / Reels / Shorts) or **Landscape 16:9** (wide / YouTube). Style: Realistic, Mock Documentary, 3D, 2D or another look. Duration: target seconds, 15–90 s (suggested 45 s).
- **No silent defaults.** Anything the user already supplied is acknowledged and not asked again; every missing item is asked for before the story is planned. Defaults apply only when the user explicitly leaves a choice to the agent: Vertical 9:16, Realistic (or Mock Documentary when requested), 45 s. "Surprise me" picks only the premise and still asks for missing ratio/style/duration; "Give me ideas" asks for them after the user picks a premise. A reference link that suggests a different ratio or style prompts one confirmation; the user's explicit answer wins.
- **Chosen ratio is carried everywhere:** the style tag ("vertical 9:16" → "landscape 16:9" for Landscape 16:9, for every style — not only Mock Documentary), image and video prompt templates, portraits, shots, timeline canvas and export. Duration sets the shot count / clip plan as before.
- **Wording reconciled everywhere:** PLAYBOOK Sections 0, 1, 2, 3, 4, 5, 6 and 9 and the end marker (v1.6.1-dsh); `skills/realistic-mini-dramas/SKILL.md` description and non-negotiable 3; `AGENTS.md` step 2; `SYSTEM_PROMPT.md` Part A and optional fields (Ratio, Duration added); `PROMPT_COMPACT.md` §1; `README.md`; `DSH_SETUP.md`; `docs/community-entry.md`; `docs/troubleshooting.md`; bundle `index.js` prompt section, `locale/en.json` description, `package.json` (1.6.1-dsh); references' edition note label. `playbook/part-*.md` regenerated.
- **Prompt-only change; no live generation was run for it.** The Story Approval Gate from 1.6.0-dsh is unchanged: after the intake, the complete story is shown and nothing is generated until the user explicitly approves.

## 1.6.0-dsh (2026-12-27) — Story Approval Gate (mandatory, user-requested)

- **New PLAYBOOK Section 2c — Story Approval Gate.** After the intake the agent writes the full script, shot-by-shot storyboard (S01–S[N]) and Character Bible into the production record, then posts the complete story in chat (title/style/ratio/length, logline, setting and cast, the whole story including its ending, every shot with framing and dialogue, characters, look) and ends by asking "Shall I start generating?". It must then stop and wait for the user's explicit approval ("approved", "go ahead", "yes, generate"). **No image, character portrait, Save Image or video may be generated before that approval** — in every format, even when the topic and style were already supplied. If the user asks for changes, the agent revises the story and posts the full revised story at the gate again. If a later material change (cast, ending, shot count or order) is needed, it returns to the gate.
- **After approval:** the agent records the approval and time in the ledger, posts the 5-line production card and proceeds through style, characters, shots, edit and export without further per-shot approval. Routine creative and production steps are pre-authorized only after the story is approved; the gate is not a capability audit or a preflight.
- **Wording reconciled everywhere:** PLAYBOOK Sections 0, 1, 2, 3, 4, 5 and 9 (rules 2–4 and 8; the production card is now "after approval only"; the new §2c carries the message template and gate rules); `skills/realistic-mini-dramas/SKILL.md` (description, harness notes, non-negotiables 2–3, "Only stop for"); `AGENTS.md` (new step 2); `SYSTEM_PROMPT.md`; `PROMPT_COMPACT.md`; `README.md`; `DSH_SETUP.md`; `docs/community-entry.md`; `docs/troubleshooting.md`; bundle `index.js` prompt section, `locale/en.json` description and `package.json` (1.6.0-dsh). `playbook/part-*.md` regenerated from the playbook.
- **Not a live-generation release.** No generation was run for this change; the gate is a workflow rule requested by the user and added to every agent entry point. The 1.5.1-dsh live results below stand; the gate itself has not yet been exercised in a live drama.

## 1.5.1-dsh (2026-12-27) — Image and video generation verified live in Chrome

- **A complete single-shot generation test passed in Google Chrome through DeepSeek Harness Computer Use.** Settings: `Vertical 9:16`, `Photorealistic (Cinematic)`, Creative mode OFF, auto-enhance OFF, Share OFF, Advanced Mode ON, auto-enhance video OFF, Video Only OFF, Manual Video Length ON set to 4 s.
- **Create Image** returned one Indian-set 9:16 still in about 8–10 s (generation id `2393ba3b-8175-4866-8723-b87ef68b246e`): a woman in a mustard handloom kurta with a braid and silver jhumkas drinking chai at a roadside stall in old Hyderabad, with an Indian chaiwala and steel kettle behind her. **Save Image** → toast `Your image has been saved in your Media Library in the category "My AI Images".`
- **Create Video** succeeded: toast `Your video will appear in your Media Library under the My Media tab when it’s ready.` with `Video: f6edaa27-7634-416b-a473-7559f371c1e4`; about one minute later `The generation of your AI Video has been successfully completed.` + **Show me**. Downloaded clip measured by ffprobe: **4.04 s**, **1080×1920**, 24 fps, H.264 (~5.08 Mbps) + AAC stereo 48 kHz — the 4 s manual length was honoured. Frame review: she lifts the glass, sips, lowers it and smiles while the kettle pours behind; Indian casting and setting held in every sampled frame; no burned-in text.
- **Findings recorded in the docs:** typing either prompt re-ticks `Automatically enhance my image prompt` (untick and read back 0 before Create Image); clicking the Manual Video Length slider by element id lands at 5→7, then Left ×3 read 4; the completion toast's **Show me** needed `win.invoke` (a window `click` dispatched but did not dismiss it); **double-clicking a clip card** opens its context menu (Play, Download, Details, …); **Details** shows prompts, style, stamp and the id but no duration; **Download** opens a native Chrome **Save sheet in a separate window**; the card's time-like token `01:07:21.67` is not the duration. `Locked camera` did not stop a visible push-in, and "Framed from mid-chest up" did not force a strict mid-chest still (three-quarter result) — wording in a prompt is a request, so check and regenerate once if framing matters.
- **Docs updated:** `README.md`, `DSH_SETUP.md`, `PLAYBOOK.md`, `AGENTS.md`, `SKILL.md`, `references/dsh-computer-use.md`, `references/videoexpress-ui-map.md`, `PROMPT_COMPACT.md`, `SYSTEM_PROMPT.md`, `docs/*`, bundle files and `playbook/part-*.md` regenerated at **1.5.1-dsh**.
- **Still not verified through DSH:** multiple-result carousel selection (only one image appeared), in-app Play preview (playback was verified offline from the downloaded MP4), audio content (the agent cannot hear; the AAC stream exists), timeline drag/trim, Auto Align, project Save, Export, My Videos download, a full drama end to end, and Realistic / Mock Documentary as full productions.

## 1.5.0-dsh (2026-12-27) — Indian setting by default · Chrome

- **Indian setting is now the default of this edition.** New PLAYBOOK **Section 0** ("Indian setting — every drama, every style") makes every drama Indian-set — Indian cast with Indian names, Indian wardrobe (handloom, saree, kurta, salwar kameez, office formals as fits the milieu), Indian locations, props and languages — unless the user explicitly asks for a different setting for that story. The Indian words are built into all five style tags in Section 3 (so every Image Prompt carries them), into the Character Bible and the upper-body portrait lines, into the Section 5 shot checks and Section 7 sampled-timeline check, and into the Section 8 delivery card (`Setting: Indian-set — [verified in the images you saw / drifted in S## — say it plainly]`). Characters in the playbook are recast: MAYA → **ADITI**, a 29-year-old Indian woman with warm brown skin and dark brown hair; the upper-body/full lines name Indian dress. The intake asks nothing extra: the production card carries the Indian-set line, and an override is recorded there.
- **Browser for this edition is Google Chrome.** `open -a "Google Chrome" "https://app.videoexpress.ai/"`; select the on-screen window titled `Video Express - Google Chrome` among Chrome's other tabs. The DSH Computer Use reference is rewritten for Chrome with a Safari-history section.
- **Chrome probe (2026-12-27, live):** opened **Create Video From Prompt**, selected `Vertical 9:16` (purple highlight), set Image Type to `Photorealistic (Cinematic)` through Chrome's native select menu (**click the popup, `chrome.pressKey('Down')` ×3 from Human, `chrome.pressKey('Return')`**), toggled **Use Creative mode** ON→OFF with readback, unticked **Share this in the public gallery**, clicked the Image Prompt textarea and typed with `chrome.typeText` (full value read back), and closed the dialog without generating a second image. Findings: `win.setValue` is a no-op on Chrome checkboxes and the select (use clicks/keyboard); clicks need Chrome frontmost (`chrome.activate()` once); focused checkbox labels lose their glyph and shift ids — re-read the tree; a fresh dialog resets Image Type to Human; **typing re-ticks "Automatically enhance my image prompt"**; Chrome's own "Protect your account" prompt appeared on launch and cleared itself (if it stays, dismiss "Not today", never Turn on).
- **Safari probe kept as history (v1.4.0-dsh):** one complete Realistic image generation and **Save Image → My AI Images** (generation ID `6581d479-cffc-4de5-88b3-0e309a7eec2d`; one 9:16 image, ~25–35 s). That image shows a Western-looking woman because it predates the Indian-setting default; it is a control probe, not a drama deliverable.
- **Examples and docs Indianised for the setting:** all four worked storyboards (`realistic-the-last-delivery`, `mock-documentary-the-sound-archive`, `3d-hold-the-line`, `2d-office-heist`) and `examples/README.md` recast and relocated to India with the v1.5.0 style tags. README, DSH_SETUP, AGENTS, SYSTEM_PROMPT, PROMPT_COMPACT, SKILL, sections of PLAYBOOK, `docs/community-entry.md`, `docs/troubleshooting.md`, `package.json` (1.5.0-dsh), `locale/en.json`, `index.js` prompt text updated; `playbook/part-*.md` regenerated. `skills/realistic-mini-dramas/references/mock-documentary.md` adds the Indian-setting line; `videoexpress-ui-map.md` and `fast-pacing-and-trim.md` carry the edition note.
- **Not yet verified through DSH in Chrome:** Create Image and Create Video, video completion, multiple-result carousel selection, scrolling, timeline drag/trim, project save, export, playing-preview sampling, and a full drama end to end. The app steps for those remain upstream v1.3.0's live test.

## 1.4.0-dsh (2026-12-27) — DeepSeek Harness edition

- **Adapted for DeepSeek Harness.** Browser work now goes through the built-in **Computer Use** tool (`cua_run_code`) driving the user's real, signed-in Safari window (macOS tested); no HTTP/API automation. Added `skills/realistic-mini-dramas/references/dsh-computer-use.md` with the verified control patterns and their limits.
- **Installable DSH skill bundle.** `package.json`, `cordis.patch.yml`, `index.js`, `locale/en.json`, `icon.svg` register the `realistic-mini-dramas` skill and a short system-prompt section. See `DSH_SETUP.md`.
- **Production ledger is a file:** `production/<slug>/PRODUCTION.md` (git-ignored), kept current every shot; chat gets only the 5-line card and compact checkpoints.
- **Sound honesty:** Computer Use returns pictures, not audio. Mock Documentary keeps recorded clip ranges and marks audio checks `unverified`; standard formats keep default trims and report them as approximate.
- **Verified live through DSH Computer Use (2026-12-27):** selecting the Video Express window, accessibility tree, My Videos dialog, Create Video From Prompt dialog (both text areas, checkbox readback/toggle, Share toggle restored, Close), dismissing Safari's own account prompt with "Not today", reopening Safari from the shell. No image or video was generated during the probe.
- **Second live probe (2026-12-27): image generation verified.** Selected **Photorealistic (Cinematic)** via the native Image Type select and **Vertical 9:16**, typed a Realistic Image Prompt, clicked **Create Image**: one vertical 9:16 image came back in about 25–35 s (generation ID `6581d479-cffc-4de5-88b3-0e309a7eec2d`; note: one image, not the two upstream reported), and **Save Image** produced the toast `Your image has been saved in your Media Library in the category "My AI Images".` Two lessons recorded in the DSH reference: window-directed clicks needed Safari to be frontmost (`safari.activate()` once), and typing the prompt re-ticked *Automatically enhance my image prompt* (untick again before Create Image).
- **Not yet verified through DSH:** multiple-result carousel selection (only one result appeared), **Create Video** and video completion, video generation, scrolling, dragging clips or trim handles, timeline align/trim, project save, export, sampling a playing preview. A full drama has not yet been produced through DSH.
- **Removed:** `CLAUDE.md` and `CHATGPT_SETUP.md` (upstream copies stay at ai-playbooks/realistic-mini-dramas). Raw URLs now point at `sudheeeer/realistic-mini-dramas`; `playbook/part-*.md` regenerated. The app steps themselves remain upstream v1.3.0's.
- Mock Documentary rules from 1.3.0 are unchanged.

## 1.3.0 (2026-12-20) — Mock Documentary

- Added an opt-in interview format based on a study of [Victor Banya’s Eschaton](https://postfolio.so/victorbanya/work/eschaton-mock-documentary). Standard fast dramas retain their existing timing.
- Added a [directing guide](skills/realistic-mini-dramas/references/mock-documentary.md) and [The Sound Archive](examples/mock-documentary-the-sound-archive.md), an original 45-second production with two portraits, seven prompt pairs and an edit plan.
- Added serial review, last usable frame continuity, meaningful reaction holds and optional landscape framing. Updated the agent instructions, both prompts, split playbook, setup, community copy and reference material.
- No new live VideoExpress run. The earlier two-shot 3D check applies only to the workflow described in 1.2.0.

## 1.2.0 (2026-12-18): live-test corrections and today's ChatGPT

The app steps were checked in a small full run in the live app on 2026-12-18 (a 3D-style test, two shots, in 9:16 and 16:9, from character image to saved projects and exports). Not yet verified live with this playbook: a full-length drama and the Realistic style.

### Corrected from the live test
- **Top bar and ≡ menu:** at narrower widths the top bar shows only Save, Export Video and My Videos; **New** and **Open** are in the ≡ menu at the top right. The agent clicks only New and Open there.
- **Saving:** after **New**, the first **Save** opens a **Save project** dialog with a **Project name:** field, so it names the project (`[Title] – Mini Drama`). **Save Project As** is used only if its arrow is visible and a name must change.
- **Canvas:** it has no fixed default after New, so the agent always clicks **Vertical 9:16** before dragging clips.
- **Export dialog:** File name (prefilled), Quality, Resolution, Format; defaults were already High / FullHD / mp4 (still checked). The button is **Create**, not "Export". Toast: "number N in the queue".
- **Progress 1/1 box:** Export Video can open it for an earlier export. Click **Close**, never **Stop**, wait about 30 s, click Export Video again.
- **My Videos** opens as a dialog with Play, Download and Delete per row; never Delete.
- **Hosting:** VideoExpress hosts files for up to **50 days** (was "40 days").
- **Length slider:** runs 3 to 10 and starts at **5** (not 10) when first ticked; it keeps its value between shots, so it is set and read back every time.
- **Advanced Mode:** "Automatically enhance my video prompt" usually shows unticked: the step is "check it is unticked".
- **Image Prompt** is not shortened by the app after Create Image; the claim is removed. The agent still checks the box holds the shot's prompt.
- **Picker:** single-click a folder (a double-click closed it); the first click on Reference Photo may only scroll it into view; "Empty." → Back; images sort Newest and are captioned by their prompt's first words. Use from Library and Multi-Shot are left alone.
- **Create Image returns two images** at the top of the dialog; the agent clicks one (check mark) before Create Video. Save Image is the floppy icon on hover; the first toast may show an empty category.
- **Timings:** start images 30–55 s; four videos rendered in about 8–9 min; exports 2–3 min. Clips in My AI Videos are titled by their shot tag.
- **Timeline:** the first clip snaps to 00:00, later clips land where dropped, so **Auto Align Clips** always runs. Each Zoom in doubles the scale (about 20 px/s default, 160 px/s after three), so the old fixed "40 px/s" is gone: measure pixels per second as a clip's width ÷ its known length.
- **Blind trim arithmetic:** dialogue clips lose 0.3 s and 1.0 s (leaving 3.7 s), silent clips 0.5 s and 1.0 s (2.5 s); a 45 s drama lands near 50 s, accepted so no word is cut. Trims are reported as approximate.
- **Close-ups came out full-body** when the character line named trousers and boots. Character portraits and every close shot now use an upper-body line plus "framed from mid-chest up, legs and feet out of frame"; the full line only in medium and wide shots. A portrait that is not chest-up is regenerated once.
- **Burned-in captions:** a spoken clip came back with a garbled subtitle drawn in. A caption check now scrubs every spoken clip before assembly and regenerates an affected shot once, adding "The words are heard only, never shown: no captions, no subtitles, no lettering anywhere in the frame."
- **Completion toast** can cover the ≡ menu for about 10 s; the agent waits or closes it.

### ChatGPT compatibility
- Today's ChatGPT routes: the desktop app's built-in browser (recommended, **Work** where Chat and Work are separate), the cloud browser on the web, a Project with `PLAYBOOK.md` as a source, and Codex with browser control. Agent mode, Atlas and custom GPT routes are removed. Neither prompt goes in Custom Instructions.
- `PLAYBOOK.md` ends with an END OF PLAYBOOK marker; if it is cut off, the agent loads four part files (`playbook/part-1` to `part-4`).
- The agent may read supplied copies of the playbook, examples and checkpoints (chat, Project or repository); still no shell commands, scripts or installs.
- New PLAYBOOK subsection **2d**: production record, short progress ledger, checkpoints at least every five shots, clip matching by shot number, generation ID and creation time, and a resume block.
- Confirmations: routine creative and production steps need no approval; platform or VideoExpress confirmation and takeover requests are respected. Sign-in, verification and Terms are done by the user taking over the browser. Never passwords or codes in chat; never terms, credits, upgrades, billing or public sharing for the user.
- Retry caps (stop after four tries without progress; check My AI Videos before resubmitting), statuses (submission-complete, edit-ready, delivered) and a delivery message with the real status.
- Prompt sizes: `SYSTEM_PROMPT.md` below the line is about 5,900 characters; `PROMPT_COMPACT.md` is about 11,900. The Full access NOTE is unchanged.

## 1.1.1 (2026-10-23): Full access note first

- **Root cause confirmed:** on Mac and Windows, ChatGPT's browser automation can't start unless the chat is in **Full access** mode (Settings → General → Permissions, then selected in the chat). The earlier "process launcher failed" errors were this, not VideoExpress and not the long paste.
- The prompt's **first message now shows a Full access NOTE** with a 3-step guide (plus Mac Screen Recording/Accessibility) before asking for the topic. Claude and other assistants skip the note.
- Browser/process errors during a run now trigger the same note and a "reply done" wait, then a new browser session.
- `CHATGPT_SETUP.md`, README, troubleshooting, PROMPT_COMPACT and the community page updated to match.

## 1.1.0 (2026-10-23): load the playbook from GitHub

- **`SYSTEM_PROMPT.md` is now a short prompt (about 2,500 characters)** that tells the AI to open the full instructions from GitHub in its browser: `https://raw.githubusercontent.com/ai-playbooks/realistic-mini-dramas/main/PLAYBOOK.md`, falling back to the github.com page. It's public, so no login is needed. Short enough that ChatGPT keeps it as text instead of turning it into a file.
- **New `PLAYBOOK.md`:** the full instruction set, moved here from the old long SYSTEM_PROMPT. Updating it on GitHub updates every user at once.
- The prompt says which browser to use: the connected external browser if there is one, otherwise the built-in browser, both for reading GitHub and for working in VideoExpress.
- Built-in fallback essentials, so the AI can still produce if GitHub won't load.
- README, CHATGPT_SETUP, AGENTS/CLAUDE.md, the skill, the examples and the community page now point to PLAYBOOK.md.

## 1.0.1 (2026-10-23): ChatGPT paste fix

- **CHATGPT_SETUP.md:** ChatGPT turns long pastes into a file and then fails to open it ("file read is failing", "process launcher failed"). The instructions now go in Project or custom GPT Instructions, and you send a short first message.
- Both prompts now forbid opening "pasted text" attachments or starting local processes, and say how to recover when the browser-control session exits.
- README and troubleshooting point ChatGPT users to the new setup.

## 1.0.0 (2026-10-23): zero-preflight browser workflow

A rewrite that makes the workflow run out of the box in ChatGPT and Claude through browser automation alone.

### Removed
- The Python CLI (`mini-drama`, `src/mini_drama/`), unit tests (`tests/`) and JSON schemas (`schemas/`). In sandboxed agents like Codex, running these tripped the "process security error" that also took down the browser runtime.
- The capability audit, model-name verification, readiness report, approval gates (A/B/C/E), state machine and operation-count limits.
- Instructions to read other repo files before starting.
- Old example packs (`returned-key`, `farmer-zombie`, `-v2`, `-v3-3d`) and the observation docs (`browser-regression`, `capabilities`, `evidence-ledger`, `run-report`). They remain in git history.

### Added / changed
- **Self-contained prompt** (`SYSTEM_PROMPT.md`): paste it as text and it carries everything. Browser only: no code, no terminal, no file reading.
- **Compact prompt** (`PROMPT_COMPACT.md`) for platforms with instruction-length limits.
- **One intake question:** topic, style (Realistic / 3D / 2D / other), an optional reference video and an optional length (default 45 s).
- **Style routing:** Realistic → Image Type *Photorealistic (Cinematic)* with Creative mode **off**. 3D / 2D / other → matching Image Type with Creative mode **on**.
- **Consistent characters through VideoExpress** (+ Consistent Character, then Use Consistent Character on each shot), with a verbatim Character Bible as fallback.
- **Fast-paced generation:** clips are generated at 4 s (action) or 5 s (dialogue). Prompts start motion on frame 1 and end on the action. Lines are 8 words or fewer, with one speaker per shot. S01 is the hook.
- **Mandatory dead-air trim pass** in the VideoExpress timeline before export (2.5–3.5 s per clip, no gaps), with a fixed fallback trim when the agent can't play media.
- **9:16 vertical** is the default everywhere, exported at FullHD 1080×1920 mp4.
- **Never-stop error table:** retry another way, switch browser tool, and ask the user only for login, terms or credits.
- `AGENTS.md` (Codex) and `CLAUDE.md` (Claude Code) say run nothing and use the browser.
- New examples, `docs/troubleshooting.md`, an updated `docs/community-entry.md` and `GITHUB_UPLOAD.md`.

## 0.3.0 (2026-10-23)
- Browser-startup recovery branch, and live-default model policy (a hidden model name no longer blocked).
- Still required an audit phase, approval gates and operation limits, and pointed agents at the local CLI.

## 0.2.0 (2026-10-23)
- Live-tested per-shot recipe (three "Hold the Line" pilots), 5-parallel queue cap documented, thumbnail added.

## 0.1.0
- Initial candidate: four-shot dialogue pilot ("The Returned Key"), dry-run CLI only.
