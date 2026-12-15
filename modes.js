// Every mode-specific string for index.html and facilitator.html lives here.
// To add a mode, add one entry to MODES; ?mode=<key> then selects it, and the
// Facilitator View's "Participant page" switch lists it.
// Strings marked "html" may contain markup; all others are plain text.
// Optional keys (a mode without them keeps the default wording and behaviour):
//   hint2     html, replaces the step 2 instructions
//   taskGoal  number; once there are this many tasks, step 2 shows goalNote
//   goalNote  plain text shown under the tasks once taskGoal is reached
//   doneNote  html, a box above the step 5 card with a "Copy" button that copies the line
//
// The step 5 line is a template. Literal text becomes editable text on the
// card; {subject}, {not} and {but} become the blue blanks. {subject} is the
// short name from step 1 (process mode); {not} and {but} are saved as
// rewire_not and rewire_but.
(function () {
  const MODES = {
    process: {
      label: "Process",
      brand: "IMD / Rewire your process",
      step1: "1 · Process",
      q1: "What process are you rewiring?",
      hint1: "One process, one table. Pick something with a clear trigger and a clear end that runs at least weekly.",
      placeholder1: "e.g. Customer service, from first contact to resolved case",
      hint3: "A constraint is not a task. It is what limits the value this process can create. Add one below, then drag the task(s) it sits under onto it, or press <strong>Link</strong> and click them.", // html
      afterLabel: "After: your rebundled process",
      counterTail: "in the rebundled process",
      line: "Our {subject} process is not {not}, but {but}.",
      blanks: { subject: "customer service", not: "automating the chat", but: "caring for our customers well" },
      fields: {
        change: { label: "What we expect to change", ph: "A number, and which direction." },
        know:   { label: "How we will know", ph: "The number that would fall if we are wrong." },
        notyet: { label: "What we will not automate yet", ph: "And why." }
      }
    },
    job: {
      label: "Job",
      brand: "IMD / Rewire your job",
      step1: "1 · Role",
      q1: "As a leader, which role are you rewiring?",
      hint1: "Your own role. Name it in a few words.",
      placeholder1: "e.g. Team leader",
      hint2: "Add the <strong>three tasks</strong> that took most of your time last week. Three is enough for today. <strong>Click</strong> a task to say who could do it: Human (only you), AI assists, or AI does. <strong>Double-click</strong> to rename it.", // html
      taskGoal: 3,
      goalNote: "Three tasks: that is enough for today. Press Next.",
      hint3: "For each task, ask: <strong>why does anyone need a person for this?</strong> Write that reason in one or two words and add it below. Click the reason to say what AI does to it: <strong>eroded</strong> (the reason is gone), <strong>endures</strong> (it is still there) or <strong>emerges</strong> (it is new, because of AI). Then press <strong>Link</strong> and click the task it belongs to.<span class=\"hint-example\">Example, hiring. Reading 200 CVs used to take a week: <strong>Reading time</strong> is eroded. You still need the one person who fits your team: <strong>Team fit</strong> endures. Every CV now looks polished: <strong>Telling real from polished</strong> emerges.</span>", // html
      doneNote: "<strong>Done for today</strong> once your line is written. Press <strong>Copy</strong> and paste your line in the chat.", // html
      afterLabel: "After: your rebundled job",
      counterTail: "in your rebundled job",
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

  // "Customer onboarding, from signed contract to first invoice" -> "customer onboarding";
  // "Hiring process" -> "hiring", so the line never reads "process process".
  function shortSubject(n) {
    n = (n || "").split(/,|;|:|\(|\s[-–—]\s/)[0].trim().replace(/\s+process$/i, "").trim();
    return lowerFirst(n);
  }

  // Split a line template into [{text}|{slot}] parts.
  function lineParts(tpl) {
    return tpl.split(/(\{subject\}|\{not\}|\{but\})/).filter(Boolean).map((p) => {
      const m = p.match(/^\{(subject|not|but)\}$/);
      return m ? { slot: m[1] } : { text: p };
    });
  }

  window.REWIRE = {
    MODES,
    has,
    modeKey,
    SETTINGS_ID: "_settings", // the switch's record, stored hidden among the briefs
    SWITCH_HOURS: 24,         // the switch falls back to process mode after this
    mode: modeKey(new URLSearchParams(location.search).get("mode")),
    lowerFirst,
    shortSubject,
    lineParts
  };
})();
