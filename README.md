# Rewire | IMD

The online version of the rewire workshop prints: a Value card, task cards, constraint hexagons, a
board with a Today row and a Rewired row, and a final card. One page serves two courses through two
modes. No build step, no dependencies, vanilla HTML/CSS/JS throughout, matching
[LTAIS](https://github.com/murattarakci/LTAIS)'s approach.

## Modes and links

| Mode | Link | Who uses it |
|---|---|---|
| Process (default) | `https://murattarakci.github.io/rewire/` | Groups rewire a process one of them leads ("Customer service process is not ___, but ___.") |
| Job | `https://murattarakci.github.io/rewire/?mode=job` | Leaders rewire their own role ("As a leader, my job is not ___, but ___.") |

Every mode-specific string (header, step titles and instructions, the first line of the value,
the help and example behind each **?**, the step 5 line) lives in `modes.js`. To add a mode, add one
entry to `MODES` there and link to `?mode=<key>`. An unknown `mode` falls back to process mode.

Both pages load `modes.js?v=…`. When you change `modes.js`, change the `v=` in `index.html` and
`facilitator.html` too, so no browser mixes a new page with an old `modes.js` from its cache.

### The mode switch in the Facilitator View

The header of `facilitator.html` has a **Participant page: Process | Job** switch. Pick Job before a
session and the plain link (no `?mode`) opens job mode, so participants never need a special link.

- The switch lasts 24 hours, then the plain link is back to process mode by itself. The header shows
  when it ends. Pressing Process ends it at once.
- A link with `?mode=` always wins over the switch: `?mode=process` and `?mode=job` are fixed.
- It affects pages opened after the switch, not pages already open.
- The page waits at most 2.5 seconds to read the switch. If Firestore does not answer in time, it
  opens in process mode.
- The setting is stored as one hidden record, `_settings`, in the `aisi_briefs` collection. It never
  appears in the list of briefs.

### URL parameters

| Parameter | Page | Effect |
|---|---|---|
| `mode=job` | index.html | Job mode. `mode=process`: process mode. Without it: whatever the Facilitator View switch says (process by default). |
| `name=Team%20leader` | index.html | Fills the first line of the Value card when it is still empty. Participants can change it. |
| `cohort=XYZ` | index.html | Saves `cohort: "XYZ"` with the brief. The Facilitator View link on the page keeps the cohort. |
| `cohort=XYZ` | facilitator.html | Lists only briefs saved with that cohort. Without it: all briefs. |

Example for a cohort: `index.html?mode=job&cohort=LTAIS-DEC` for participants, and
`facilitator.html?cohort=LTAIS-DEC` on the facilitator's screen.

## The flow

The five steps follow the five prints: **1 · Value, 2 · Unbundle, 3 · Constraints, 4 · Rebundle,
5 · Rewire**. The page stays calm: a card's buttons show only while the pointer is on it, and each
step's help sits behind a **?** after its instructions (step 4: after its title). Every **?** starts
closed, also when someone comes back to a step. The panel holds
the step's why (`why` in `modes.js`), the page's own help for the step, and an example (`example`).
The examples follow one case: customer service (process mode) and a hiring manager (job mode).

1. **Value.** "Pick a process and describe the value you want to achieve" (job mode: "Name your
   role…"). The process I lead (or My role), the impact I will create, FROM, TO and BY. In process
   mode the **?** opens with how to pick the process (`pick` in `modes.js`: a big
   impact you can change soon; lots of output, tidy inputs, a clear standard, a process you own),
   then why the value comes first, and weak and strong values for sales, customer service and
   finance.
2. **Unbundle.** "Unbundle the process into tasks" (job mode: "Unbundle your job into tasks";
   `q2` in `modes.js`). Type a task and press Enter; pasting a list adds one card per line (or per
   semicolon). Each card has TASK and its number, WHO does it today (a role or a name; it is up to
   them) and three tick boxes: Human, AI assists, AI does. The card takes the colour of its tick:
   white with a navy line (Human), light blue (AI assists: a tint of its tick's blue, brighter than
   the pale light blue of a new card), IMD blue (AI does). A card shows two
   lines of its task and then "…"; pointing at it shows the whole task. WHO takes up to 40
   characters. Drag a card to reorder, or point at it for ◀ ▶, Rename and Delete. Double-click the
   words to rename. At most twelve cards. The Today row shows five places at first and one more as
   each task comes in, so an empty board does not look crowded (steps 3 and 4 follow the same rule).
   The **?** says when to tick AI does: only if a quick look at the result is enough.
3. **Constraints.** A grey hexagon sits above each task. Click it: the editor opens beside the
   column, so the task stays in sight. Pick the colour first (green: AI removes the constraint;
   orange: it stays or is new), then write it, or click one of the common constraints of that
   colour. For a new hexagon the editor also offers up to four constraints of that colour already
   on the board, one click each, so one constraint can sit on several tasks. A count shows near the
   60-character limit, and editing a hexagon selects its old words. One hexagon per task. Drag a
   hexagon onto another task to move it; two hexagons swap. The **?** holds the common constraints
   from the print, plus one the print does not have, in orange: **Checking** (AI work can look
   right and still be wrong).
4. **Rebundle.** Only the board: a Today row and a Rewired row. The **?** after the title holds
   what the print's build box said: new tyres or a new car, the four moves and the AI chain. Move a
   task down by dragging it into the Rewired row or with **Move down**. Its orange hexagon moves with
   it, the green one stays behind, and a grey arrow runs from its old place. The moves:
   - **Hand over**: tick AI does on the Rewired card and write in WHO the person who answers for
     the result; the old WHO is crossed out.
   - **Drop**: point at a Today card and press Drop (Undo drop brings it back).
   - **Merge**: the **+** between two cards side by side (it shows while the pointer is on either
     card), then **Merge into one job**: one line goes around them. If the two WHOs differ, a note
     asks for the same WHO on both.
   - **Add**: click an empty place in the Rewired row for a "New task · because of AI" card, and
     give it an orange hexagon below.
   - **AI chain**: the same **+**, then **Link into an AI chain** (both cards must tick AI does).
     One person checks the end result and answers for it.
   - **↑ Move up** sends a Rewired card back to Today.

   Under the board: a short count. It also names a card ticked AI does that keeps an orange
   hexagon: a person is still needed there. The test from the print (can your Rewired row reach
   the TO by the date? If not, you only changed the tyres) is in the **?**.

   A board wider than the window shows a soft edge and an arrow on each side that has more.
5. **Rewire.** One white card with the IMD logo and the line. The white card is as wide as the
   orange swap-test banner under it (so its width follows the mode's banner), and everything on it
   scales with its width. The banner keeps its place while it is hidden, so the card never jumps. In process mode the line is
   "{Process} process is not ___, but ___."; the process word comes from step 1, starts with a
   capital letter, and can be edited on the card. Job mode: "As a leader, my job is not ___, but ___." Once both blanks are filled in, an
   orange swap test asks whether another company could write the line unchanged; its **?** opens a
   too-general and a specific example (`sharpen`, `sharpenExample`). One "Email or download" button,
   the same as on the LTAIS card page: download the card as a PNG, email it, or **Copy** the line
   as text. The menu scrolls into view when it opens. Email goes through the LTAIS Power Automate flow (see `EMAIL-SETUP.md` in the LTAIS
   repo): it sends from the IMD mailbox and logs the address in the same Excel file, with a `CardId`
   that starts with `rewire-`.

On touch screens, tap a card to show its buttons, and drag a card by its top line.

A change made while the mouse button is down (a field losing focus, a pop-up closing) redraws the
board only once the button is up, so the click that caused it is never lost.

State autosaves to Firestore (debounced) as people work, so the Facilitator View updates live.
Each brief saves its `mode`, `v: 2`, the Value card (`impact`, `vfrom`, `vto`, `vby`; older briefs may also hold a `willNot`, which
nothing shows any more),
`tasks` (with `who`, `status`, `dropped`), `constraints` (`kind` green or orange, `taskId`),
`rewired` (with `src`, the task it came from, and `slot`), `links` (merge or chain), and the line
(`rewire_not`, `rewire_but`, and in process mode `subject`, the process word). It also saves
`rebundle`, a plain list of the Rewired row, for older views. Whatever people type, including names
in WHO, is stored and shows in the Facilitator View.

The brief id and the work also live in the browser's localStorage (per mode), so a reload or a
closed tab brings everything back on the same step. **Start over**, at the bottom of the page,
clears both and starts a new brief. Work saved by the earlier page opens in the new one: its
constraints become green (eroded) or orange (endures, emerges), its rebundled tasks become Rewired
cards, and a second constraint on the same task waits in a tray in step 3.

## Facilitator view

Password-gated (`facilitator.html`). Lists every brief live, sorted by semantic **contrast** between
the "not" and "but" blanks (the same in-browser MiniLM embedding technique as LTAIS), so the
sharpest lines come first. Each row also shows a progress line ("Value card · 6 tasks · 5
constraints · 5 rewired"). Click a brief to open it full-screen: the line large, the impact with
FROM, TO and BY, the Today row, the green and orange constraints, and the Rewired row
(merged cards inside one line, the AI chain between linked cards, new cards in light blue). Cards
keep the colours of the page: IMD blue for AI does, light blue for AI assists; new cards are pale
light blue with a dashed edge. Older briefs show their tasks,
constraints and rebundled list, plus the three closing questions if they answered them.

Each line is built from the brief's own mode, so process and job briefs can sit in one list. Briefs
saved before modes existed have no `mode`: they show as process briefs, with the subject taken from
the process name.

## Files
- `index.html`: the five-step tool (participants)
- `modes.js`: all mode-specific wording, loaded by both pages
- `facilitator.html`: password-gated live view for the room
- `firebase-config.js`: Firestore config and the rule that must be added once (see comments)
- `assets/og-card.png`: link preview image

## Deploy on GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / (root) → Save.
Live at `https://murattarakci.github.io/rewire/` after a minute.

## Facilitator password
Set in `facilitator.html` as a SHA-256 hash (`PW_HASH`). To change it, run
`python3 -c "import hashlib; print(hashlib.sha256('newpassword'.encode()).hexdigest())"` and paste the
hash, or regenerate via `gen_canvas.py` / `gen_fac.py`.

## Test locally
Never test against the live Firestore: test briefs would appear in the live Facilitator View. Serve a
copy of the folder with `firebase-config.js` replaced by an empty file:

```bash
python3 -m http.server 8765
```
