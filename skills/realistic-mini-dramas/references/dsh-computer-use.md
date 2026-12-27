# DeepSeek Harness Computer Use: verified Chrome patterns for VideoExpress

Written from live runs on macOS on 2026-12-27: the Safari control probe (v1.4.0-dsh), the Chrome control probe (v1.5.0-dsh) and the **Chrome generation test (v1.5.1-dsh, the browser for this edition)** — one Indian-set still generated, saved and turned into a 4 s video, then downloaded and frame-checked. Use Chrome — do not switch to Safari. Everything below is behaviour that was actually seen; anything not yet run is marked **not yet verified**.

**Story approval first:** do not open the generation dialog or use any generating control described here until the user has explicitly approved the story at the Story Approval Gate (PLAYBOOK Section 2c). These patterns are for the approved-production phase.

**One rule: re-read before and after every action.** Element ids come from the latest successful accessibility read. They go stale after every click, toggle, navigation or DOM update.

## 1. Find the Chrome window

```js
const caps = await cua.getCapabilities();          // check the tool is usable first
const chrome = await cua.getApp('com.google.Chrome');
let wins = await chrome.getWindows();
let info = wins.find(w => w.isOnScreen && /Video Express/i.test(w.title));
const win = await chrome.getWindow(info.windowId);
```

- The on-screen window's title is `Video Express - Google Chrome`. Chrome's window list also contains other tabs and helper windows — ignore them and never read another tab's content.
- If the window is gone or the page is stale: `open -a "Google Chrome" "https://app.videoexpress.ai/"` in the shell, or `cua.getApp('com.google.Chrome')` then `show()`, wait for the tree's `AXWebArea` URL to read `https://app.videoexpress.ai/` (it may briefly read `/login` while loading), then resume.
- The Safari probe showed that a window-directed click was dispatched but did nothing until the app was brought to the front; the same happened in Chrome: the title bar was dim and clicks did nothing until `chrome.activate()` (one foreground change — tell the user in a line). After that, window-directed clicks registered. If a click is dispatched and nothing changes, take a fresh screenshot: if Chrome's title bar is dimmed, call `chrome.activate()` once, re-read, and retry.

## 2. Read Chrome's accessibility tree

```js
const tree = await win.getAccessibilityTree({ maxElements: 1800 });
```

- The root is `AXWindow "Video Express - Google Chrome"`. Chrome's tree first lists **browser chrome**: Back/Forward, Reload, the address bar (`AXTextField ... "Address and search bar"`), bookmarks, tab strip, the menu bar. The page starts at `AXWebArea focused ... "Video Express" url="https://app.videoexpress.ai/"`. Roughly 400–700 lines in total; filter in memory for the lines you need rather than printing it all.
- Web buttons look like `- [241] AXButton expanded=false "Vertical 9:16"`; checkboxes look like `- [280] AXCheckBox expanded=false valueWritable=true "Automatically enhance my image prompt" = "1"`; text fields look like `- [248] AXTextArea expanded=false valueWritable=true selectionWritable=true "Image Prompt" value="..."`.
- **Leading glyphs and odd spaces:** buttons and checkboxes often have an icon glyph inside the label (`" Create Image"`, `" Manual Video Length, sec"`). Exact-quote matching fails. Match with `includes('Create Video')` or a regex on the words; exclude headings/labels such as `Create Video From Prompt` when looking for the **Create Video** button.
- A focused checkbox label loses its leading glyph and its id shifts. Match by the readable words and re-read after every click.
- `AXSlider` gives the truthful readback for the manual video length: `- [348] AXSlider focused expanded=false valueWritable=true = "4" actions=["Increment","Decrement"]`.
- Use `details: false` (default). `inspect(...)` in `cua_run_code` prints strings and screenshots.
- Screenshots: `await win.getScreenshot()` returned a 1638×1028 px image of the Chrome window. Screenshot coordinates and `{ relative: true }` (0–999 thousandths of window width/height) are for this window. The screenshot is a downscaled preview if large; for tiny lettering use `acp_read_original_image` with its ref.

## 3. Clicking and typing — what works in Chrome

| Task | Verified pattern |
|---|---|
| Press a button / card / ratio button | `await win.click(id)` on the element's current id. Verified in Chrome on the prompt card, dialog `Vertical 9:16`, checkboxes, the Image Type select, both prompt textareas, **Create Image**, **Create Video**, and dialog close. Pick the dialog's own `Vertical 9:16` if the tree lists two (the left rail has one too). |
| Toggle a checkbox | `await win.click(id)`, wait, re-read the tree and check `= "0"` / `= "1"`. Verified ON→OFF and OFF→ON on **Use Creative mode**, OFF on **Automatically enhance my image prompt**, **Share this in the public gallery**, and ON on **Advanced Mode** and **Manual Video Length, sec**. |
| Change a checkbox value directly | **Does not work in Chrome.** `win.setValue(id, 0)` returned `dispatched: true` but the checkbox stayed `= "1"`; same for the select. Do not use setValue in Chrome; click and read back. (It worked in Safari — ignore that here.) |
| Type into an empty text field | `await win.click(textareaId)` then `await chrome.typeText(text)` — verified in Chrome on **Image Prompt** and **Video and Audio Prompt**; the tree's `value="..."` then contained the full prompt (including the em dash and the curly apostrophe in `it’s`). |
| Replace existing text | In Safari (verified): `win.click(textareaId)`, `safari.pressKey('a', ['cmd'])`, `safari.typeText(newText)`. In Chrome this select-all replacement is **not yet verified**; check the `value="..."` readback either way. |
| Choose the Image Type select | **Keyboard only** (see §4). Clicking the popup opens a native menu; `win.click` on its `AXMenuItem` ids is not the way. |
| Slider (Manual Video Length) | Click the `AXSlider` by id, then `chrome.pressKey('Left')` and re-read the slider value after each press. A click by element id lands on the pointer's centre value (5 → 7 in the test); Left ×3 gave 4. The slider reads back the target. |
| Scroll | `win.scroll({x, y, deltaLinesX: 0, deltaLinesY: -4})` — not yet exercised in Chrome. If a control is below the fold, try `win.scroll` over the dialog area, or click a visible element inside the dialog. |

Window-directed input (`win.click`, `chrome.typeText`, `chrome.pressKey`) worked without a system-input approval prompt. `useSystemInput: true` is only a last resort when window-directed input is refused, and needs the user's approval.

## 4. Image Type: the native select menu (verified in Chrome)

Clicking the popup opens Chrome's real native select popup. The window screenshot dims and the tree shows `AXPopUpButton expanded=true = "Image Type: Human"` plus two sets of `AXMenuItem` rows (one web-side, one native). Set it like this:

```js
let line = tree.split('\n').find(l => l.includes('AXPopUpButton') && l.includes('Image Type'));
await win.click(line.match(/\[(\d+)\]/)[1]);        // opens the menu
for (let i = 0; i < 3; i++) await chrome.pressKey('Down');   // Human -> 2D -> 3D -> Photorealistic
await chrome.pressKey('Return');
```

- Starting from the fresh default `Image Type: Human`, **3 × `Down`** selects `Image Type: Photorealistic (Cinematic)` (the order is Human, 2D, 3D, Photorealistic (Cinematic), Other). After each press the *native* `AXMenuItem ... selected` row moved: 2D, then 3D, then Photorealistic (Cinematic). Read that row (and the popup value after Return) rather than counting blindly if the starting value is unknown.
- Key names are `Down` and `Return` — not `ArrowDown`.
- After `Return`, read `AXPopUpButton ... = "Image Type: Photorealistic (Cinematic)"`. If the menu closed with the old value, reopen it and repeat; never assume it changed.
- A fresh dialog resets Image Type to **Human**, so do this every time.
- In Safari the same result was reached by `win.invoke` on the `AXMenuItem "Image Type: Photorealistic (Cinematic)"` row. That was Safari-specific; in Chrome use the Down/Return pattern.

## 5. Verified dialog controls (Chrome generation test, 2026-12-27)

`Create with AI` (right rail) → the **Create Video From Prompt** card opens the dialog.

- Ratio: the dialog's `Vertical 9:16` / `Landscape 16:9` buttons (`AXButton`); the selected one is highlighted purple in the screenshot. Tree labels don't expose the selection, so confirm visually.
- Fresh defaults seen: Image Type `Human`; checkboxes `Use Creative mode` = 0, `Automatically enhance my image prompt` = 1, `Use Consistent Character` = 0, `Lipsync HD Video` = 0, `Narration Video` = 0, `Share this in the public gallery` = 1, `Advanced Mode` = 0.
- Unticking `Use Creative mode` keeps the Image Type select enabled; ticking it greys the select. Keep Creative ON only for 3D, 2D and Other (PLAYBOOK Section 3).
- Textareas: `AXTextArea "Image Prompt"` and `AXTextArea "Video and Audio Prompt"`. Type both; each value reads back in the tree.
- **Typing re-ticks `Automatically enhance my image prompt`** — observed in both Safari and Chrome, after typing the first prompt. After typing, the checkbox read `= "1"` again. Untick it (click, wait, read `= "0"`) immediately before Create Image. This is why we never trust an earlier tick-off. Unticking and then typing in the *second* textarea did not re-tick it in this run; read both fields/boxes back anyway.
- **Advanced Mode ON** reveals, below the main checkboxes:
  - `Automatically enhance my video prompt` = 0
  - `Video Only (No Sound)` = 0
  - `Manual Video Length, sec` = 0
  - an `AXSlider` showing 5 (moves between 3 and 10 on its labelled rail; valueWritable=true, no numeric bounds in the tree).
  Ticking `Manual Video Length, sec` enables the slider; clicking the slider by id jumped its value 5 → 7, then `Left` ×3 → 6 → 5 → 4; read the `AXSlider` line back (`= "4"`) before continuing. Leave auto-enhance video OFF (0), Video Only as the sound plan requires (0 here — native ambient audio wanted), Manual Video Length ON (1) with slider 4 for a 4 s shot.
- **Create Image** (`AXButton` containing `Create Image`): click once, then do not touch it again while generating.
  - Right after the click the dialog shows a dark loading tile with dots and a generation id (`uuid`) near the bottom; `Create Video` is `disabled`.
  - In the test the image arrived within **~8–10 s**: the tile was replaced by one vertical still and buttons `Zoom Image` and `Save Image` appeared; `Create Video` became enabled.
  - Only **one** image came back, no carousel, no arrows. Treat a lone image as the only result if it passes the framing/Indian-setting check.
- **Save Image** (`AXButton` with `help="Save Image"`): `win.invoke` (or click) → spinner → toast `Your image has been saved in your Media Library in the category "My AI Images".` The image is saved in Media Library → My AI Images.
- **Create Video** (`AXButton` containing `Create Video`, excluding the heading): click **once** with all settings read back. See §7 for what happens next.
- The top-right `AXButton` with glyph `""` and the bottom **Close** button both dismiss the dialog; the test closed it with the top-right X.

## 6. What was actually run end to end

- **Chrome generation test (2026-12-27, v1.5.1-dsh, the browser for this edition) — full shot verified.** Settings read back before generating: `Vertical 9:16` (purple), Image Type `Photorealistic (Cinematic)`, `Use Creative mode` 0, `Automatically enhance my image prompt` 0, `Use Consistent Character` 0, `Lipsync HD Video` 0, `Narration Video` 0, `Share this in the public gallery` 0, `Advanced Mode` 1, `Automatically enhance my video prompt` 0, `Video Only (No Sound)` 0, `Manual Video Length, sec` 1, slider 4. Typed an Image Prompt and a Video and Audio Prompt; clicked **Create Image** once (generation `2393ba3b-8175-4866-8723-b87ef68b246e`). One vertical 9:16 photorealistic still came back in ~8–10 s: an Indian woman (warm brown skin, long black braid, silver jhumkas, mustard handloom kurta) holding masala chai at an old-Hyderabad roadside stall at dusk, with an Indian chaiwala in a white vest and a steel kettle behind her, fairy lights, brazier, steam, wet street, light drizzle. Clicked **Save Image** → saved to My AI Images toast. Clicked **Create Video** once (video `f6edaa27-7634-416b-a473-7559f371c1e4`); completion, library card, Details and Download are in §7. The downloaded MP4 was ffprobe-checked: **4.041667 s, 1080×1920, 24 fps, 97 frames, H.264 + AAC stereo 48 kHz** (manual 4 s honoured). Contact-sheet frames show her lifting the glass, sipping, lowering it and smiling while the kettle pours behind — Indian setting held in every sampled frame, all 4 s animated, no burned-in captions/subtitles/lettering seen.
- **Chrome control probe (2026-12-27, v1.5.0-dsh)** — selected the Chrome window, opened the dialog, selected `Vertical 9:16` (purple highlight), unticked `Share this in the public gallery`, opened the Image Type native menu with Down ×3 + Return to `Photorealistic (Cinematic)`, toggled `Use Creative mode` ON then OFF (read back both times), typed a prompt into Image Prompt (value read back; auto-enhance re-ticked and was read back), and closed the dialog without generating. Chrome's own "Protect your account" two-factor panel was showing on first launch and had disappeared by the time the page finished loading.
- **Safari probe (2026-12-27, v1.4.0-dsh)** — opened the dialog, set Image Type `Photorealistic (Cinematic)` (via Safari's AXMenuItem invoke), selected `Vertical 9:16`, unticked auto-enhance and public-gallery sharing, typed an Image Prompt, clicked **Create Image**, saw a loading tile and the generation id `6581d479-cffc-4de5-88b3-0e309a7eec2d`, and after about 25–35 s **one** vertical image arrived (a Western-looking woman with wet dark hair holding an envelope, framed mid-chest up — it predates the Indian default). `Zoom Image`, `Save Image`, and enabled `Create Video` appeared; Save Image gave the same toast. No Create Video was pressed in that probe.
- **Prompt wording is a request, not a guarantee.** In the Chrome generation test, `Framed from mid-chest up, legs and feet out of frame.` in the Image Prompt did not force a mid-chest crop — the still came back three-quarter (head to about knees). The Video and Audio Prompt said `Locked camera.` yet the clip showed a clear, smooth **push-in** from medium to close-up. Judge the returned still and video frames; if framing matters, regenerate once within the per-shot attempt limit. Never claim a camera word was obeyed without checking frames.
- **Not yet verified through DSH / this reference:** Create Image via the DSH bundle entry point (the tool was driven directly through `cua_run_code`), selecting among multiple image results (only one appeared), in-app **Play** preview (playback was verified offline from the downloaded MP4), audio content (the agent cannot hear; an AAC stream exists), scrolling inside the app, dragging clips or trim handles, timeline alignment/trim/Auto Align, project Save, Export, My Videos download, re-typing over existing prompt text in Chrome, and a full drama end to end. Say so honestly in checkpoints and delivery; use the fallbacks in PLAYBOOK 7b/7c and Section 9.

## 7. After Create Video: completion, library card, Details, Download

- **Submission toast** (appeared within a few seconds): `Your video will appear in your Media Library under the My Media tab when it’s ready.` and `Video: <uuid>` (e.g. `Video: f6edaa27-7634-416b-a473-7559f371c1e4`). Do not click Create Video again.
- **Completion:** poll the page's accessibility tree every ~8 s while the dialog stays open, looking for the static text `The generation of your AI Video has been successfully completed.` together with `AXButton "Show me"`. In the test the clip was ready in **about one minute**; the video-audio prompt and dialog did not need to be closed.
- **Show me:** in this run `win.click(showMeButtonId)` returned `dispatched: true` but the toast stayed. `win.invoke(showMeButtonId)` dismissed the toast and switched the right sidebar to **Media Library → My Media** (the library panel showed behind the still-open dialog). Then close the dialog with the top-right X / Close button to see it fully.
- **Clip card:** the newest card's `AXGroup` help text read `TEST01 — Chai at dusk. Photorealistic cinematic live-action,....mp4 • • 2.51 MB • 01:07:21.67 • 1080x1920`. The file size and 1080x1920 are real; the time-like token (`01:07:21.67`) is **not** the duration (ffprobe measured 4.04 s). Do not quote it as a duration. The title is taken from the beginning of the Video and Audio Prompt.
- **Click vs double-click the card:** a single click shows hover widgets (`Good`/`Bad` toggles) and a preview thumbnail. A **double-click** (`win.click(cardId, {clickCount: 2})`) opens the card's context menu — `AXLink` rows: **Play**, **Download**, **Add to Timeline**, **Details**, **Redesign**, **Fix Video**, **Voice Changer**, **Save Audio**, **Save Last Frame**, **Organize**, **Delete**, **Create work copy**, **Share**. Never pick **Delete**. (This menu is a separate discovery from the right-click timeline-clip menu in the UI map.)
- **Details** (`AXLink " Details"`): opens an `AXHeading "Details"` dialog with the title, a creation stamp (`12/27/2026 11:22`), a vertical preview, the full Image Prompt, the full Video and Audio Prompt, `Image Style: photorealistic`, and `ID: f6edaa27-7634-416b-a473-7559f371c1e4`. **No duration** is shown. Close it with the dialog's `AXButton "Close"`.
- **Download** (`AXLink " Download"`): Chrome starts saving the MP4 to a hidden temp file in `~/Downloads` and opens its native **Save** sheet in a **separate window titled "Save"** — the main window dims and its tree will not contain the sheet. Handle it like this:

```js
// after clicking Download and waiting a moment
let ws = await chrome.getWindows();
let sv = await chrome.getWindow(ws.find(w => w.isOnScreen && w.title === 'Save').windowId);
let sheetTree = await sv.getAccessibilityTree({ maxElements: 700 });
// change folder: Cmd+Shift+G opens a small "GoToWindow" sheet (another window in chrome.getWindows())
await chrome.pressKey('g', ['cmd', 'shift']);
// type the absolute destination folder (the previous path is selected, so typing replaces it), then Return
await chrome.typeText('/absolute/path/to/production/<slug>');
await chrome.pressKey('Return');
// back in the Save sheet the filename field is focused and fully selected; type the new name, then click AXButton "Save" (in sv's tree)
await chrome.typeText('TEST01-chai-at-dusk.mp4');
// await sv.click(<id of AXButton "Save">)
```

  After that the `Save` window disappears from `chrome.getWindows()` and the file exists in the chosen folder (verify with `ls`). The downloaded test file was 2,632,684 bytes; ffprobe on it reported duration 4.041667 s, 1080×1920, 24 fps, 97 frames, H.264 + AAC 48 kHz stereo. (ffprobe/frames are optional verification only, not a production requirement.)
- **Watching it without sound:** the agent cannot hear audio. Downloading the clip and sampling frames (e.g. an ffmpeg contact sheet) proves motion and framing; the audio stream can be confirmed to exist and be non-silent by measurement, but its content stays `unverified`.

## 8. Chrome-owned prompts and interruptions

- On launch Chrome showed its own "Protect your account" two-factor panel over the bottom-right corner. It cleared itself within a few seconds in the probe. If it stays: click **Not today** (its decline button; find it by label in the tree) or press `Escape`. **Never** click `Turn on`, never enable two-factor, change a password, accept browser offers or install extensions for the user. If it still blocks, ask the user to dismiss it.
- Login / verification / Terms / payment / upgrade screens belong to VideoExpress: stop and ask the user to take over the same Chrome window, then re-read the page when they reply 'done'. Never ask for passwords or codes in chat.
- If Computer Use reports `SESSION_LOCKED` or the desktop is locked, stop UI actions and ask the user to unlock the desktop session.
- If a control is reported `WINDOW_OBSCURED` or `FOREGROUND_REQUIRED`, re-observe; explain the focus change and call `chrome.activate()` once, then take a fresh screenshot/tree before retrying.

## 9. Reviewing images and clips: the Indian-setting check

The Indian setting is mandatory (PLAYBOOK Section 0). When you look at a portrait or a shot still, check the people look Indian (skin tone, hair, face) and that the wardrobe and location are Indian. If it drifted Western, make the Indian descriptors in the prompt more specific and earlier, and regenerate **once** within the per-shot attempt limit. Record the result in the ledger. Do not claim a shot is Indian-set if the picture you saw says otherwise.

For a video, check the frames that came back (the library card thumbnail, the Details preview, or frames sampled from a downloaded copy): identity, wardrobe, setting, action, absence of burned-in text, and the start-to-end movement. The screenshots show pictures only — they never tell you what the audio sounds like: mark audio checks `unverified`. In the v1.5.1 test both the still and every sampled video frame were Indian-set, Indian wardrobe and Indian location.

## 10. Production record

Keep `production/<slug>/PRODUCTION.md` in the workspace with file tools: script, shot list, Character Bible lines (full + upper-body), style row, setting line (Indian-set region/milieu/language, or the user's explicit override), the ledger (per shot: status, generation id, retry count), and the resume block. Update it after every accepted generation and editing stage. Chat checkpoints at least every five shots and after the last shot remain mandatory.

## 11. Code hygiene

Keep `chrome`, `win` (your selected window) and the latest tree in remembered variables; re-read the tree inside each program rather than reusing ids from a previous one. Use regex on the visible label or `help` text to find controls. Do not call `win.setValue` in Chrome; do not send `useSystemInput: true` unless a window-directed action is refused and the user approved it. When a new window appears (a Chrome Save sheet, a GoToWindow sheet), select it with `chrome.getWindow(id)` and read its own tree.
