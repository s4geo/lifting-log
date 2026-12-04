/*
 * Weight suggestions from your own history.
 *
 * Double progression: hit the TOP of the prescribed rep range on EVERY set and
 * you've earned the next weight. Short of that you repeat the weight and chase
 * reps — which is the normal state, not a problem.
 *
 * A deload is only proposed on real evidence of stalling: reps going backwards
 * or flat over several sessions at the same weight, or failing to reach even
 * the BOTTOM of the range twice running. Improving within the range is
 * progress and is never treated as a stall.
 *
 * Increments are the real step for that movement in your gym, taken from what
 * you've actually logged. Every suggestion is rounded onto that grid, so you
 * never get told to load 21.6 kg of dumbbell.
 */

const KG = {
  // Dumbbells — next pair up
  "arnold-press": 2, "seated-db-press": 2, "flat-db-press": 2,
  "incline-barbell-press": 2,      // id kept for history; it's a dumbbell press
  "incline-db-curl": 2, "hammer-curl": 2, "cross-body-hammer-curl": 2, "lateral-raise": 2, "rear-delt-fly": 2,
  "db-pullover": 2, "incline-db-fly": 2, "flat-db-fly": 2,
  "bulgarian-split-squat": 2, "romanian-deadlift": 2,
  "chest-supported-row": 2, "barbell-row": 2, "close-grip-bench": 2,
  "weighted-dips": 2.5,

  // Fixed-weight bars
  "barbell-curl": 1, "ez-curl": 1,

  // Cables and Smith — the small plates
  "cable-fly": 2.5, "cable-upright-row": 2.5, "cable-crunch": 2.5,
  "face-pull": 2.5, "overhead-cable-ext": 2.5, "rope-pushdown": 2.5,
  "triceps-pushdown": 2.5, "straight-arm-pulldown": 2.5, "smith-wide-press": 2.5,
  "pec-deck": 2.5,

  // Stacks and plate-loaded
  "back-squat": 5, "front-squat": 5, "deadlift": 5, "hip-thrust": 5,
  "leg-extension": 5, "lying-leg-curl": 5, "standing-calf-raise": 5,
  "seated-calf-raise": 5, "wide-grip-pulldown": 5, "seated-cable-row": 5,
  "single-arm-pulldown": 5, "machine-chest-press": 5, "flat-barbell-bench": 2.5,
  "leg-press": 10, "hack-squat": 5,
};

export const incrementFor = (id) => KG[id] ?? 2.5;

const clean = (n) => Math.round(n * 100) / 100;
const onGrid = (w, step) => clean(Math.round(w / step) * step);
/* Never propose a weight that doesn't exist. Dumbbells live on a 2 kg grid,
   so a +10% or +increment calculation must always snap back onto it. */
const gridUp = (w, step) => clean(Math.ceil(clean(w / step)) * step);

/* "8-10" -> {min:8,max:10}; "15" -> {min:15,max:15}; "AMRAP" -> {amrap:true} */
export function parseRange(reps) {
  if (!reps) return {};
  if (/amrap/i.test(reps)) return { amrap: true };
  const nums = String(reps).match(/\d+/g);
  if (!nums) return {};
  const ns = nums.map(Number);
  return { min: Math.min(...ns), max: Math.max(...ns) };
}

const topWeightOf = (h) => {
  const w = h.sets.map((s) => Number(s.weight)).filter((x) => !isNaN(x));
  return w.length ? Math.max(...w) : 0;
};
const repsOf = (h) => h.sets.map((s) => Number(s.reps)).filter((x) => !isNaN(x));
const totalOf = (h) => repsOf(h).reduce((a, b) => a + b, 0);

/*
 * history: [{ performed_on, sets: [{ weight, reps }] }], newest first.
 * Returns { weight, kind: "up"|"hold"|"deload", reason } or null.
 */
export function suggest({ exerciseId, prescribedReps, history }) {
  const past = (history || []).filter((h) => repsOf(h).length);
  if (!past.length) return null;

  const last = past[0];
  const { min: minT, max: maxT, amrap } = parseRange(prescribedReps);
  const inc = incrementFor(exerciseId);
  const topWeight = topWeightOf(last);
  const reps = repsOf(last);
  const worst = Math.min(...reps);
  const total = reps.reduce((a, b) => a + b, 0);

  // Bodyweight: add reps until it's silly, then start loading.
  if (topWeight === 0) {
    return worst >= 15
      ? { weight: 5, kind: "up", reason: `${worst}+ reps bodyweight — time to add a belt` }
      : { weight: 0, kind: "hold", reason: `${reps.join("/")} last time — keep adding reps` };
  }

  if (amrap) {
    return worst >= 15
      ? { weight: gridUp(topWeight + inc, inc), kind: "up", reason: `${worst}+ reps — add ${inc} kg` }
      : { weight: topWeight, kind: "hold", reason: `${reps.join("/")} last time` };
  }

  // 1. Cleared the top of the range on every set — earned it.
  if (maxT != null && reps.every((r) => r >= maxT)) {
    return {
      weight: gridUp(topWeight + inc, inc),
      kind: "up",
      reason: `${reps.length}×${maxT} last time — up ${inc} kg`,
    };
  }

  // The CURRENT RUN at this weight: consecutive recent sessions only.
  // Filtering the whole history instead would drag in a session from months
  // ago at the same weight and call a brand-new jump a stall.
  const run = [];
  for (const h of past) {
    if (topWeightOf(h) !== topWeight) break;
    run.push(h);
  }
  const prevSame = run[1];
  const gained = prevSame ? total - totalOf(prevSame) : null;
  const improving = gained == null || gained > 0;

  // 2. Deload — only on genuine evidence, never on "didn't hit the top".
  const belowMin = minT != null && worst < minT;
  const prevBelowMin = prevSame && minT != null && Math.min(...repsOf(prevSame)) < minT;

  const stalledOut =
    (belowMin && prevBelowMin && !improving) ||
    (run.length >= 3 && !improving && total <= totalOf(run[2]));

  if (stalledOut) {
    let deload = onGrid(topWeight * 0.9, inc);
    if (deload >= topWeight) deload = clean(topWeight - inc);   // must actually drop
    return {
      weight: deload,
      kind: "deload",
      reason: `${run.length} sessions at ${topWeight} with no gain — drop to ${deload} and rebuild`,
    };
  }

  // 3. Hold and chase reps. The normal state.
  let why;
  if (gained != null && gained > 0) why = `+${gained} reps on last time — hold ${topWeight} and keep going`;
  else if (maxT != null && worst === maxT - 1) why = `one rep short — hold ${topWeight} for ${reps.length}×${maxT}`;
  else why = `${reps.join("/")} last time — hold ${topWeight} for ${reps.length}×${maxT ?? minT}`;

  return { weight: topWeight, kind: "hold", reason: why };
}
