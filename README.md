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

## 2026-12-15 — invoice design
- Tax invoice print page redesigned: Estatix logo on a deep-teal header, gold accent, shaded Bill-to / Unit / Bank boxes, teal total bar, branded footer.
- Landowner bills stay plain (no Estatix branding) because they are issued in the landowner's name.
- Bundle: assets/index-Inv1512.js. Zip: deploys/2026-12-15_invoice-design.zip

## 2026-12-16 — weekly Pune news
- New "Pune news" page in the office app (menu + /news route + notification link `news`). Bundle: assets/index-News1612.js. Zip: deploys/2026-12-16_news-page.zip
- Articles live in Supabase table `news_articles` (public read of published rows). Published via `publish_news_article(...)`, which also notifies all admin/staff (event `weekly_news`).
- Public page for estatix.io is in website-news/index.html → goes at /news/index.html in the estatix.io deploy.
- A scheduled task writes and publishes one article every Monday morning.

## 2026-12-18 — lead stages, sources and stage reminders
- Stages: new → contacted → visit_scheduled → site_visit (Visited) → revisit_scheduled → negotiation (Hot) → won (Booked) / lost (with lost_reason). Auto-moves via trigger `lead_stage`.
- New sources: Hoarding, Digital campaign (+ `source_detail`). Staff can correct the source until the first visit; Walk-in / Channel Partner stay admin-only (`lock_lead_attribution`).
- Enquiry form: source detail field; "Site visit planned for" when the client hasn't visited. `record_enquiry` has p_source_detail, p_planned_visit.
- Reminders: `run_lead_stage_alerts()` in run_scheduler — visit today/tomorrow, visit missed, visited-not-called-back, contacted-no-visit, hot lead idle, Monday no-next-step + admin pipeline digest.
- Bundle: assets/index-Stage1812.js. Zip: deploys/2026-12-18_lead-stages.zip

## 2026-12-19 — lead IDs and flat history
- Every lead has a permanent `lead_no` (L-00001…, by creation date; sequence `lead_no_seq`, trigger `lead_number`, cannot be edited).
- Bookings (`hakke_units`) carry `lead_id` / `lead_no` (auto-linked by client name on insert, or from leads.unit_id) and `unit_history` ("Cancelled: L-… → Booked: L-…").
- Alert `unit_rebooked` to admins when a cancelled flat is booked again. Enquiry form shows the Lead ID after saving.
- Bundle: assets/index-Lead1912.js (includes the 18 Dec lead-stages changes). Zip: deploys/2026-12-19_lead-ids-and-stages.zip

## 2026-12-19 (2) — personal alerts for staff
- `notify_employee` now starts every staff alert with their name ("Akshata, visit today: …").
- `unit_rebooked` also goes to the employee handling the new booking.
- New on-screen pop-up for staff (component MyPop, mounted in the header bell): "Good morning, Akshata 👋 – N things need you today", lists today's unread reminders; Later / Got it.
- Bundle: assets/index-Pop1912.js (includes lead stages + lead IDs). Zip: deploys/2026-12-19_staff-popup.zip

## 2026-12-20 – private Finance section (deploys/2026-12-20_finance.zip)
- New static page `/finance` (finance/index.html, app.js, core.js) inside the same deploy; same Supabase login.
- Bundle `index-Fin2012.js` = `index-Pop1912.js` + a "Finance" menu item shown only when `has_finance_access()` is true, and a `/finance` route that opens the page.
- Needs the finance migration (allowlist, RLS, private bucket) run first; the SQL is kept privately, not in this repo.
