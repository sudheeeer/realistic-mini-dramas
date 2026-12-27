# AGENTS.md — DeepSeek Harness edition

This repository is a **prompt package** (no VideoExpress automation code) and, for DeepSeek Harness, a **skill bundle** that registers the `realistic-mini-dramas` skill and a short system-prompt section (`package.json` + `cordis.patch.yml` + `index.js`).

Every drama is **Indian-set by default** (Indian cast, wardrobe and locations) unless the user explicitly asks for a different setting for that story — read PLAYBOOK Section 0 and check the returned pictures. For Mock Documentary, mockumentary, Eschaton-style or the Eschaton reference link, apply the format rules in PLAYBOOK Section 2 even if intake was skipped. Use [the directing guide](skills/realistic-mini-dramas/references/mock-documentary.md) and [worked example](examples/mock-documentary-the-sound-archive.md) for performance and continuity. Review each take before generating the next and preserve meaningful listening pauses. In DeepSeek Harness you cannot hear the takes: keep the recorded ranges and mark audio unverified.

## What to do
1. Read `PLAYBOOK.md` (the full instructions, v1.5.1-dsh) and follow it exactly, starting at **Section 1 (Intake)**. Its last line is the end marker `END OF PLAYBOOK — Realistic Mini Dramas (DeepSeek Harness edition) — v1.5.1-dsh — Sections 0–9 complete.` If you can't see it, read the four part files listed at the top of `PLAYBOOK.md` instead.
2. Before your first Computer Use action, read `skills/realistic-mini-dramas/references/dsh-computer-use.md` — the verified `cua_run_code` patterns (window → accessibility tree → invoke/click/type → fresh observation) and its limits.
3. Do all production work in the VideoExpress web app (https://app.videoexpress.ai/) with the **Computer Use tool** (`cua_run_code`) in the user's real, signed-in browser window (Google Chrome is the browser of this edition; the v1.5.1 Chrome test verified Create Image, Save Image, Create Video, completion, the clip card's Details and Download of one Indian-set shot, 1080×1920, 4.04 s). The only shell command you may need is the one-liner `open -a "Google Chrome" "https://app.videoexpress.ai/"` if the window is gone; then continue with Computer Use.
4. You may read the Markdown instructions, examples and production checkpoints in this repository or supplied by the user in the chat. Write the production record and ledger to `production/<slug>/PRODUCTION.md` with your file tools. Useful: `examples/` (finished storyboards to imitate) and `skills/realistic-mini-dramas/references/` (DSH Computer Use patterns, UI click map, pacing and trim guide, mock documentary guide).
5. Post a checkpoint in the chat at least every five shots and after the last shot (PLAYBOOK Section 2d), and keep the ledger file current.
6. With the DSH bundle installed, the skill `realistic-mini-dramas` is already available — load it when the user asks for a mini drama.

## What NOT to do
- Do not drive VideoExpress through HTTP requests, API calls, injected scripts, browser extensions or shell automation. Computer Use is the only way you operate the website. Do not read unrelated personal files or other browser tabs' data.
- Do not run a capability audit, readiness check or model verification, and do not add approval rounds: the user's request covers every routine creative and production step with their existing credits.
- Do not accept legal terms or disclaimers for the user, buy credits, upgrade, change billing or turn on public sharing. Ask the user to take over that browser window for those, or to unlock the desktop if Computer Use reports `SESSION_LOCKED`.
- Use `useSystemInput: true` only if window-directed input is refused and the user has approved it.
- Otherwise ask the user only for the Section 1 intake.
- Do not claim a check you did not do: Computer Use gives you screenshots, not sound. Mark audio/playback checks you could not perform as unverified.

## Why
Versions 0.x of the upstream package shipped a Python CLI, unit tests and an audit-first flow. Sandboxed agents such as Codex tried to launch those as local processes, hit a "process security error", and stopped before any video was made. Upstream v1.0 removed all of that. This DeepSeek Harness edition keeps production in Computer Use on the user's real browser and uses files only for notes and the production record.
