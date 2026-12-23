// Every mode-specific string for index.html and facilitator.html lives here.
// To add a mode, add one entry to MODES; ?mode=<key> then selects it, and the
// Facilitator View's "Participant page" switch lists it.
// Strings marked "html" may contain markup; all others are plain text.
// Optional keys (a mode without them keeps the default wording and behaviour):
//   hint2     html, replaces the step 2 instructions
//   why       four html strings, steps 1 to 4, behind a ? at the end of the instructions
//   example   four html strings, steps 1 to 4, shown under the why text in the same panel
//   sharpen   html; step 5 shows it under the card once both blanks are filled in
//   sharpenExample  html, behind the ? in that question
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
      why: [
        "One process keeps everyone at the table talking about the same work. A clear start and end tells you which tasks belong to it.",
        "AI takes over tasks one at a time, rarely whole processes. Splitting the process into tasks shows which ones AI could take and which still need people.",
        "A constraint is what limits the value a process can create: the time a step takes, the trust a customer needs, the rules you must follow. AI removes some constraints, leaves some and creates new ones. The ones that stay or appear show where people still matter.",
        "Once AI takes some tasks, the process has gaps and leftovers. Rebundling turns what is left into a process that works: merge steps that belong together, drop what is gone, and add the work the new constraints call for."
      ],
      example: [
        "Customer service, from first contact to resolved case. The next steps follow this example.",
        "Customer service. <strong>Answer the chat</strong>: AI does. <strong>Log the case</strong>: AI assists. <strong>Call back angry customers</strong>: Human.",
        "Customer service. Customers waited hours for an answer: <strong>Response time</strong> is eroded. An angry customer still wants a person who listens: <strong>Customer trust</strong> endures. AI now reads customer data: <strong>Privacy</strong> emerges.",
        "Customer service. <strong>Answer the chat</strong> and <strong>Log the case</strong> merge into one AI task: <strong>Answer and log the chat</strong>. <strong>Call back angry customers</strong> stays with people. A new task covers privacy: <strong>Check what the AI may see</strong>."
      ],
      hint3: "A constraint is not a task. It is what limits the value this process can create. Add one below, then drag the task(s) it sits under onto it, or press <strong>Link</strong> and click them.", // html
      afterLabel: "After: your rebundled process",
      counterTail: "in the rebundled process",
      sharpen: "Could another company use your line unchanged? Then make it more specific.", // html
      sharpenExample: "Too general: not <strong>doing admin</strong>, but <strong>serving customers</strong>. Specific: not <strong>answering every chat</strong>, but <strong>calling back every angry customer the same day</strong>.", // html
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
      brand: "IMD / Rewire your leadership",
      step1: "1 · Role",
      q1: "As a leader, which role are you rewiring?",
      hint1: "Your own role. Name it in a few words.",
      placeholder1: "e.g. Team leader",
      hint2: "Add the tasks that took most of your time last week. <strong>Less is more</strong>: a few big ones beat a long list. Point at a task to choose who could do it: <strong>Human</strong> (only you), <strong>AI assists</strong> or <strong>AI does</strong>. <strong>Double-click</strong> a task to rename it.", // html
      why: [
        "You rewire one job: your own. Naming it keeps every next step about the work you do each week.",
        "AI takes over tasks one at a time, rarely whole jobs. Splitting your job into tasks shows which ones AI could take and which still need you.",
        "Every task is there for a reason: it took a long time, it needed judgment, or someone had to take the blame. If AI removes the reason, the task can go. If the reason stays, or a new one appears, that part of the job stays with you.",
        "Once AI takes some tasks, what is left no longer fits together. Rebundling turns it back into a job that makes sense: merge tasks that belong together, drop what is gone, and add the new work."
      ],
      example: [
        "Hiring manager. The next steps follow this example.",
        "Hiring manager. <strong>Read CVs</strong>: AI does. <strong>Write job ads</strong>: AI assists. <strong>Interview the finalists</strong>: Human.",
        "Hiring manager. Reading 200 CVs used to take a week: <strong>Reading time</strong> is eroded. You still need the one person who fits your team: <strong>Team fit</strong> endures. Every CV now looks polished: <strong>Telling real from polished</strong> emerges.",
        "Hiring manager. <strong>Read CVs</strong> goes to AI. A new task covers what emerged: <strong>Check what candidates really did</strong>. It belongs with the interviews, so merge them: <strong>Interview the finalists + check what they really did</strong>."
      ],
      hint3: "For each task, ask: <strong>why does anyone need a person for this?</strong> Write that reason in one or two words and add it below. Mark what AI does to it: <strong>eroded</strong> (the reason is gone), <strong>endures</strong> (it is still there) or <strong>emerges</strong> (it is new, because of AI). Last, press <strong>Link</strong> and click the task it belongs to.", // html
      afterLabel: "After: your rebundled job",
      counterTail: "in your rebundled job",
      sharpen: "Could a leader in another company sign your line unchanged? Then make it more specific.", // html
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
