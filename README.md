# Estatix Office app – master folder

Live app: https://app.estatix.io (Netlify project **stellular-cendol-5756f8**, deployed by drag-and-drop)
Database: Supabase project **qbzdoacuvtowbgowilln** (account estatixpc@gmail.com) – all data, rules, alerts and reports live there.

## Folders
- `deploys/` – every version of the app as a ready-to-upload zip, newest name = newest date.
  - `2026-12-02_live_6b0fbf9_original.zip` – the version that was live until 11 Dec 2026 (backup; re-upload this to roll back).
  - `2026-12-11_performance-cards.zip` – adds Total bookings / Cancelled / Agreement pending cards on My performance, Total booked + Cancelled columns on Team performance, and "Your bookings" alerts open My performance.
- `live/` – the unzipped files of the newest deploy (what is on app.estatix.io).

## How to deploy
Netlify → stellular-cendol-5756f8 → Deploys → drag the newest zip from `deploys/` onto the drop area.
To roll back, drag the previous zip.

## Important
- The original source code (React/TypeScript) was lost on 10 Dec 2026. The app is now edited directly in the compiled file `live/assets/index-*.js`. Always keep every zip here; never delete old ones.
- Do not deploy only some files – a Netlify drag-and-drop replaces the whole site.
