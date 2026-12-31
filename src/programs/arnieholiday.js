/*
 * Arnie Holiday — a one-off block ending on 22 January 2027.
 *
 * Four sessions, five times round. Upper and lower alternate so no main muscle
 * is trained on consecutive days, including from session 4 back to session 1.
 * Rest days can go anywhere, or nowhere.
 *
 *   1  chest, front delts, biceps, some triceps
 *   2  quads, calves, side delts, abs
 *   3  back, triceps, rear delts, some biceps
 *   4  hamstrings, glutes, side delts, calves, abs
 *
 * No overhead press: it trains front delts, side delts and triceps together,
 * so it would clash wherever it went. Side delts sit on both leg days.
 * Machine calf raises come straight after squatting, so the hack squat
 * is only loaded once. Every rest is 60 seconds, every session is 30 sets.
 * Each session has one tri-set.
 *
 * Exercise ids are permanent, so shared lifts continue their existing trend.
 * The rep ranges on those lifts match Arnold double split v3 for that reason.
 */

const ex = (id, name, sets, reps, pair = null, opts = {}) => ({ id, name, sets, reps, rest: 60, pair, ...opts });

export const program = {
  id: "arnie-holiday",
  version: 1,
  name: "Arnie Holiday",
  blocks: 5,

  slots: [
    { kind: "lift", key: "1" },
    { kind: "lift", key: "2" },
    { kind: "lift", key: "3" },
    { kind: "lift", key: "4" },
  ],

  phases: [
    { id: "base", name: "Settle", color: "#2F6BB0", kg: "20", from: 0, to: 3,
      note: "First time round: straight sets, find your weights on 60 second rests." },
    { id: "load", name: "Shred", color: "#C93A2B", kg: "25", from: 4, to: 19,
      note: "One drop set per session. Keep the weights up and take last sets close to failure." },
  ],

  tech: {
    drop: { label: "Drop set", when: "Last set", steps: ["Strip 25-30%, straight back in."] },
  },

  sessions: {
    1: {
      letter: "1", title: "Chest + Biceps", sub: "Fresh biceps, every move paired",
      ex: [
        ex("incline-barbell-press", "Incline dumbbell press", 4, "8-12", 1),
        ex("incline-db-curl", "Incline dumbbell curl", 4, "10-18", 1),
        ex("weighted-dips", "Weighted dips", 3, "8-12", 2),
        ex("ez-curl", "EZ-bar preacher curl", 3, "10-16", 2),
        ex("cable-fly", "Cable fly", 4, "12-20", 3, { tech: "drop" }),
        ex("overhead-cable-ext", "Overhead cable extension", 4, "12-20", 3),
        ex("cable-curl", "Standing cable curl", 4, "10-16", 3),
        ex("front-raise", "Front raise", 2, "12-20", 4),
        ex("triceps-pushdown", "Triceps pushdown", 2, "12-20", 4),
      ],
    },
    2: {
      letter: "2", title: "Quads + Side delts", sub: "Calves straight after squats",
      ex: [
        ex("back-squat", "Hack squat", 4, "6-10"),
        ex("standing-calf-raise", "Standing calf raise", 5, "15-25"),
        ex("leg-press", "Leg press", 4, "12-18"),
        ex("leg-extension", "Leg extension", 4, "15-25", 1),
        ex("lateral-raise", "Lateral raise", 4, "12-20", 1, { tech: "drop" }),
        // Crunches sit between the two delt moves so the delts get a breather.
        ex("cable-upright-row", "Cable upright row", 3, "12-20", 2),
        ex("cable-crunch", "Cable crunch", 3, "12-15", 2),
        ex("cable-lateral-raise", "Cable lateral raise", 3, "12-20 / side", 2),
      ],
    },
    3: {
      letter: "3", title: "Back + Triceps", sub: "Fresh triceps, rope tri-set to finish",
      ex: [
        ex("wide-grip-pulldown", "Wide-grip pull-up / pulldown", 4, "8-14", 1),
        ex("overhead-cable-ext", "Overhead cable extension", 4, "12-20", 1),
        ex("chest-supported-row", "Chest-supported row", 3, "10-12", 2),
        ex("skull-crusher", "Skull crusher, overhead reach", 3, "8-14", 2),
        ex("straight-arm-pulldown", "Straight-arm pulldown", 4, "12-20", 3, { tech: "drop" }),
        ex("face-pull", "Face pull", 4, "15-25", 3),
        ex("rope-hammer-curl", "Rope hammer curl", 4, "10-18", 3),
        ex("rear-delt-fly", "Rear delt fly", 2, "12-20", 4),
        ex("concentration-curl", "Dumbbell concentration curl", 2, "10-16 / side", 4),
      ],
    },
    4: {
      letter: "4", title: "Hamstrings + Side delts", sub: "Glutes, calves and abs too",
      ex: [
        ex("romanian-deadlift", "Romanian deadlift", 4, "8-12", 1),
        ex("hip-thrust", "Barbell hip thrust", 4, "8-14", 1),
        ex("lying-leg-curl", "Seated leg curl", 4, "12-20", null, { tech: "drop" }),
        // Calves sit between the two delt moves. One pair of dumbbells, one step.
        ex("lying-lateral-raise", "Lying side delt raise", 4, "12-20 / side", 2),
        ex("single-leg-calf-raise", "Single-leg dumbbell calf raise", 4, "12-20 / side", 2),
        ex("lateral-raise", "Lateral raise", 4, "12-20", 2),
        ex("ab-curl-centre", "Ab curl — centre", 3, "30+", 9),
        ex("ab-curl-side", "Ab curl — each side", 3, "15+ / side", 9),
      ],
    },
  },

  modes: {},   // no cardio slots in this block
};

export default program;
