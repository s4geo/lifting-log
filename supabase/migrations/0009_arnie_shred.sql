-- Programme arnie-shred-4 version 1

insert into exercises (id, name) values
  ('incline-barbell-press', 'Incline dumbbell press'),
  ('wide-grip-pulldown', 'Wide-grip pull-up / pulldown'),
  ('flat-db-press', 'Flat dumbbell press'),
  ('barbell-row', 'Barbell row'),
  ('weighted-dips', 'Weighted dips'),
  ('seated-cable-row', 'Seated cable row'),
  ('incline-db-curl', 'Incline dumbbell curl'),
  ('lateral-raise', 'Lateral raise'),
  ('back-squat', 'Back squat'),
  ('romanian-deadlift', 'Romanian deadlift'),
  ('hanging-knee-raise', 'Hanging knee raise'),
  ('leg-press', 'Leg press'),
  ('lying-leg-curl', 'Lying leg curl'),
  ('leg-extension', 'Leg extension'),
  ('standing-calf-raise', 'Standing calf raise'),
  ('smith-wide-press', 'Wide-grip Smith press'),
  ('chest-supported-row', 'Chest-supported row'),
  ('arnold-press', 'Arnold press'),
  ('single-arm-pulldown', 'Single-arm lat pulldown'),
  ('ez-curl', 'EZ-bar curl'),
  ('rope-pushdown', 'Rope pushdown'),
  ('cross-body-hammer-curl', 'Cross-body hammer curl'),
  ('face-pull', 'Face pull'),
  ('hip-thrust', 'Barbell hip thrust'),
  ('bulgarian-split-squat', 'Bulgarian split squat'),
  ('seated-calf-raise', 'Seated calf raise'),
  ('cable-crunch', 'Cable crunch')
on conflict (id) do update set name = excluded.name;

insert into programs (id, version, name, definition) values
  ('arnie-shred-4', 1, 'Arnie Shred', '{"id":"arnie-shred-4","version":1,"name":"Arnie Shred","blocks":4,"slots":[{"kind":"lift","key":"A"},{"kind":"lift","key":"B"},{"kind":"steady"},{"kind":"lift","key":"D"},{"kind":"lift","key":"E"},{"kind":"intervals"}],"phases":[{"id":"prime","name":"Prime","color":"#2F6BB0","kg":"20","from":0,"to":5,"note":"You have just finished Peak, so ease in. Set the deficit this week, not the records. Loads stay where the six-day block left them."},{"id":"strip","name":"Strip","color":"#E5A912","kg":"15","from":6,"to":14,"note":"The middle, and most of the block. Hold every working weight — matching last week''s load on less food is the win, not adding to it."},{"id":"sharpen","name":"Sharpen","color":"#C93A2B","kg":"25","from":15,"to":23,"note":"Same loads, same volume, chase nothing. If you reach this before your last week, carry on as you were — it is a label, not a change. Ease the deficit back to maintenance three or four days before you fly."}],"tech":{},"sessions":{"A":{"letter":"A","title":"Upper — heavy","sub":"Hold the loads, every move paired","ex":[{"id":"incline-barbell-press","name":"Incline dumbbell press","sets":4,"reps":"6-8","rest":105,"pair":1},{"id":"wide-grip-pulldown","name":"Wide-grip pull-up / pulldown","sets":4,"reps":"6-8","rest":105,"pair":1},{"id":"flat-db-press","name":"Flat dumbbell press","sets":3,"reps":"8-10","rest":90,"pair":2},{"id":"barbell-row","name":"Barbell row","sets":3,"reps":"8-10","rest":90,"pair":2},{"id":"weighted-dips","name":"Weighted dips","sets":3,"reps":"8-12","rest":75,"pair":3},{"id":"seated-cable-row","name":"Seated cable row","sets":3,"reps":"10-12","rest":75,"pair":3},{"id":"incline-db-curl","name":"Incline dumbbell curl","sets":3,"reps":"10-12","rest":60,"pair":4},{"id":"lateral-raise","name":"Lateral raise","sets":3,"reps":"12-15","rest":60,"pair":4}]},"B":{"letter":"B","title":"Lower — heavy","sub":"Squat first, everything else earns its place","ex":[{"id":"back-squat","name":"Back squat","sets":4,"reps":"5-6","rest":150,"pair":null},{"id":"romanian-deadlift","name":"Romanian deadlift","sets":3,"reps":"6-8","rest":105,"pair":1},{"id":"hanging-knee-raise","name":"Hanging knee raise","sets":3,"reps":"12-15","rest":105,"pair":1},{"id":"leg-press","name":"Leg press","sets":3,"reps":"10-12","rest":90,"pair":null},{"id":"lying-leg-curl","name":"Lying leg curl","sets":3,"reps":"12","rest":60,"pair":2},{"id":"leg-extension","name":"Leg extension","sets":3,"reps":"12","rest":60,"pair":2},{"id":"standing-calf-raise","name":"Standing calf raise","sets":3,"reps":"15-20","rest":45,"pair":null}]},"D":{"letter":"D","title":"Upper — pump + arms","sub":"Lighter, faster, arms up front","ex":[{"id":"smith-wide-press","name":"Wide-grip Smith press","sets":3,"reps":"10-12","rest":75,"pair":1},{"id":"chest-supported-row","name":"Chest-supported row","sets":3,"reps":"10-12","rest":75,"pair":1},{"id":"arnold-press","name":"Arnold press","sets":3,"reps":"10-12","rest":75,"pair":2},{"id":"single-arm-pulldown","name":"Single-arm lat pulldown","sets":3,"reps":"12 / side","rest":75,"pair":2},{"id":"ez-curl","name":"EZ-bar curl","sets":3,"reps":"10-12","rest":60,"pair":3},{"id":"rope-pushdown","name":"Rope pushdown","sets":3,"reps":"12-15","rest":60,"pair":3},{"id":"cross-body-hammer-curl","name":"Cross-body hammer curl","sets":3,"reps":"10-12","rest":60,"pair":4},{"id":"face-pull","name":"Face pull","sets":3,"reps":"15","rest":60,"pair":4}]},"E":{"letter":"E","title":"Lower + core","sub":"Posterior chain and midsection","ex":[{"id":"hip-thrust","name":"Barbell hip thrust","sets":4,"reps":"8-10","rest":90,"pair":null},{"id":"bulgarian-split-squat","name":"Bulgarian split squat","sets":3,"reps":"10-12 / side","rest":75,"pair":1},{"id":"lying-leg-curl","name":"Lying leg curl","sets":3,"reps":"12-15","rest":75,"pair":1},{"id":"leg-press","name":"Leg press","sets":3,"reps":"12-15","rest":75,"pair":null},{"id":"seated-calf-raise","name":"Seated calf raise","sets":3,"reps":"15-20","rest":45,"pair":2},{"id":"hanging-knee-raise","name":"Hanging knee raise","sets":3,"reps":"15","rest":45,"pair":2},{"id":"cable-crunch","name":"Cable crunch","sets":3,"reps":"15","rest":45,"pair":null}]}},"modes":{"run":{"label":"Run","protocol":"6 × 3 min hard / 90 s jog","unit":"km"},"rower":{"label":"Rower","protocol":"10 × 30 s hard / 90 s easy","unit":"m"},"ski":{"label":"Ski erg","protocol":"10 × 30 s hard / 90 s easy","unit":"m"},"bike":{"label":"Bike","protocol":"10 × 30 s hard / 90 s easy","unit":"km"}}}'::jsonb)
on conflict (id, version) do nothing;
