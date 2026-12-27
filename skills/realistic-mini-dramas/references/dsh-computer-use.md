# DeepSeek Harness Computer Use: verified patterns for VideoExpress

This reference is the DeepSeek Harness edition of the "browser tool" instructions. It was written from live probes on macOS Safari on 2026-12-27. Everything under **Verified** was observed in the real app; **Not yet verified** lists what you must test carefully before trusting.

DeepSeek Harness (DSH) drives the desktop through the `cua_run_code` tool. A program there uses the global `cua` object, `await`, and `inspect(...)` to print what you want to see. Applications and windows are handles you keep in variables between calls. The built-in `read` / `write` / `edit` tools handle files; `bash` is only for things like reopening Safari (see below), never for operating VideoExpress.

## The one rule

**Every action ends with a fresh observation.** A CUA result says only that input was *dispatched*, not that the app did anything. Element ids, checkboxes and coordinates go stale on every change. After each click, key or type: re-read `getAccessibilityTree()` and/or take a new screenshot, confirm the expected state, and only then decide the next action. Never replay an uncertain action — observe first.

## Before the first action

```js
const caps = await cua.getCapabilities();
inspect(caps);            // platform, permissions, sessionLocked, methods
```
- `sessionLocked === true` (or the desktop clearly is locked): stop UI actions; ask the user to unlock it. `null` means verify a usable desktop with a screenshot/tree first.
- `permissions.accessibility` / `screenRecording` false: Computer Use cannot observe correctly; tell the user to grant them in the Computer Use permission page, or stop.
- `methods` tells you which calls exist on this platform; use those.

## Find the VideoExpress window

```js
const safari = await cua.getApp('com.apple.Safari');   // asks consent once; do not bypass a refusal
const ws = await safari.getWindows();
inspect(ws.map(w => ({ id: w.windowId, title: w.title, on: w.isOnScreen, b: w.bounds })));
const target = ws.find(w => w.title.includes('Video Express') && w.isOnScreen);
const win = await safari.getWindow(target.windowId);
```
- If no Safari window exists: `bash` → `open -a Safari "https://app.videoexpress.ai/"`, wait a few seconds, then re-list. (Verified.) `cua.getApp(...)` launches a stopped app; on a running Safari with no window, reopening the URL is the reliable route.
- Safari may list an extra small on-screen window titled **"Window"** (with a `WindowSharingSessionButton`) beside the real one. Ignore it; select the window whose title contains **Video Express**.
- Do not activate the app just to read it. Window-directed `invoke`, `click(id)`, `setValue` and keyboard calls worked without an explicit `app.activate()`.
- **Frontmost matters for clicks (verified 2026-12-27, second probe).** While another app was frontmost, `win.click(id)` and `win.click([x,y], {relative:true})` on the "Create Video From Prompt" card arrow returned `dispatched: true` twice but the dialog did not open. After `safari.activate()` (a foreground change: tell the user first), the same element click opened the dialog and the UI then accepted clicks, typing and `invoke` without further activation. So: if a click/invoke is dispatched but the screenshot shows no change, `safari.activate()` once, re-read, retry that one action.

## Read the page

```js
let ax = await win.getAccessibilityTree({ maxElements: 1400 });
const lines = ax.split('\n');
inspect(lines.filter(l => /AXButton|AXCheckBox|AXTextArea|AXPopUpButton/.test(l)).slice(0, 40).join('\n'));
```
Safari exposes the page as an `AXWebArea` with web-ARIA roles and values, e.g.

```
- [203] AXCheckBox expanded=false valueWritable=false " Share this in the public gallery" = "1"
- [149] AXTextArea focused expanded=false valueWritable=true selectionWritable=true "Image Prompt" value="" placeholder="…" selection=[0,0]
- [212] AXButton expanded=false " Create Image"
- [16]  AXButton focused expanded=false " My Videos"
```

- Element ids (`149`, `203`, …) are valid only for that snapshot. Re-read after every action. Deduplicated labels may carry private-use icon glyphs — match on a **substring** of the label (e.g. `l.includes('Share this in the public gallery')`), not on an exact quoted string.
- The tree is big (the home screen is ~300–350 lines). Filter in memory or save it to a workspace file; do not print the whole thing every time.
- A tree read replaces the previous snapshot for that window object. Re-select the window object after a long gap if a read fails as stale.
- Screenshots: `const shot = await win.getScreenshot(); inspect(shot);` gives a downscaled preview (on this Mac a 1271×1084 window returned 1414×1206 pixels). Use the accessibility tree for exact text; the screenshot for layout, canvases, timeline and anything the tree lacks. If tiny lettering matters, `acp_read_original_image` with the screenshot's ref returns the original.

## Press a button

```js
const m = ax.match(/\[(\d+)\] AXButton[^\n]*"Create Image"/);
if (!m) throw new Error('Create Image button not in tree');
inspect(await win.invoke(m[1]));
```
Verified on buttons: **My Videos**, **Close**, and the **Not today** decline button of Safari's "Protect your account" password prompt. If `invoke` is not dispatched (no default action), use `win.click(id)` with a fresh id. For an unlabeled glyph that has no accessible action, fall back to a fresh screenshot plus a coordinate click.

## Toggle a checkbox

```js
const cb = ax.match(/\[(\d+)\] AXCheckBox[^\n]*Share this in the public gallery[^\n]*= "(\d)"/);
if (cb && cb[2] === '1') inspect(await win.click(cb[1]));
// re-read; the checkbox line must now end = "0"
```
Verified: `win.click(id)` changed "Share this in the public gallery" 1 → 0 and back. `invoke` on a checkbox was not assumed. **Always set every checkbox for every shot and read its `= "0"/"1"` value back** — the dialog can reset them.

## Type into a text field

The controlled React text areas accept both routes below. **Prefer the keyboard route** because it produces real typing events.

```js
// 1. Focus the right field (click it if the tree does not say focused)
let area = ax.match(/\[(\d+)\] AXTextArea[^\n]*"Image Prompt"/);
if (!/AXTextArea focused[^\n]*"Image Prompt"/.test(ax)) inspect(await win.click(area[1]));
// 2. Select everything already in it, then type the replacement
inspect(await safari.pressKey('a', ['cmd']));
inspect(await safari.typeText('your whole prompt here'));
// 3. Re-read and check the value the app now shows
```
Verified: `safari.typeText()` inserted text into the focused "Image Prompt"; `safari.pressKey('a', ['cmd'])` selected the whole value (`selectedText="HELLO TYPED"`); `safari.pressKey('Backspace')` cleared the selection. `win.setValue(id, 'text')` also changed the textarea's value and selection, and `setValue(id, '')` cleared it; use it as a fallback if typing does not land, then verify via the tree and a screenshot.

- Newlines in a prompt: prefer one paragraph or `\n` in `typeText`; re-read the value to confirm. For pasted multi-line text, app-level `paste` exists but was not probed here.
- If typing goes nowhere: is the field really focused? Is a prompt/dialog covering it? Re-observe; do not type the same text twice into an unknown focus.

## Screens, coordinates, scroll and drag

- Coordinates are **pixels in the most recent screenshot** (`win.click([x, y])` / `win.drag([x1,y1],[x2,y2])`). Take a fresh screenshot immediately before, and prefer `relative: true` with 0–999 thousandths of window width/height when geometry may change. Element-id clicks are safer than guessed points.
- Scroll (not yet verified in this app): `win.scroll({ x, y, deltaLinesX: 0, deltaLinesY: -8 })` with the pointer over the dialog/timeline area; positive Y reveals content above. Re-read the tree after.
- Drag (not yet verified in this app): `win.drag([x1,y1],[x2,y2])`; for timeline clip placement/trimming, observe the result (clip count, position) after each drag. VideoExpress's auto-align buttons are more forgiving than pixel-perfect drops.
- If an input reports `FOREGROUND_REQUIRED` or `WINDOW_OBSCURED`: stop, re-observe, dismiss the covering prompt if it is a browser prompt, otherwise say the window needs foreground and call `app.activate()` once, then take a new screenshot and retry at the newly observed point. Never repeat the same input blind.
- `WINDOW_CHANGED`, `STALE_SNAPSHOT`, `SCREENSHOT_REQUIRED`: take a fresh observation before any further input.
- `useSystemInput: true` (real system pointer/keyboard) is the most disruptive level. It was not needed for any verified pattern here. Use it only when window-directed input is refused, and only after the user's approval through DSH's prompt.

## Browser-owned prompts

Safari's own panels belong to the browser, not to VideoExpress. On this machine Safari showed a **"Protect your account — Turn on two-factor sign-in now"** panel. We pressed **Not today** via `win.invoke` on its button and it closed. Never press "Turn on", never change a password or enable 2FA for the user. For a cookie/notification banner, decline it. If the browser needs credentials, a verification code or a legal acceptance, that is a **user takeover**: ask the user to use that same window, reply "done", then take a fresh tree and screenshot and continue from your ledger.

## Verified app controls (2026-12-27, macOS Safari)

- **Home:** VideoExpress editor loads signed in; the right rail is on **Create with AI** with cards "Create Video From Prompt", "Text To Video", "First Frame, Last Frame", "Smart Edit", "Stylize Character", "Image To Video". Clicking the top-bar **My Videos** opens an in-editor dialog with the saved project rows (Play / Download / Delete icons per row) and a hosting notice ("files … hosted for up to 50 days"); close it with its **Close** button.
- **"Create Video From Prompt" dialog** (opened via the card's arrow button): two text areas, `AXTextArea "Image Prompt"` and `AXTextArea "Video and Audio Prompt"` (with outer placeholders); aspect buttons labelled "Landscape 16:9" / "Vertical 9:16" inside the dialog (plus unlabeled `Landscape\n16:9` / `Vertical\n9:16` buttons on the canvas behind it — use the in-dialog ones or read the screenshot); `AXPopUpButton "Image Type: Human"`; checkboxes **Use Creative mode** (0), **Automatically enhance my image prompt** (1), **Use Consistent Character** (0), **Lipsync HD Video** (0), **Narration Video   (Choose my Audio)** (0), **Share this in the public gallery** (1), **Advanced Mode** (0); buttons **Use from Library**, **Enhance Prompt**, **Create Image**, **Consistent Character** (disabled), **Create Video** (disabled until an image exists), and **Close** at the bottom. The dialog has a small unlabeled glyph button near the aspect buttons as well; the labelled **Close** button worked to dismiss the dialog.
- All probe entries were cleared or restored afterwards; no image or video was generated.

## Verified app controls — image generation (2026-12-27, second probe)

One Realistic image was generated end to end through Computer Use, then saved.

- **Image Type (native select):** `win.click(id)` on `AXPopUpButton = "Image Type: Human"` opened the menu; the accessibility tree then listed `AXMenuItem`s `"Image Type: Human"`, `"…: 2D"`, `"…: 3D"`, `"…: Photorealistic (Cinematic)"`, `"…: Other"` (they advertise only `["Cancel"]`). `win.invoke(id)` on the Photorealistic item selected it — the popup then read `= "Image Type: Photorealistic (Cinematic)"`. Keyboard fallback (not needed): arrow keys + Return.
- **Ratio:** clicking the in-dialog `AXButton "Vertical 9:16"` made it the purple highlighted button (screenshot check; the tree does not mark the selected one).
- **Typing the prompt:** click the `AXTextArea "Image Prompt"`, `safari.typeText(prompt)`, then re-read its `= "…"` value. **Typing re-ticked "Automatically enhance my image prompt" 0 → 1** — untick it again (`win.click` on the checkbox) and read it back **before** Create Image. Leave the other checkboxes as read.
- **Create Image:** `win.click` on the `AXButton "Create Image"` showed a loading tile in the dialog and a generation ID as `AXStaticText` at the bottom-left (e.g. `6581d479-cffc-4de5-88b3-0e309a7eec2d`). The result appeared about 25–35 s after the click.
- **Result shown:** in this run **one** vertical image came back (the upstream playbook expects two in a carousel; no carousel arrows were visible here — watch for either). The tree then exposed `AXButton … help="Zoom Image"` and `AXButton … help="Save Image"`, and **Create Video** became enabled. Framing and prompt were followed.
- **Save Image:** `win.invoke(id)` on the `help="Save Image"` button → ~4 s spinner → toast `Your image has been saved in your Media Library in the category "My AI Images".` (read from the tree). This is the section-4 save; no Consistent Character disclaimer appeared because Consistent Character was not used.

## Not yet verified (probe before trusting)

- **Create Video** and video completion, the Consistent Character picker/disclaimer, Advanced Mode's internal controls (sliders, checkboxes) via CUA, choosing between multiple images in the carousel (only one result appeared in the generation probe).
- Scrolling dialogs/timeline with `win.scroll`, and dragging clips or trim edges with `win.drag`.
- Auto Align Clips, Cut/Delete menus, Save project dialog, Export, My Videos download.
- Sampling a playing preview with screenshots to check motion/caption burn-in.
- **Audio:** Computer Use returns still screenshots; it does not give you sound. You cannot hear a take's delivery, breaths, room tone or clipped consonants. For Mock Documentary keep the recorded clip ranges, mark audio `unverified` in the ledger, and say in the delivery that playback/audio was not verified. For standard formats use the Section 7c default trims when motion or audio cannot be judged, and label them approximate.

Record anything new you verify here (date, version, what worked) so the next run does not repeat the probe.

## The production record and ledger (survives context loss)

Use the file tools, not shell redirection, to keep the single source of truth in the workspace:

`production/<slug>/PRODUCTION.md` holds: script, shot list with S-tags, Character Bible lines (full + upper-body), style row, the running ledger (per shot: tag, image state, generation ID, render status, retries; project name; timeline/trim status; export status and link; exact next action), and the resume block from PLAYBOOK Section 2d. Update it after every accepted generation and editing stage. The chat gets the short production card and a compact checkpoint at least every five shots and after the last shot. After a context summary, read this file first, then reload the relevant playbook part, then re-read the app state (**My AI Videos**, saved projects, **My Videos**) before acting.

## Small code hygiene

- Keep `safari` and `win` handles in REPL variables; re-create them if variables are cleared. Re-read the tree after any error.
- Wrap multi-step UI actions in a helper that logs each step's observation, e.g. `const step = async (label, fn) => { const r = await fn(); inspect(label, r); return r; }`.
- `inspect` with a huge string is costly: filter lines to the roles/labels you need.
- Do not print the whole accessibility tree into chat every time; save it to a workspace file if you must search it at length.
