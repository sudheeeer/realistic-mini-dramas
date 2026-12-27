# DeepSeek Harness Computer Use: verified Chrome patterns for VideoExpress

Written from live probe runs on macOS on 2026-12-27: the **Google Chrome** probe (v1.5.0-dsh, the browser for this edition) and, where marked, the earlier Safari probe (v1.4.0-dsh). Use Chrome — do not switch to Safari. Everything below is behaviour that was actually seen; anything not yet run is marked **not yet verified**.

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
- The Safari probe showed that a window-directed click was dispatched but did nothing until the app was brought to the front; in Chrome the prompt card stayed dim until `chrome.activate()` (one foreground change — tell the user in a line) and after that clicks registered. If a click is dispatched and nothing changes, take a fresh screenshot: if Chrome's title bar is dimmed, call `chrome.activate()` once, re-read, and retry.

## 2. Read Chrome's accessibility tree

```js
const tree = await win.getAccessibilityTree({ maxElements: 1800 });
```

- The root is `AXWindow "Video Express - Google Chrome"`. Chrome's tree first lists **browser chrome**: Back/Forward, Reload, the address bar (`AXTextField ... "Address and search bar"`), bookmarks, tab strip, the menu bar. The page starts at `AXWebArea focused ... "Video Express" url="https://app.videoexpress.ai/"`. Roughly 400–700 lines in total; filter in memory for the lines you need rather than printing it all.
- Web buttons look like `- [241] AXButton expanded=false "Vertical 9:16"`; checkboxes look like `- [280] AXCheckBox expanded=false valueWritable=true "Automatically enhance my image prompt" = "1"`; text fields look like `- [248] AXTextArea expanded=false valueWritable=true selectionWritable=true "Image Prompt" value="..."`.
- A focused checkbox label loses its leading glyph (e.g. `" Use Creative mode"` becomes `"Use Creative mode"`) and its id shifts. Match by the readable words and re-read after every click.
- Use `details: false` (default). `inspect(...)` in `cua_run_code` prints strings and screenshots.
- Screenshots: `await win.getScreenshot()` returned a 1638×1028 px image of the Chrome window. Screenshot coordinates and `{ relative: true }` (0–999 thousandths of window width/height) are for this window. The screenshot is a downscaled preview if large; for tiny lettering use `acp_read_original_image` with its ref.

## 3. Clicking and typing — what works in Chrome

| Task | Verified pattern |
|---|---|
| Press a button / card / ratio button | `await win.click(id)` on the element's current id. Verified in Chrome on the prompt card, dialog `Vertical 9:16`, checkboxes, the Image Type select, the Image Prompt textarea and Close. Pick the dialog's own `Vertical 9:16` if the tree lists two (the left rail has one too). |
| Toggle a checkbox | `await win.click(id)`, wait, re-read the tree and check `= "0"` / `= "1"`. Verified ON→OFF and OFF→ON on **Use Creative mode**, and OFF on **Automatically enhance my image prompt** and **Share this in the public gallery**. |
| Change a checkbox value directly | **Does not work in Chrome.** `win.setValue(id, 0)` returned `dispatched: true` but the checkbox stayed `= "1"`; same for the select. Do not use setValue in Chrome; click and read back. (It worked in Safari — ignore that here.) |
| Type into an empty text field | `await win.click(textareaId)` then `await chrome.typeText(text)` — verified in Chrome on **Image Prompt**; the tree's `value="..."` then contained the full prompt. |
| Replace existing text | In Safari (verified): `win.click(textareaId)`, `safari.pressKey('a', ['cmd'])`, `safari.typeText(newText)`. In Chrome this select-all replacement is **not yet verified**; check the `value="..."` readback either way. |
| Choose the Image Type select | **Keyboard only** (see §4). Clicking the popup opens a native menu; `win.click` on its `AXMenuItem` ids is not the way. |
| Scroll | `win.scroll({x, y, deltaLinesX: 0, deltaLinesY: -4})` — not yet exercised in Chrome (Safari had no scroll need in the probe). If the control is below the fold, try `win.scroll` over the dialog area, or click a visible element inside the dialog. |

Window-directed input (`win.click`, `win.typeText` via the app object, etc.) worked without a system-input approval prompt. `useSystemInput: true` is only a last resort when window-directed input is refused, and needs the user's approval.

## 4. Image Type: the native select menu (verified in Chrome)

Clicking the popup opens Chrome's real native select popup. The web screenshot shows the window dimmed and the tree shows `AXPopUpButton expanded=true = "Image Type: Human"` plus two sets of `AXMenuItem` rows (one web-side, one native). Set it like this:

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

## 5. Verified dialogue controls (Chrome probe, 2026-12-27)

`Create with AI` (right rail) → the **Create Video From Prompt** card opens the dialog.

- Ratio: the dialog's `Vertical 9:16` / `Landscape 16:9` buttons (`AXButton`); the selected one is highlighted purple in the screenshot. Tree labels don't expose the selection, so confirm visually.
- Defaults seen when fresh: Image Type `Human`; checkboxes `Use Creative mode` = 0, `Automatically enhance my image prompt` = 1, `Use Consistent Character` = 0, `Lipsync HD Video` = 0, `Narration Video` = 0, `Share this in the public gallery` = 1, `Advanced Mode` = 0.
- Unticking `Use Creative mode` keeps the Image Type select enabled; ticking it greys the select. Keep Creative ON only for 3D, 2D and Other (PLAYBOOK Section 3).
- Textareas: `AXTextArea "Image Prompt"` and `AXTextArea "Video and Audio Prompt"`.
- **Typing re-ticks `Automatically enhance my image prompt`** — observed in both Safari and Chrome. After typing the prompt the checkbox read `= "1"` again. Untick it (click, wait, read `= "0"`) immediately before Create Image. This is why we never trust an earlier tick-off.
- `Close` (the dialog button) and the top-right X both close the dialog; the Chrome probe closed without generating.

## 6. What was actually run end to end

- **Safari probe (2026-12-27, v1.4.0-dsh)** — because Chrome was not yet the chosen browser: opened the dialog, set Image Type `Photorealistic (Cinematic)` (via Safari's AXMenuItem invoke), selected `Vertical 9:16`, unticked auto-enhance and public-gallery sharing, typed an Image Prompt, clicked **Create Image**, saw a loading tile and the generation id `6581d479-cffc-4de5-88b3-0e309a7eec2d`, and after about 25–35 s **one** vertical image arrived (a woman with wet dark hair holding an envelope, framed mid-chest up). Buttons `Zoom Image`, `Save Image` appeared; `Create Video` became enabled. Clicked **Save Image** (invoke) → toast `Your image has been saved in your Media Library in the category "My AI Images".` The image was saved under My AI Images. Only **one** image came back (upstream saw two in a carousel) — treat a lone image as the only result if it passes the framing check. **No Create Video was pressed.**
- **Chrome probe (2026-12-27, v1.5.0-dsh)** — selected the Chrome window, opened the dialog, selected `Vertical 9:16` (purple highlight), unticked `Share this in the public gallery`, opened the Image Type native menu with Down ×3 + Return to `Photorealistic (Cinematic)`, toggled `Use Creative mode` ON then OFF (read back both times), typed a prompt into Image Prompt (value read back; auto-enhance re-ticked and was read back), and closed the dialog **without generating an image** (so that no credits were spent a second time). Also dismissed nothing manually: Chrome's own "Protect your account" two-factor panel was showing on first launch and had disappeared by the time the page finished loading.
- **Not yet verified in either probe / through the bundle:** Create Image in Chrome, Create Video and completion, Video and Audio Prompt typing, Advanced Mode controls, the Manual Video Length slider, Use Consistent Character picker, timeline drag / cut / trim, Save, Export, My Videos download, and a full drama end to end. Say so honestly in checkpoints and delivery; use the fallbacks in PLAYBOOK 7b/7c and Section 9.

## 7. Chrome-owned prompts and interruptions

- On launch Chrome showed its own "Protect your account" two-factor panel over the bottom-right corner. It cleared itself within a few seconds in the probe. If it stays: click **Not today** (its decline button; find it by label in the tree) or press `Escape`. **Never** click `Turn on`, never enable two-factor, change a password, accept browser offers or install extensions for the user. If it still blocks, ask the user to dismiss it.
- Login / verification / Terms / payment / upgrade screens belong to VideoExpress: stop and ask the user to take over the same Chrome window, then re-read the page when they reply 'done'. Never ask for passwords or codes in chat.
- If Computer Use reports `SESSION_LOCKED` or the desktop is locked, stop UI actions and ask the user to unlock the desktop session.
- If a control is reported `WINDOW_OBSCURED` or `FOREGROUND_REQUIRED`, re-observe; explain the focus change and call `chrome.activate()` once, then take a fresh screenshot/tree before retrying.

## 8. Reviewing images: the Indian-setting check

The Indian setting is mandatory (PLAYBOOK Section 0). When you look at a portrait or a shot still, check the people look Indian (skin tone, hair, face) and that the wardrobe and location are Indian. If it drifted Western, make the Indian descriptors in the prompt more specific and earlier, and regenerate **once** within the per-shot attempt limit. Record the result in the ledger. Do not claim a shot is Indian-set if the picture you saw says otherwise. The screenshots show pictures only — they never tell you what the audio sounds like: mark audio checks `unverified`.

## 9. Production record

Keep `production/<slug>/PRODUCTION.md` in the workspace with file tools: script, shot list, Character Bible lines (full + upper-body), style row, setting line (Indian-set region/milieu/language, or the user's explicit override), the ledger (per shot: status, generation id, retry count), and the resume block. Update it after every accepted generation and editing stage. Chat checkpoints at least every five shots and after the last shot remain mandatory.

## 10. Code hygiene

Keep `chrome`, `win` (your selected window) and the latest tree in remembered variables; re-read the tree inside each program rather than reusing ids from a previous one. Use regex on the visible label or `help` text to find controls. Do not call `win.setValue` in Chrome; do not send `useSystemInput: true` unless a window-directed action is refused and the user approved it.
