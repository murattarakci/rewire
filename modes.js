// Every mode-specific string for index.html and facilitator.html lives here.
// To add a mode, add one entry to MODES; ?mode=<key> then selects it, and the
// Facilitator View's "Participant page" switch lists it.
// Strings marked "html" may contain markup; all others are plain text.
//
// The page follows the five workshop prints: 1 Value (the Value card), 2 Unbundle (the task cards),
// 3 Constraints (the hexagons), 4 Rebundle (the board's Today and Rewired rows), 5 Rewire (the final card).
//   q1, hint1      step 1 title and instructions
//   whatLabel      the first line of the value; whatPh its example
//   pick           html, optional: how to choose the process; the first part of step 1's ? panel
//   q2             step 2 title
//   hint2, hint3   instructions of steps 2 and 3 (html)
//   q4             step 4 title (step 4 has no instructions; its ? sits after the title)
//   why, example   html, steps 1 to 4, in the panel behind the ?; the page adds its own help for
//                  steps 1, 3 and 4 between them. An empty string leaves that part out.
//   sharpen        html; step 5 shows it under the card once both blanks are filled in
//   sharpenExample html, behind the ? in that question
//   line           the step 5 line: {subject} is the process from step 1 (it can be edited on the card),
//                  {not} and {but} become the blanks, saved as rewire_not and rewire_but. A line that
//                  starts with {subject} gets a capital letter there (upperFirst)
//   blanks         grey words in an empty blank
//   fields         labels of three questions older briefs answered; the Facilitator View still shows them
(function () {
  const MODES = {
    process: {
      label: "Process",
      brand: "IMD / Rewire your process",
      q1: "Pick a process and describe the value you want to achieve",
      hint1: "Name an impact a customer or the P&L will notice, where it stands today, where you want it, and by when.",
      whatLabel: "The process I lead",
      whatPh: "e.g. Customer service, from first contact to solved case",
      pick: "<strong>Which process first?</strong> Pick one with a big impact that you can change soon. An early win shows others it works. Look for:" + // html
        "<ul>" +
        "<li><strong>Lots of output.</strong> It makes many reports, emails or analyses, so each small saving adds up.</li>" +
        "<li><strong>Tidy inputs.</strong> The information comes in the same form every time. AI works best with that.</li>" +
        "<li><strong>A clear standard.</strong> You can say what a good result looks like, so you can teach the AI and, above all, check its work.</li>" +
        "<li><strong>A process you own.</strong> You decide how it runs, so you can rewire it.</li>" +
        "</ul>",
      q2: "Unbundle the process into tasks",
      hint2: "One card per task, in the order the work happens.", // html
      hint3: "Click the empty hexagon above a task. Pick the colour first: <strong>green</strong> if AI removes the constraint, <strong>orange</strong> if it stays or is new.", // html
      q4: "Rebundle the tasks",
      why: [
        "Your value says what the rewiring is for. Every move on the board has to help reach its TO by its date. How much you use AI is not a value.",
        "AI takes over tasks one at a time, rarely whole processes. One card per task shows which tasks AI could take and which still need people. Add every task people do, even ones no org chart shows. On each card, write who does it today, then tick who could do it now. Tick AI does only if a quick look at the result is enough. If someone must redo the work to check it, tick AI assists.",
        "A constraint is the reason a task needs people. AI removes some of these reasons: green. Others stay, or AI brings new ones: orange. To check a hexagon, take the constraint away in your head. The task should then no longer need people. If it still does, look for another constraint.",
        ""
      ],
      example: [
        "",
        "Customer service. <strong>Answer the chat</strong>: agent, AI does. <strong>Log the case</strong>: agent, AI assists. <strong>Call back angry customers</strong>: senior agent, Human.",
        "Customer service. <strong>Answer the chat</strong>: Capacity, more chats than agents (green). <strong>Log the case</strong>: Information, the facts sit in four systems (green). <strong>Call back angry customers</strong>: Trust, an angry customer wants a person (orange).",
        "Customer service. <strong>Answer the chat</strong> and <strong>Log the case</strong> go to AI, side by side, linked into one AI chain: an agent checks the end result and answers for it. <strong>Call back angry customers</strong> moves down with its orange Trust hexagon. A new light blue card covers what AI brings: <strong>Check what the AI may tell customers</strong>."
      ],
      sharpen: "<strong>The swap test:</strong> could another company write your line unchanged? Then make it more specific.", // html
      sharpenExample: "Too general: not <strong>doing admin</strong>, but <strong>serving customers</strong>. Specific: not <strong>answering every chat</strong>, but <strong>calling back every angry customer the same day</strong>.", // html
      line: "{subject} process is not {not}, but {but}.",
      blanks: { subject: "Customer service", not: "answering every chat", but: "solving it the first time" },
      fields: {
        change: { label: "What we expect to change", ph: "A number, and which direction." },
        know:   { label: "How we will know", ph: "The number that would fall if we are wrong." },
        notyet: { label: "What we will not automate yet", ph: "And why." }
      }
    },
    job: {
      label: "Job",
      brand: "IMD / Rewire your leadership",
      q1: "Name your role and describe the value you want to achieve",
      hint1: "Name an impact your team, a customer or the P&L will notice, where it stands today, where you want it, and by when.",
      whatLabel: "My role",
      whatPh: "e.g. Team leader",
      q2: "Unbundle your job into tasks",
      hint2: "Add the tasks that took most of your time last week, one card each. <strong>Less is more</strong>.", // html
      hint3: "Click the empty hexagon above a task. Pick the colour first: <strong>green</strong> if AI removes the constraint, <strong>orange</strong> if it stays or is new.", // html
      q4: "Rebundle your tasks",
      why: [
        "Your value says what rewiring your job is for. Every move on the board has to help reach its TO by its date. How much you use AI is not a value.",
        "AI takes over tasks one at a time, rarely whole jobs. One card per task shows which tasks AI could take and which still need you. A few big tasks beat a long list. On each card, write who does it today, then tick who could do it now. Tick AI does only if a quick look at the result is enough. If you must redo the work to check it, tick AI assists.",
        "A constraint is the reason a task needs you. AI removes some of these reasons: green. Others stay, or AI brings new ones: orange. To check a hexagon, take the constraint away in your head. The task should then no longer need you. If it still does, look for another constraint.",
        ""
      ],
      example: [
        "Hiring manager. Impact: new hires who stay. From 6 in 10 still here after a year, to 8 in 10, by December 2027. We will not let AI turn down a candidate without a person's check.",
        "Hiring manager. <strong>Read CVs</strong>: me, AI does. <strong>Write job ads</strong>: HR, AI assists. <strong>Interview the finalists</strong>: me, Human.",
        "Hiring manager. <strong>Read CVs</strong>: Capacity, 200 CVs a week (green). <strong>Write job ads</strong>: Language, the ad must sound like us (green). <strong>Interview the finalists</strong>: Accountability, a bad hire comes back to you (orange).",
        "Hiring manager. <strong>Read CVs</strong> and <strong>Write job ads</strong> go to AI, linked into one AI chain: you check the result and answer for it. A new light blue card covers what AI brings: <strong>Check what candidates really did</strong>, with an orange New cases hexagon. It sits next to the interviews, so you merge the two into one job."
      ],
      sharpen: "<strong>The swap test:</strong> could a leader in another company write your line unchanged? Then make it more specific.", // html
      sharpenExample: "Too general: not <strong>doing admin</strong>, but <strong>leading people</strong>. Specific: not <strong>reading 200 CVs a week</strong>, but <strong>checking what our finalists really did</strong>.", // html
      line: "As a leader, my job is not {not}, but {but}.",
      blanks: { not: "checking every report", but: "growing my people" },
      fields: {
        change: { label: "What I expect to change", ph: "A number, and which direction." },
        know:   { label: "How I will know", ph: "The number that would fall if I am wrong." },
        notyet: { label: "What I will not hand over yet", ph: "And why." }
      }
    }
  };

  const has = (k) => Object.prototype.hasOwnProperty.call(MODES, k);
  const modeKey = (k) => (has(k) ? k : "process");

  // Lower-case the first letter, unless the first word is an acronym or has
  // inner capitals: "Customer service" -> "customer service", "HR onboarding"
  // and "B2B sales" stay as typed.
  function lowerFirst(t) {
    if (!t) return t;
    const first = t.split(/\s/)[0];
    if (/^.[^\s]*[A-Z]/.test(first)) return t;
    return t.charAt(0).toLowerCase() + t.slice(1);
  }

  // Upper-case the first letter, unless the first word has inner capitals, like "eBay":
  // "customer service" -> "Customer service".
  function upperFirst(t) {
    if (!t) return t;
    const first = t.split(/\s/)[0];
    if (/^.[^\s]*[A-Z]/.test(first)) return t;
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  // "customer onboarding, from signed contract to first invoice" -> "Customer onboarding";
  // "Hiring process" -> "Hiring", so a line never reads "process process".
  // The step 5 line starts with it ({subject}), so it starts with a capital letter.
  function shortSubject(n) {
    n = (n || "").split(/,|;|:|\(|\s[-–—]\s/)[0].trim().replace(/\s+process$/i, "").trim();
    return upperFirst(n);
  }

  // Split a line template into [{text}|{slot}] parts.
  function lineParts(tpl) {
    return tpl.split(/(\{subject\}|\{not\}|\{but\})/).filter(Boolean).map((p) => {
      const m = p.match(/^\{(subject|not|but)\}$/);
      return m ? { slot: m[1] } : { text: p };
    });
  }

  // What the board's constraint colours were called before (eroded, endures, emerges)
  function hexKind(k) {
    return k === "green" || k === "eroded" ? "green" : k === "orange" || k === "endures" || k === "emerges" ? "orange" : "";
  }

  window.REWIRE = {
    MODES,
    has,
    modeKey,
    SETTINGS_ID: "_settings", // the switch's record, stored hidden among the briefs
    SWITCH_HOURS: 24,         // the switch falls back to process mode after this
    mode: modeKey(new URLSearchParams(location.search).get("mode")),
    lowerFirst,
    upperFirst,
    shortSubject,
    lineParts,
    hexKind
  };
})();
