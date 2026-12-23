# Rewire — IMD

A five-step interactive tool: unbundle it, find the constraints, rebundle it. One page serves two
courses through two modes. No build step, no dependencies, vanilla HTML/CSS/JS throughout, matching
[LTAIS](https://github.com/murattarakci/LTAIS)'s approach.

## Modes and links

| Mode | Link | Who uses it |
|---|---|---|
| Process (default) | `https://murattarakci.github.io/rewire/` | AISI: tables rewire a process ("Our ___ process is not ___, but ___.") |
| Job | `https://murattarakci.github.io/rewire/?mode=job` | Leaders rewire their own role ("As a leader, my job is not ___, but ___.") |

Every mode-specific string (header, step 1 question, hints, placeholders, the step 5 line) lives in `modes.js`. To add a mode, add one entry to `MODES` there and link to
`?mode=<key>`. An unknown `mode` falls back to process mode.

Job mode has its own instructions for steps 2 and 3 (`hint2` and `hint3` in `modes.js`): step 2 asks
for the tasks that took most of last week, with "less is more" instead of a fixed number, and step 3
explains constraints in plain words.

For people who use the tool alone, both modes also have:
- choices on every task (**Human**, **AI assists**, **AI does**; steps 2 and 4), in a toolbar with the
  move arrows that shows while the pointer is on the task (always, on touch screens), and buttons on
  every constraint (**Eroded**, **Endures**, **Emerges**; step 3), so nobody has to guess what a click does;
- two tips that show once per device and go away after the first use or **Got it**: press **Link**
  (step 3) and drag a task onto another to merge (step 4); they are stored as `rewire:tip:link` and
  `rewire:tip:merge` in localStorage;
- a **?** at the end of the instructions of steps 1 to 4 that opens the why and an example, from the
  `why` and `example` keys in `modes.js`. The examples follow one case through the steps: a hiring
  manager (job mode) and customer service (process mode);
- on step 5, once both blanks are filled in, an orange question under the card (`sharpen`): could a
  leader in another company sign the line unchanged? Its **?** opens a too-general and a specific
  example (`sharpenExample`).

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
| `name=Team%20leader` | index.html | Fills step 1 when it is still empty. Participants can change it. |
| `cohort=XYZ` | index.html | Saves `cohort: "XYZ"` with the brief. The Facilitator View link on the page keeps the cohort. |
| `cohort=XYZ` | facilitator.html | Lists only briefs saved with that cohort. Without it: all briefs. |

Example for a cohort: `index.html?mode=job&cohort=LTAIS-DEC` for participants, and
`facilitator.html?cohort=LTAIS-DEC` on the facilitator's screen.

## The flow

1. **Process** (or **Role** in job mode) — name what is being rewired.
2. **Unbundle** — type or paste tasks (comma/semicolon-separated); each becomes a chip. Point at a chip
   to choose who does it (human / AI assists / AI does, matching the deck's own legend) and to move it
   with the ◀ ▶ arrows; on touch screens the toolbar shows on every chip. Double-click to rename.
   Dragging works too, but the arrows are the reliable path for trackpads in a live room.
3. **Constraints** — same add-a-chip pattern, but constraints are hexagonal (visually distinct from
   tasks) and live in their own lane. Mark each constraint eroded / endures / emerges with the buttons on it. Press
   **Link** on a constraint, then click the task(s) above it that it sits under — the constraint
   attaches by task ID, so it stays correctly linked even if tasks are later reordered.
4. **Rebundle** — the step 2 tasks are copied into a working row automatically (a task added in step 2
   later joins the copy; one deleted here stays deleted), and the originals stay frozen below for
   reference. **Select to merge** turns on a click-to-multi-select mode (no fiddly
   drag targeting needed) — pick 2+ chips, press **Merge selected**, and they combine into one role.
   A live counter ("6 → 4") makes the task-vs-architecture distinction visible.
5. **Outcome** — the payoff line from the mode's template, styled like the LTAIS leadership card.
   Process mode: "Our [subject] process is not ___, but ___.", where the
   subject follows step 1 until someone types in it. Job mode: "As a leader, my job is not ___, but
   ___." with the role as the card's heading. One "Email or download" button, the same as on the LTAIS card page: download the card as a PNG,
   email it, or **Copy** the line as text (for pasting into a chat). Email goes through the LTAIS Power Automate flow (see `EMAIL-SETUP.md` in the LTAIS repo):
   it sends from the IMD mailbox and logs the address in the same Excel file, with a `CardId` that
   starts with `rewire-`.

State autosaves to Firestore (debounced) as the table works, so the facilitator view updates live —
participants don't need to reach the outcome screen for the table to show up. Each brief saves its
`mode`, and in process mode the `subject` exactly as the card shows it.

The brief id and the work also live in the browser's localStorage (per mode), so a reload or a
closed tab brings everything back on the same step. **Start over**, under the Facilitator View link,
clears both and starts a new brief.

## Facilitator view

Password-gated (`facilitator.html`). Lists every brief live, sorted by semantic **contrast** between
the "not" and "but" blanks — the same in-browser MiniLM embedding technique as LTAIS — so the sharpest
statements surface first. Each row also shows a progress line ("6 tasks · 2 constraints · 4 rebundled").
Click a brief to open it full-screen: the statement large, plus the task/constraint/rebundle chips,
for use during the group debrief. Older briefs that answered the three closing questions still show them.

Each line is built from the brief's own mode, so process and job briefs can sit in one list. Briefs
saved before modes existed have no `mode`: they show as process briefs, with the subject taken from
the process name.

## Files
- `index.html` — the five-step tool (participants)
- `modes.js` — all mode-specific wording, loaded by both pages
- `facilitator.html` — password-gated live view for the room
- `firebase-config.js` — Firestore config and the rule that must be added once (see comments)
- `assets/og-card.png` — link preview image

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
