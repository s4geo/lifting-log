/*
 * Arnie Junior — a simple three-session rotation with the arms up front.
 *
 * Built to be easy to follow rather than clever: three sessions, five or six
 * movements each, two supersets at most, and no drop sets or rest-pause. Every
 * set stops a rep or two short of failure, which is where a newer lifter makes
 * the fastest progress and the technique stays honest.
 *
 * Rolling, like the others — do the next session whenever you train.
 */

const ex = (id, name, sets, reps, rest, pair = null, opts = {}) => ({ id, name, sets, reps, rest, pair, ...opts });

export const program = {
  id: "arnie-junior",
  version: 1,
  name: "Arnie Junior",
  blocks: 12,

  slots: [
    { kind: "lift", key: "A" },   // push + arms
    { kind: "lift", key: "B" },   // pull + arms
    { kind: "lift", key: "C" },   // legs + core
  ],

  phases: [
    { id: "learn", name: "Learn", color: "#2F6BB0", kg: "20", from: 0, to: 11,
      note: "Light enough that every rep looks the same. Add reps before you add weight, and stop each set with two in the tank." },
    { id: "build", name: "Build", color: "#E5A912", kg: "15", from: 12, to: 35,
      note: "Same movements, now add load. Hit the top of the rep range on every set, then go up one step." },
  ],

  tech: {},   // no intensity techniques — kept deliberately simple

  sessions: {
    A: {
      letter: "A", title: "Push + Arms", sub: "Chest, shoulders, triceps",
      ex: [
        ex("flat-db-press", "Flat dumbbell press", 3, "8-12", 90),
        ex("seated-db-press", "Seated dumbbell press", 3, "10-12", 75),
        ex("incline-db-fly", "Incline dumbbell fly", 2, "12-15", 60),
        ex("ez-curl", "EZ-bar curl", 3, "10-12", 60, 1),
        ex("triceps-pushdown", "Triceps pushdown", 3, "12-15", 60, 1),
        ex("hammer-curl", "Hammer curl", 2, "12-15", 60, 2),
        ex("overhead-cable-ext", "Overhead cable extension", 2, "12-15", 60, 2),
      ],
    },
    B: {
      letter: "B", title: "Pull + Arms", sub: "Back, rear delts, biceps",
      ex: [
        ex("wide-grip-pulldown", "Lat pulldown", 3, "8-12", 90),
        ex("seated-cable-row", "Seated cable row", 3, "10-12", 75),
        ex("face-pull", "Face pull", 2, "15", 60),
        ex("incline-db-curl", "Incline dumbbell curl", 3, "10-12", 60, 1),
        ex("rope-pushdown", "Rope pushdown", 3, "12-15", 60, 1),
        ex("cross-body-hammer-curl", "Cross-body hammer curl", 2, "10-12", 60, 2),
        ex("hanging-knee-raise", "Hanging knee raise", 2, "10-15", 60, 2),
      ],
    },
    C: {
      letter: "C", title: "Legs + Core", sub: "Whole lower body",
      ex: [
        ex("hack-squat", "Hack squat", 3, "10-12", 105),
        ex("romanian-deadlift", "Romanian deadlift", 3, "10-12", 90),
        ex("leg-press", "Leg press", 3, "12-15", 75),
        ex("lying-leg-curl", "Lying leg curl", 2, "12-15", 60, 1),
        ex("leg-extension", "Leg extension", 2, "15", 60, 1),
        ex("standing-calf-raise", "Standing calf raise", 3, "15-20", 45),
        ex("cable-crunch", "Cable crunch", 3, "12-15", 45),
      ],
    },
  },

  modes: {},
};

export default program;
