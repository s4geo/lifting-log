/*
 * Arnold double split, six lifting sessions, no cardio slots.
 *
 * v3 — rest-pause removed (drop sets are the only technique used), hack squat
 * and seated leg curl named for what is actually in the gym, close-grip Smith
 * replaced by overhead-reach skull crushers, hanging raises replaced by an ab
 * curl run straight rather than paired, one-minute rests throughout except
 * hack squat, leg press and Romanian deadlift (120 s), and rep ranges widened on every lift that stalled.
 *
 * Arm work follows the two clearest head-to-head trials. Overhead extensions
 * beat pushdowns for the long head AND for the lateral and medial heads, so
 * the rotation keeps one pushdown and makes the rest overhead or stretched.
 * Incline curls beat preacher curls for the biceps proper while preacher
 * curls beat incline for brachialis and brachioradialis, so the rotation
 * covers all three shoulder positions once each and nothing twice:
 *   shoulder extended  incline dumbbell curl   (long head, stretched)
 *   shoulder neutral   standing cable curl     (mid range, constant tension)
 *   shoulder flexed    EZ-bar preacher curl    (brachialis, distal biceps)
 *   neutral grip       cross-body hammer curl  (brachialis, brachioradialis)
 * The standing cable curl replaces the fixed-bar curl, which ended the last
 * cycle no heavier than it was in October.
 *
 * The widened ranges are the important change. Without microplates a 2 kg jump
 * on a 16 kg dumbbell is a 12.5% step, which is a wall. Hypertrophy is
 * equivalent anywhere from roughly 5 to 30 reps when the set is taken near
 * failure, so a wider range costs nothing and turns that wall into a ramp:
 * earn the top of 10-18 before you move up, and the next weight is easy.
 *
 * Both leg days carry a short arm superset, so arms are trained four times per
 * rotation: 21 direct sets each for biceps and triceps, up from 15.
 *
 * An exercise that appears in two sessions has the SAME range in both. The
 * suggestions read one history per exercise, so two targets cause false stalls.
 *
 * Exercise ids are shared with earlier programmes, so every trend continues.
 */

const ex = (id, name, sets, reps, rest, pair = null, opts = {}) => ({ id, name, sets, reps, rest, pair, ...opts });

export const program = {
  id: "arnold-gym-6",
  version: 3,
  name: "Arnold double split, six day",
  blocks: 9,

  slots: [
    { kind: "lift", key: "A" },   // chest + back, heavy
    { kind: "lift", key: "B" },   // shoulders + arms, heavy
    { kind: "lift", key: "C" },   // legs, heavy
    { kind: "lift", key: "D" },   // chest + back, volume
    { kind: "lift", key: "E" },   // shoulders + arms, volume
    { kind: "lift", key: "F" },   // legs, volume
  ],

  phases: [
    { id: "base", name: "Base", color: "#2F6BB0", kg: "20", from: 0, to: 17,
      note: "Straight sets, no intensity tricks. Hit the top of every rep range on every set before you add load." },
    { id: "load", name: "Load", color: "#E5A912", kg: "15", from: 18, to: 35,
      note: "Opening lifts go heavier for fewer reps. Drop sets come in on one nominated move per session." },
    { id: "peak", name: "Peak", color: "#C93A2B", kg: "25", from: 36, to: 53,
      note: "Reps back up, drop sets stay. You should finish this ready for a week off." },
  ],

  tech: {
    drop: { label: "Drop set", when: "Last set", steps: ["Strip 25-30%, straight back in. Blocks 6+: two drops."] },
  },

  sessions: {
    A: {
      letter: "A", title: "Chest + Back", sub: "Heavy, every move paired",
      ex: [
        ex("incline-barbell-press", "Incline dumbbell press", 5, "8-12", 60, 1, { loadReps: "6-10" }),
        ex("wide-grip-pulldown", "Wide-grip pull-up / pulldown", 4, "8-14", 60, 1),
        ex("weighted-dips", "Weighted dips", 4, "8-12", 60, 2),
        ex("barbell-row", "Barbell row", 4, "8-10", 60, 2),
        ex("smith-wide-press", "Wide-grip Smith press", 3, "10-16", 60, 3),
        ex("seated-cable-row", "Seated cable row", 3, "10-15", 60, 3),
        ex("cable-fly", "Cable fly", 4, "12-20", 60, 4, { tech: "drop" }),
        ex("straight-arm-pulldown", "Straight-arm pulldown", 3, "12-20", 60, 4),
      ],
    },
    B: {
      letter: "B", title: "Shoulders + Arms", sub: "Heavy, delts first",
      ex: [
        ex("arnold-press", "Arnold press", 5, "8-14", 60, 1, { loadReps: "6-10" }),
        ex("face-pull", "Face pull", 4, "15-25", 60, 1),
        ex("lateral-raise", "Lateral raise", 5, "12-20", 60, 2, { tech: "drop" }),
        ex("rear-delt-fly", "Rear delt fly", 4, "12-20", 60, 2),
        ex("cable-curl", "Standing cable curl", 4, "10-16", 60, 3),
        ex("skull-crusher", "Skull crusher, overhead reach", 4, "8-14", 60, 3),
        ex("incline-db-curl", "Incline dumbbell curl", 4, "10-18", 60, 4),
        ex("overhead-cable-ext", "Overhead cable extension", 4, "12-20", 60, 4),
      ],
    },
    C: {
      letter: "C", title: "Legs", sub: "Heavy, squat first",
      ex: [
        ex("back-squat", "Hack squat", 5, "6-10", 120, null, { loadReps: "5-8" }),
        ex("romanian-deadlift", "Romanian deadlift", 4, "8-12", 120),
        ex("leg-press", "Leg press", 4, "12-18", 120),
        ex("lying-leg-curl", "Seated leg curl", 3, "12-20", 60, 2),
        ex("leg-extension", "Leg extension", 4, "15-25", 60, 2, { tech: "drop" }),
        ex("standing-calf-raise", "Standing calf raise", 4, "15-25", 60),
        ex("cable-curl", "Standing cable curl", 3, "10-16", 60, 8),
        ex("overhead-cable-ext", "Overhead cable extension", 3, "12-20", 60, 8),
        ex("ab-curl-centre", "Ab curl — centre", 3, "30+", 60, 9),
        ex("ab-curl-side", "Ab curl — each side", 3, "15+ / side", 60, 9),
      ],
    },
    D: {
      letter: "D", title: "Chest + Back", sub: "Volume, new angles",
      ex: [
        ex("flat-db-press", "Flat dumbbell press", 5, "10-16", 60, 1, { loadReps: "8-12" }),
        ex("chest-supported-row", "Chest-supported row", 4, "10-12", 60, 1),
        ex("incline-db-fly", "Incline dumbbell fly", 3, "12-20", 60, 2),
        ex("single-arm-pulldown", "Single-arm lat pulldown", 3, "10-16 / side", 60, 2),
        ex("db-pullover", "Dumbbell pullover", 3, "12-15", 60, 3),
        ex("face-pull", "Face pull", 3, "15-25", 60, 3),
        ex("flat-db-fly", "Flat dumbbell fly", 4, "12-20", 60, 4, { tech: "drop" }),
        ex("seated-cable-row", "Seated cable row", 3, "10-15", 60, 4),
        ex("cable-crunch", "Cable crunch", 3, "12-15", 60),
      ],
    },
    E: {
      letter: "E", title: "Shoulders + Arms", sub: "Volume, higher reps",
      ex: [
        ex("seated-db-press", "Seated dumbbell press", 4, "8-15", 60, 1, { loadReps: "8-12" }),
        ex("ez-curl", "EZ-bar preacher curl", 3, "10-16", 60, 1),
        ex("cable-upright-row", "Cable upright row", 4, "12-20", 60, 2),
        ex("triceps-pushdown", "Triceps pushdown", 3, "12-20", 60, 2),
        ex("lateral-raise", "Lateral raise", 5, "12-20", 60, 3, { tech: "drop" }),
        ex("rear-delt-fly", "Rear delt fly", 4, "12-20", 60, 3),
        ex("cross-body-hammer-curl", "Cross-body hammer curl", 4, "10-18", 60, 4),
        ex("overhead-cable-ext", "Overhead cable extension", 4, "12-20", 60, 4),
      ],
    },
    F: {
      letter: "F", title: "Legs", sub: "Volume, posterior emphasis",
      ex: [
        ex("leg-press", "Leg press", 5, "12-18", 120),
        ex("hip-thrust", "Barbell hip thrust", 4, "8-14", 60, 1),
        ex("bulgarian-split-squat", "Bulgarian split squat", 3, "10-16 / side", 60, 1),
        ex("lying-leg-curl", "Seated leg curl", 5, "12-20", 60, 2, { tech: "drop" }),
        ex("leg-extension", "Leg extension", 4, "15-25", 60, 2),
        ex("seated-calf-raise", "Seated calf raise", 4, "15-25", 60),
        ex("cable-curl", "Standing cable curl", 3, "10-16", 60, 8),
        ex("overhead-cable-ext", "Overhead cable extension", 3, "12-20", 60, 8),
        ex("ab-curl-centre", "Ab curl — centre", 3, "30+", 60, 9),
        ex("ab-curl-side", "Ab curl — each side", 3, "15+ / side", 60, 9),
      ],
    },
  },

  modes: {},   // no cardio slots in this block
};

export default program;
