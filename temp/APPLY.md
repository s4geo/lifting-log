# Apply this set

## 1. Files — copy over the top of your repo

    src/programs/arnoldgym6.js      replaced — now version 2
    src/programs/arnoldgym6.v1.js   NEW — frozen v1, keeps old sessions readable
    src/programs/arniejunior.js     NEW — Arnie Junior
    src/programs/index.js           replaced — registry
    src/progression.js              replaced — stall fix + 2 kg dumbbell grid

`index.js` imports `arnold6.js`, `arnold6.v1.js` and `template.js`. If any of
those isn't in your repo, delete its import line and its entry in PROGRAMS.

    git add -A && git commit -m "arnold-gym-6 v2, arnie junior, progression fixes" && git push

## 2. Supabase — SQL Editor, in order

    supabase/migrations/0007_arnold_gym_6_v2.sql
    supabase/migrations/0008_arnie_junior.sql

Check: `select id, version from programs order by id, version;`

## 3. Your phone, after the Cloudflare rebuild

Cycles -> **Update to v2** on arnie_gym_1.

Logged sessions stay on v1. Only the sessions ahead of you move.

Optional: restore `lifting-backup-updated.json` instead, which also clears 5
empty placeholder sessions. Deploy first either way, or the app won't find the
v2 definition.

## 4. Your son's phone

Open the same URL in **Safari** -> Share -> Add to Home Screen -> open from the
icon -> **do not sign in**. Cycles -> start **Arnie Junior** -> Abandon the
auto-created arnold_6day_1 cycle.

Download a backup file every few weeks. Without sign-in that file is the only
copy off the phone.
