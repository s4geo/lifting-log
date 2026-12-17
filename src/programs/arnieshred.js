/*
 * Arnie Shred — the run-in to a holiday.
 *
 * Built on three findings that between them decide how much of the weight you
 * lose is fat rather than muscle:
 *
 *  1. HOLD THE LOAD, CUT THE VOLUME. Mechanical tension is the signal that
 *     tells the body to keep the muscle it has. Recovery capacity shrinks in a
 *     deficit, so volume is what gives — roughly 25% less than the six-day
 *     block, with every working weight kept where it is.
 *  2. NO INTENSITY TECHNIQUES. Drop sets and rest-pause buy fatigue, and
 *     fatigue is the thing in short supply. Deliberately absent.
 *  3. CARDIO IS ADDITIVE, NOT A REPLACEMENT. Two sessions a rotation, one
 *     easy and one hard, placed away from the heavy leg day.
 *
 * 24 sessions, which is more than a four-week run-in needs. That is on
 * purpose: train faster than planned and you do not run out.
 *
 * The phases here are ADVISORY. Unlike the six-day block there are no
 * intensity techniques and no phase-dependent rep ranges, so Prime, Strip and
 * Sharpen change the note on screen and nothing else. What actually matters is
 * the date you ease the deficit off, and only you know that.
 */

const ex = (id, name, sets, reps, rest, pair = null, opts = {}) => ({ id, name, sets, reps, rest, pair, ...opts });

export const program = {
  id: "arnie-shred-4",
  version: 1,
  name: "Arnie Shred",
  blocks: 4,

  slots: [
    { kind: "lift", key: "A" },   // upper, heavy
    { kind: "lift", key: "B" },   // lower, heavy
    { kind: "steady" },           // easy run
    { kind: "lift", key: "D" },   // upper, pump + arms
    { kind: "lift", key: "E" },   // lower + core
    { kind: "intervals" },        // hard, short
  ],

  phases: [
    { id: "prime", name: "Prime", color: "#2F6BB0", kg: "20", from: 0, to: 5,
      note: "You have just finished Peak, so ease in. Set the deficit this week, not the records. Loads stay where the six-day block left them." },
    { id: "strip", name: "Strip", color: "#E5A912", kg: "15", from: 6, to: 14,
      note: "The middle, and most of the block. Hold every working weight — matching last week's load on less food is the win, not adding to it." },
    { id: "sharpen", name: "Sharpen", color: "#C93A2B", kg: "25", from: 15, to: 23,
      note: "Same loads, same volume, chase nothing. If you reach this before your last week, carry on as you were — it is a label, not a change. Ease the deficit back to maintenance three or four days before you fly." },
  ],

  tech: {},   // none, on purpose — see note 2 above

  sessions: {
    A: {
      letter: "A", title: "Upper — heavy", sub: "Hold the loads, every move paired",
      ex: [
        ex("incline-barbell-press", "Incline dumbbell press", 4, "6-8", 105, 1),
        ex("wide-grip-pulldown", "Wide-grip pull-up / pulldown", 4, "6-8", 105, 1),
        ex("flat-db-press", "Flat dumbbell press", 3, "8-10", 90, 2),
        ex("barbell-row", "Barbell row", 3, "8-10", 90, 2),
        ex("weighted-dips", "Weighted dips", 3, "8-12", 75, 3),
        ex("seated-cable-row", "Seated cable row", 3, "10-12", 75, 3),
        ex("incline-db-curl", "Incline dumbbell curl", 3, "10-12", 60, 4),
        ex("lateral-raise", "Lateral raise", 3, "12-15", 60, 4),
      ],
    },
    B: {
      letter: "B", title: "Lower — heavy", sub: "Squat first, everything else earns its place",
      ex: [
        ex("back-squat", "Back squat", 4, "5-6", 150),
        ex("romanian-deadlift", "Romanian deadlift", 3, "6-8", 105, 1),
        ex("hanging-knee-raise", "Hanging knee raise", 3, "12-15", 105, 1),
        ex("leg-press", "Leg press", 3, "10-12", 90),
        ex("lying-leg-curl", "Lying leg curl", 3, "12", 60, 2),
        ex("leg-extension", "Leg extension", 3, "12", 60, 2),
        ex("standing-calf-raise", "Standing calf raise", 3, "15-20", 45),
      ],
    },
    D: {
      letter: "D", title: "Upper — pump + arms", sub: "Lighter, faster, arms up front",
      ex: [
        ex("smith-wide-press", "Wide-grip Smith press", 3, "10-12", 75, 1),
        ex("chest-supported-row", "Chest-supported row", 3, "10-12", 75, 1),
        ex("arnold-press", "Arnold press", 3, "10-12", 75, 2),
        ex("single-arm-pulldown", "Single-arm lat pulldown", 3, "12 / side", 75, 2),
        ex("ez-curl", "EZ-bar curl", 3, "10-12", 60, 3),
        ex("rope-pushdown", "Rope pushdown", 3, "12-15", 60, 3),
        ex("cross-body-hammer-curl", "Cross-body hammer curl", 3, "10-12", 60, 4),
        ex("face-pull", "Face pull", 3, "15", 60, 4),
      ],
    },
    E: {
      letter: "E", title: "Lower + core", sub: "Posterior chain and midsection",
      ex: [
        ex("hip-thrust", "Barbell hip thrust", 4, "8-10", 90),
        ex("bulgarian-split-squat", "Bulgarian split squat", 3, "10-12 / side", 75, 1),
        ex("lying-leg-curl", "Lying leg curl", 3, "12-15", 75, 1),
        ex("leg-press", "Leg press", 3, "12-15", 75),
        ex("seated-calf-raise", "Seated calf raise", 3, "15-20", 45, 2),
        ex("hanging-knee-raise", "Hanging knee raise", 3, "15", 45, 2),
        ex("cable-crunch", "Cable crunch", 3, "15", 45),
      ],
    },
  },

  modes: {
    run:   { label: "Run",     protocol: "6 × 3 min hard / 90 s jog", unit: "km" },
    rower: { label: "Rower",   protocol: "10 × 30 s hard / 90 s easy", unit: "m" },
    ski:   { label: "Ski erg", protocol: "10 × 30 s hard / 90 s easy", unit: "m" },
    bike:  { label: "Bike",    protocol: "10 × 30 s hard / 90 s easy", unit: "km" },
  },
};

export default program;
