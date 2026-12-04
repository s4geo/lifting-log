-- Programme arnie-junior version 1

insert into exercises (id, name) values
  ('flat-db-press', 'Flat dumbbell press'),
  ('seated-db-press', 'Seated dumbbell press'),
  ('incline-db-fly', 'Incline dumbbell fly'),
  ('ez-curl', 'EZ-bar curl'),
  ('triceps-pushdown', 'Triceps pushdown'),
  ('hammer-curl', 'Hammer curl'),
  ('overhead-cable-ext', 'Overhead cable extension'),
  ('wide-grip-pulldown', 'Lat pulldown'),
  ('seated-cable-row', 'Seated cable row'),
  ('face-pull', 'Face pull'),
  ('incline-db-curl', 'Incline dumbbell curl'),
  ('rope-pushdown', 'Rope pushdown'),
  ('cross-body-hammer-curl', 'Cross-body hammer curl'),
  ('hanging-knee-raise', 'Hanging knee raise'),
  ('hack-squat', 'Hack squat'),
  ('romanian-deadlift', 'Romanian deadlift'),
  ('leg-press', 'Leg press'),
  ('lying-leg-curl', 'Lying leg curl'),
  ('leg-extension', 'Leg extension'),
  ('standing-calf-raise', 'Standing calf raise'),
  ('cable-crunch', 'Cable crunch')
on conflict (id) do update set name = excluded.name;

insert into programs (id, version, name, definition) values
  ('arnie-junior', 1, 'Arnie Junior', '{"id":"arnie-junior","version":1,"name":"Arnie Junior","blocks":12,"slots":[{"kind":"lift","key":"A"},{"kind":"lift","key":"B"},{"kind":"lift","key":"C"}],"phases":[{"id":"learn","name":"Learn","color":"#2F6BB0","kg":"20","from":0,"to":11,"note":"Light enough that every rep looks the same. Add reps before you add weight, and stop each set with two in the tank."},{"id":"build","name":"Build","color":"#E5A912","kg":"15","from":12,"to":35,"note":"Same movements, now add load. Hit the top of the rep range on every set, then go up one step."}],"tech":{},"sessions":{"A":{"letter":"A","title":"Push + Arms","sub":"Chest, shoulders, triceps","ex":[{"id":"flat-db-press","name":"Flat dumbbell press","sets":3,"reps":"8-12","rest":90,"pair":null},{"id":"seated-db-press","name":"Seated dumbbell press","sets":3,"reps":"10-12","rest":75,"pair":null},{"id":"incline-db-fly","name":"Incline dumbbell fly","sets":2,"reps":"12-15","rest":60,"pair":null},{"id":"ez-curl","name":"EZ-bar curl","sets":3,"reps":"10-12","rest":60,"pair":1},{"id":"triceps-pushdown","name":"Triceps pushdown","sets":3,"reps":"12-15","rest":60,"pair":1},{"id":"hammer-curl","name":"Hammer curl","sets":2,"reps":"12-15","rest":60,"pair":2},{"id":"overhead-cable-ext","name":"Overhead cable extension","sets":2,"reps":"12-15","rest":60,"pair":2}]},"B":{"letter":"B","title":"Pull + Arms","sub":"Back, rear delts, biceps","ex":[{"id":"wide-grip-pulldown","name":"Lat pulldown","sets":3,"reps":"8-12","rest":90,"pair":null},{"id":"seated-cable-row","name":"Seated cable row","sets":3,"reps":"10-12","rest":75,"pair":null},{"id":"face-pull","name":"Face pull","sets":2,"reps":"15","rest":60,"pair":null},{"id":"incline-db-curl","name":"Incline dumbbell curl","sets":3,"reps":"10-12","rest":60,"pair":1},{"id":"rope-pushdown","name":"Rope pushdown","sets":3,"reps":"12-15","rest":60,"pair":1},{"id":"cross-body-hammer-curl","name":"Cross-body hammer curl","sets":2,"reps":"10-12","rest":60,"pair":2},{"id":"hanging-knee-raise","name":"Hanging knee raise","sets":2,"reps":"10-15","rest":60,"pair":2}]},"C":{"letter":"C","title":"Legs + Core","sub":"Whole lower body","ex":[{"id":"hack-squat","name":"Hack squat","sets":3,"reps":"10-12","rest":105,"pair":null},{"id":"romanian-deadlift","name":"Romanian deadlift","sets":3,"reps":"10-12","rest":90,"pair":null},{"id":"leg-press","name":"Leg press","sets":3,"reps":"12-15","rest":75,"pair":null},{"id":"lying-leg-curl","name":"Lying leg curl","sets":2,"reps":"12-15","rest":60,"pair":1},{"id":"leg-extension","name":"Leg extension","sets":2,"reps":"15","rest":60,"pair":1},{"id":"standing-calf-raise","name":"Standing calf raise","sets":3,"reps":"15-20","rest":45,"pair":null},{"id":"cable-crunch","name":"Cable crunch","sets":3,"reps":"12-15","rest":45,"pair":null}]}},"modes":{}}'::jsonb)
on conflict (id, version) do nothing;
