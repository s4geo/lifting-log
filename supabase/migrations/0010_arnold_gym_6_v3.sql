-- arnold-gym-6 version 3 (corrected 22 Dec; replaces the 21 Dec draft)
insert into exercises (id, name) values
  ('incline-barbell-press', 'Incline dumbbell press'),
  ('wide-grip-pulldown', 'Wide-grip pull-up / pulldown'),
  ('weighted-dips', 'Weighted dips'),
  ('barbell-row', 'Barbell row'),
  ('smith-wide-press', 'Wide-grip Smith press'),
  ('seated-cable-row', 'Seated cable row'),
  ('cable-fly', 'Cable fly'),
  ('straight-arm-pulldown', 'Straight-arm pulldown'),
  ('arnold-press', 'Arnold press'),
  ('face-pull', 'Face pull'),
  ('lateral-raise', 'Lateral raise'),
  ('rear-delt-fly', 'Rear delt fly'),
  ('cable-curl', 'Standing cable curl'),
  ('skull-crusher', 'Skull crusher, overhead reach'),
  ('incline-db-curl', 'Incline dumbbell curl'),
  ('overhead-cable-ext', 'Overhead cable extension'),
  ('back-squat', 'Hack squat'),
  ('romanian-deadlift', 'Romanian deadlift'),
  ('leg-press', 'Leg press'),
  ('lying-leg-curl', 'Seated leg curl'),
  ('leg-extension', 'Leg extension'),
  ('standing-calf-raise', 'Standing calf raise'),
  ('ab-curl-centre', 'Ab curl — centre'),
  ('ab-curl-side', 'Ab curl — each side'),
  ('flat-db-press', 'Flat dumbbell press'),
  ('chest-supported-row', 'Chest-supported row'),
  ('incline-db-fly', 'Incline dumbbell fly'),
  ('single-arm-pulldown', 'Single-arm lat pulldown'),
  ('db-pullover', 'Dumbbell pullover'),
  ('flat-db-fly', 'Flat dumbbell fly'),
  ('cable-crunch', 'Cable crunch'),
  ('seated-db-press', 'Seated dumbbell press'),
  ('ez-curl', 'EZ-bar preacher curl'),
  ('cable-upright-row', 'Cable upright row'),
  ('triceps-pushdown', 'Triceps pushdown'),
  ('cross-body-hammer-curl', 'Cross-body hammer curl'),
  ('hip-thrust', 'Barbell hip thrust'),
  ('bulgarian-split-squat', 'Bulgarian split squat'),
  ('seated-calf-raise', 'Seated calf raise')
on conflict (id) do update set name = excluded.name;

insert into programs (id, version, name, definition) values
  ('arnold-gym-6', 3, 'Arnold double split, six day', '{"id":"arnold-gym-6","version":3,"name":"Arnold double split, six day","blocks":9,"slots":[{"kind":"lift","key":"A"},{"kind":"lift","key":"B"},{"kind":"lift","key":"C"},{"kind":"lift","key":"D"},{"kind":"lift","key":"E"},{"kind":"lift","key":"F"}],"phases":[{"id":"base","name":"Base","color":"#2F6BB0","kg":"20","from":0,"to":17,"note":"Straight sets, no intensity tricks. Hit the top of every rep range on every set before you add load."},{"id":"load","name":"Load","color":"#E5A912","kg":"15","from":18,"to":35,"note":"Opening lifts go heavier for fewer reps. Drop sets come in on one nominated move per session."},{"id":"peak","name":"Peak","color":"#C93A2B","kg":"25","from":36,"to":53,"note":"Reps back up, drop sets stay. You should finish this ready for a week off."}],"tech":{"drop":{"label":"Drop set","when":"Last set","steps":["Strip 25-30%, straight back in. Blocks 6+: two drops."]}},"sessions":{"A":{"letter":"A","title":"Chest + Back","sub":"Heavy, every move paired","ex":[{"id":"incline-barbell-press","name":"Incline dumbbell press","sets":5,"reps":"8-12","rest":60,"pair":1,"loadReps":"6-10"},{"id":"wide-grip-pulldown","name":"Wide-grip pull-up / pulldown","sets":4,"reps":"8-14","rest":60,"pair":1},{"id":"weighted-dips","name":"Weighted dips","sets":4,"reps":"8-12","rest":60,"pair":2},{"id":"barbell-row","name":"Barbell row","sets":4,"reps":"8-10","rest":60,"pair":2},{"id":"smith-wide-press","name":"Wide-grip Smith press","sets":3,"reps":"10-16","rest":60,"pair":3},{"id":"seated-cable-row","name":"Seated cable row","sets":3,"reps":"10-15","rest":60,"pair":3},{"id":"cable-fly","name":"Cable fly","sets":4,"reps":"12-20","rest":60,"pair":4,"tech":"drop"},{"id":"straight-arm-pulldown","name":"Straight-arm pulldown","sets":3,"reps":"12-20","rest":60,"pair":4}]},"B":{"letter":"B","title":"Shoulders + Arms","sub":"Heavy, delts first","ex":[{"id":"arnold-press","name":"Arnold press","sets":5,"reps":"8-14","rest":60,"pair":1,"loadReps":"6-10"},{"id":"face-pull","name":"Face pull","sets":4,"reps":"15-25","rest":60,"pair":1},{"id":"lateral-raise","name":"Lateral raise","sets":5,"reps":"12-20","rest":60,"pair":2,"tech":"drop"},{"id":"rear-delt-fly","name":"Rear delt fly","sets":4,"reps":"12-20","rest":60,"pair":2},{"id":"cable-curl","name":"Standing cable curl","sets":4,"reps":"10-16","rest":60,"pair":3},{"id":"skull-crusher","name":"Skull crusher, overhead reach","sets":4,"reps":"8-14","rest":60,"pair":3},{"id":"incline-db-curl","name":"Incline dumbbell curl","sets":4,"reps":"10-18","rest":60,"pair":4},{"id":"overhead-cable-ext","name":"Overhead cable extension","sets":4,"reps":"12-20","rest":60,"pair":4}]},"C":{"letter":"C","title":"Legs","sub":"Heavy, squat first","ex":[{"id":"back-squat","name":"Hack squat","sets":5,"reps":"6-10","rest":120,"pair":null,"loadReps":"5-8"},{"id":"romanian-deadlift","name":"Romanian deadlift","sets":4,"reps":"8-12","rest":120,"pair":null},{"id":"leg-press","name":"Leg press","sets":4,"reps":"12-18","rest":120,"pair":null},{"id":"lying-leg-curl","name":"Seated leg curl","sets":3,"reps":"12-20","rest":60,"pair":2},{"id":"leg-extension","name":"Leg extension","sets":4,"reps":"15-25","rest":60,"pair":2,"tech":"drop"},{"id":"standing-calf-raise","name":"Standing calf raise","sets":4,"reps":"15-25","rest":60,"pair":null},{"id":"cable-curl","name":"Standing cable curl","sets":3,"reps":"10-16","rest":60,"pair":8},{"id":"overhead-cable-ext","name":"Overhead cable extension","sets":3,"reps":"12-20","rest":60,"pair":8},{"id":"ab-curl-centre","name":"Ab curl — centre","sets":3,"reps":"30+","rest":60,"pair":9},{"id":"ab-curl-side","name":"Ab curl — each side","sets":3,"reps":"15+ / side","rest":60,"pair":9}]},"D":{"letter":"D","title":"Chest + Back","sub":"Volume, new angles","ex":[{"id":"flat-db-press","name":"Flat dumbbell press","sets":5,"reps":"10-16","rest":60,"pair":1,"loadReps":"8-12"},{"id":"chest-supported-row","name":"Chest-supported row","sets":4,"reps":"10-12","rest":60,"pair":1},{"id":"incline-db-fly","name":"Incline dumbbell fly","sets":3,"reps":"12-20","rest":60,"pair":2},{"id":"single-arm-pulldown","name":"Single-arm lat pulldown","sets":3,"reps":"10-16 / side","rest":60,"pair":2},{"id":"db-pullover","name":"Dumbbell pullover","sets":3,"reps":"12-15","rest":60,"pair":3},{"id":"face-pull","name":"Face pull","sets":3,"reps":"15-25","rest":60,"pair":3},{"id":"flat-db-fly","name":"Flat dumbbell fly","sets":4,"reps":"12-20","rest":60,"pair":4,"tech":"drop"},{"id":"seated-cable-row","name":"Seated cable row","sets":3,"reps":"10-15","rest":60,"pair":4},{"id":"cable-crunch","name":"Cable crunch","sets":3,"reps":"12-15","rest":60,"pair":null}]},"E":{"letter":"E","title":"Shoulders + Arms","sub":"Volume, higher reps","ex":[{"id":"seated-db-press","name":"Seated dumbbell press","sets":4,"reps":"8-15","rest":60,"pair":1,"loadReps":"8-12"},{"id":"ez-curl","name":"EZ-bar preacher curl","sets":3,"reps":"10-16","rest":60,"pair":1},{"id":"cable-upright-row","name":"Cable upright row","sets":4,"reps":"12-20","rest":60,"pair":2},{"id":"triceps-pushdown","name":"Triceps pushdown","sets":3,"reps":"12-20","rest":60,"pair":2},{"id":"lateral-raise","name":"Lateral raise","sets":5,"reps":"12-20","rest":60,"pair":3,"tech":"drop"},{"id":"rear-delt-fly","name":"Rear delt fly","sets":4,"reps":"12-20","rest":60,"pair":3},{"id":"cross-body-hammer-curl","name":"Cross-body hammer curl","sets":4,"reps":"10-18","rest":60,"pair":4},{"id":"overhead-cable-ext","name":"Overhead cable extension","sets":4,"reps":"12-20","rest":60,"pair":4}]},"F":{"letter":"F","title":"Legs","sub":"Volume, posterior emphasis","ex":[{"id":"leg-press","name":"Leg press","sets":5,"reps":"12-18","rest":120,"pair":null},{"id":"hip-thrust","name":"Barbell hip thrust","sets":4,"reps":"8-14","rest":60,"pair":1},{"id":"bulgarian-split-squat","name":"Bulgarian split squat","sets":3,"reps":"10-16 / side","rest":60,"pair":1},{"id":"lying-leg-curl","name":"Seated leg curl","sets":5,"reps":"12-20","rest":60,"pair":2,"tech":"drop"},{"id":"leg-extension","name":"Leg extension","sets":4,"reps":"15-25","rest":60,"pair":2},{"id":"seated-calf-raise","name":"Seated calf raise","sets":4,"reps":"15-25","rest":60,"pair":null},{"id":"cable-curl","name":"Standing cable curl","sets":3,"reps":"10-16","rest":60,"pair":8},{"id":"overhead-cable-ext","name":"Overhead cable extension","sets":3,"reps":"12-20","rest":60,"pair":8},{"id":"ab-curl-centre","name":"Ab curl — centre","sets":3,"reps":"30+","rest":60,"pair":9},{"id":"ab-curl-side","name":"Ab curl — each side","sets":3,"reps":"15+ / side","rest":60,"pair":9}]}},"modes":{}}'::jsonb)
on conflict (id, version) do update set name = excluded.name, definition = excluded.definition;

insert into schema_migrations (version) values ('0010_arnold_gym_6_v3') on conflict do nothing;
