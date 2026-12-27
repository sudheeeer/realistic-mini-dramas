---
name: realistic-mini-dramas
description: Produce a fast-paced vertical 9:16 mini drama or fictional mock documentary (TikTok / Reels / Shorts) end to end in the VideoExpress web app through DeepSeek Harness Computer Use (cua_run_code) driving the user's real browser window - script, storyboard, consistent characters, image-to-video generation, dead-air trimming and export. Use when the user asks for a mini drama, short drama, micro drama, mockumentary, Eschaton-style interview, TikTok/Reels/Shorts drama or a VideoExpress drama video, in any style (realistic, 3D, 2D, anime, other).
---

# Mini Dramas in VideoExpress (DeepSeek Harness edition)

The full recipe (v1.4.0-dsh, 2026-12-27) is `../../PLAYBOOK.md` at the repository root (public URL: https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/PLAYBOOK.md). Follow it exactly. It is self-contained. Its last line is the end marker `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.4.0-dsh — Sections 0–9 complete.` If the file comes back cut off (you cannot see the end marker), read the four parts instead, and reload one part at the stage you need it:
- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-1-rules-intake-script.md (Sections 0–2)
- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-2-style-and-character.md (Sections 3–4)
- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-3-shots-and-prompts.md (Sections 5–6)
- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-4-edit-deliver-troubleshoot.md (Sections 7–9)

## DeepSeek Harness notes (read before acting)

- **Before your first Computer Use action, read `references/dsh-computer-use.md`** — the verified `cua_run_code` patterns for this app (window selection, accessibility tree, invoke, typing, checkboxes, screenshots) and the things Computer Use cannot do.
- Production runs through **Computer Use (`cua_run_code`) in the user's real, signed-in browser window** (macOS Safari is the tested setup). File tools may read this repository and write `production/<slug>/PRODUCTION.md`; they must not drive VideoExpress through HTTP, APIs or injected scripts.
- **You see pictures, not sound.** Keep the recorded clip ranges for Mock Documentary, mark audio checks `unverified` in the ledger, and say so in the delivery (Section 7c).
- DeepSeek Harness control was verified on 2026-12-27 for window selection, the Create Video From Prompt dialog, text fields, checkbox toggling, the Image Type select, the Vertical 9:16 button, **one full Realistic image generation and Save Image to My AI Images** (one vertical image came back, generation ID `6581d479-cffc-4de5-88b3-0e309a7eec2d`), and the My Videos dialog. **Not yet verified through DeepSeek Harness:** Create Video and video completion, timeline drag/trim, Save, Export, and a full drama end to end. Report exactly what you verified.

## Mock Documentary

For a mock documentary, mockumentary, Eschaton-style request or [the reference](https://postfolio.so/victorbanya/work/eschaton-mock-documentary), use Section 2's format choice and [directing guide](references/mock-documentary.md). Prefer an explicit competing style over a link. Keep 9:16 unless the user requests landscape or the reference framing. Apply that ratio throughout.

Write one shared job, a mistaken assumption, a clarifying question and a changed return to work. Give the listener a fact to work out. Tie speech to physical contact. Render serially and carry the last usable pose, prop, gaze and sound into the next still and prompt. Use max(3, round(seconds ÷ 6.5)) clips, one speaker and eight words maximum per clip. At 45 s generate 7/7/7/8/7/8/8 s for 6/6/6/7/6/7/7 s kept. Inspect each take for caption and continuity errors within two video attempts total. Protect thinking time and skip the standard blind trims. See [The Sound Archive](../../examples/mock-documentary-the-sound-archive.md).

## Non-negotiables
1. **Computer Use for production; files for notes.** Work at https://app.videoexpress.ai/ through Computer Use in the user's real browser window. You may read the playbook, examples and checkpoints supplied by the user or present in the repository, and write the production record and ledger with your file tools. Never drive VideoExpress through HTTP requests, APIs, injected scripts or shell automation, and read no unrelated personal files. Use `useSystemInput: true` only if a window-directed action is refused and the user has approved it.
2. **No preflight, and confirmations only where required.** No capability audit, readiness check, model verification or cost estimate. Routine creative and production steps need no approval. Respect any confirmation, security, screen-lock or takeover request from DeepSeek Harness or VideoExpress: pause only for that action, then resume from the checkpoint. Never accept legal terms, buy credits, upgrade, change billing or enable public sharing for the user.
3. **One question.** Ask for the topic, style (Realistic / Mock Documentary / 3D / 2D / other), an optional reference video and an optional length (default 45 s). Then produce without stopping.
4. **Style routing.** In Create Video From Prompt:
   - Realistic or Mock Documentary → Image Type **Photorealistic (Cinematic)**, **Use Creative mode OFF**
   - 3D → Image Type **3D**, Creative mode **ON**
   - 2D → Image Type **2D**, Creative mode **ON**
   - other → Image Type **Other**, Creative mode **ON**
5. **Fast pacing (standard formats only).** Shots = length ÷ 3. Generate each clip at 4 s (no dialogue) or 5 s (dialogue); **Manual Video Length** starts at 5, so set and read it before every Create Video. Motion starts on frame 1. Lines are 8 words max, one speaker per shot.
6. **Close shots stay close.** Each character has a full Character Bible line and an upper-body line (hair, face, top, accessories only). The character reference image and every close-up or medium close-up or over-the-shoulder Image Prompt use the upper-body line plus `framed from mid-chest up, legs and feet out of frame` (extreme close-ups use the upper-body line too); the full line goes only into medium and wide shots. If a reference image is not chest-up, regenerate it once. In the live test, a line naming trousers and boots made close-ups come out full-body.
7. **Checkpoint ledger** (PLAYBOOK Section 2d): write the production title and start date, and per shot its tag, generation ID and status, to `production/<slug>/PRODUCTION.md` in the workspace and post a short checkpoint in chat at least every five shots and after the last shot. After an interruption, resume from the latest checkpoint and re-check the app. Match clips by shot tag, the generation ID in the ledger and this production's creation time, never only because a clip is the newest with that tag.
8. **Caption check.** Before assembly, play or scrub every spoken clip and look at the picture. If letters or a caption are drawn into the picture, regenerate that clip once with the dialogue kept and `The words are heard only, never shown: no captions, no subtitles, no lettering anywhere in the frame.` added right after the spoken line.
9. **Assemble.** **≡** menu (top right) → **New** (click only **New** or **Open** there) → click the selected canvas (**Vertical 9:16** by default) above the preview before dragging any clip → drag the clips onto track 1 (Computer Use: `win.drag(from, to)` with screenshot pixel coordinates; if dragging keeps failing, use the Section 7b fallback) → **Auto Align Clips**.
10. **Dead-air trim.** Before export, cut unwanted heads and tails, keeping purposeful reactions in Mock Documentary on the timeline (Cut + right-click Delete, or edge drag), then **Auto Align Clips** again. Leave no gaps. Measure pixels per second from a clip of known length; each Zoom in doubles the scale. You cannot hear audio through Computer Use: for Mock Documentary keep the recorded ranges and mark audio checks unverified; for standard formats fall back to the Section 7c default trims when you cannot judge motion or audio.
11. **Save and export.** The first **Save** on a new project asks for the project name. **Export Video** → check **High** / **FullHD** (1080×1920 vertical or 1920×1080 landscape) / **mp4** → **Create**. If a **Progress 1/1** box opens instead, click **Close**, never **Stop**, wait about 30 s and click **Export Video** again. Deliver the My Videos download link (files are hosted for up to 50 days).
12. **Honest status.** The drama is submission-complete when every shot was accepted, edit-ready when every required clip has rendered, and delivered when its export and download link exist. An export still queued at session end is reported as queued, with the project name and resume steps. Say whether trims and playback were checked or approximate.
13. **Retries have a limit.** Stop after four tries without progress. Before resubmitting an unclear submission, check **My AI Videos** for it. If Computer Use reports `SESSION_LOCKED`, stop UI actions and ask the user to unlock the desktop session.

## Only stop for
An out-of-credits screen, or a confirmation, security, screen-lock or takeover request (above). For a login page, verification or a one-time Terms screen, ask the user to take over that browser window, act themselves and reply 'done'; then take a fresh accessibility read and screenshot. Never ask for passwords or codes in chat. Then continue from the checkpoint.

## Live verification
The app steps were checked in a small full run in the live app on 2026-12-18 (a 3D-style test, two shots, in 9:16 and 16:9, from character image to saved projects and exports). Not yet verified live with this playbook: a full-length drama, Realistic and Mock Documentary. DeepSeek Harness Computer Use control was verified on 2026-12-27 for window selection, the Create Video From Prompt dialog, the Image Prompt and Video Prompt text fields, checkbox toggling, the My Videos dialog and closing the dialog; a full Drama through DeepSeek Harness is still untested.

## References
- `references/dsh-computer-use.md`: verified DeepSeek Harness Computer Use patterns, limits and recovery for this app
- `references/videoexpress-ui-map.md`: every control, label, default and quirk
- `references/fast-pacing-and-trim.md`: hook formulas, verb bank, banned words and the trim procedure with pixel math
- `references/mock-documentary.md`: directing guide for the mock documentary format
- `../../examples/`: complete storyboards (Realistic, Mock Documentary, 3D, 2D) to imitate
