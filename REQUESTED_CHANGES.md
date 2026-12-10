# தாய்மடி — six requested change areas

## Scope and preserved functionality
This update reuses the existing authentication, care_accounts, assignments, appointments, notifications, private care-records storage, report generator and semantic UI styles. No existing records or files were deleted or migrated into duplicate patient accounts. Public pages, branding, the seven-parameter central simulation, legacy doctor invitations/allocation, appointments and original-document reviews remain. The exact original PDF banner URL, image styling and banner placement are unchanged. No unrelated product features were added.

## 1. Actual daily symptom check-ins and live PDF data
- Mother route: `/app/mom/checkins`; 21 stable, server-controlled symptom questions. Applicable questions may be answered Yes/No/Not applicable; unanswered questions are omitted. Optional severity and notes are stored as selected. Baby movement questions are explicitly optional when not applicable.
- Every submission has a distinct request ID, mother ID, timestamp, known pregnancy week, canonical question text/ID and actual answer. Retrying the same request does not create a duplicate. New check-ins are append-only through the app.
- A prominent care-contact instruction appears immediately for selected concerning symptoms; this is not a diagnosis or emergency-dispatch service. The generic safety note remains visible. The current assigned doctor receives an in-app check-in notification.
- Mother history is newest first with pagination. Doctor patient profile has the same authorized history. PDF output is chronological, prints real questions and actual answers, severity/notes, date/time and week, with small repeated submission context across answer sections.
- `care_report_bundle` performs a fresh database read, not React Query cache. Preview, Print and Download invoke it. Default range is complete saved history since registration through today, explicitly shown; optional date filters use UTC inclusive calendar days.
- Print/Download first update the visible report from the freshly saved records, then export the rendered report. The central demo readings stay frozen from Preview, preserving the original synchronized-demo contract. Empty periods explicitly state that no daily symptom check-ins were recorded.
- Actual symptom records are NOT copied into care_demo_reports. Opening legacy demo report history reloads current saved symptoms for its period. Exports stop if the fresh read fails; stale answers are not exported through these controls.

## 2. Care Team chat
- Integrated into the existing Care Team section; doctor patient profiles have a dedicated chat tab.
- Private assignment conversations are separate from administrator-recipient conversations. Server-side checks enforce approved accounts and current doctor assignment. A mother can view retained history from ended assignments but cannot send into them; a former doctor cannot read or send after revocation.
- Text, server timestamps, unread counts and cloud-saved/read states are supported. Recipient read state applies only to messages actually retrieved for display. Request UUIDs prevent duplicate sends on retry.
- Polling every 2 seconds implements near-real-time updates; this Cloud backend does not support Realtime/WebSockets. No emergency or external delivery guarantee is claimed. Older messages can be paged back in batches of 100.
- History is retained; no automated retention deletion was added because no approved platform retention policy was supplied.

## 3. Pregnancy Journey
- Existing page and original two NHS resource links retained; 40 structured weeks now include pregnancy/baby development, nutrition, gentle activity, rest and possible discomforts.
- A saved due date initializes the current estimated week; otherwise the mother can select any week. Previous/next and current-week controls are provided.
- General NHS-source education, not personalized predictions, diet prescriptions or exercise regimens. Relevant source pages were fetched on 8 December 2026. Qualified maternity-professional review of the summaries is REQUIRED before clinical rollout; approval is not claimed. NHS source review dates and regional applicability require ongoing review.

## 4. Doctor-controlled medication schedule
- Mother route `/app/mom/medications`; doctor editing is in the selected patient profile.
- Catalogue labels only: folic acid, iron/folic acid, calcium, vitamin D. No default medicine, dose or schedule is prescribed.
- Required clinician fields: item, dose, unit, explicit times, frequency every 1–7 days, IANA time zone, start and end/review date, instructions and confirmation. Each edit/active/pause/discontinue publication requires confirmation and an active doctor assignment.
- Server-side validation, schedule versions and immutable version snapshots prevent silent concurrent overwrites. Mothers cannot edit prescriptions; they can self-report taken/skipped/not sure with timestamps.
- Schedule publication creates a real in-app notification. The mother sees the next due time and countdown; doctor views self-reported outcomes.
- Cloud due-time generation uses the stored prescription zone and PostgreSQL time-zone rules, not the phone's current zone. Browser checks every 15 seconds while open/online; in-app overdue events catch up over the past 7 days and remain in the database afterward. DST transitions follow PostgreSQL wall-clock resolution and generate one unique instant per time/version; clinicians should avoid ambiguous transition times where applicable.
- Optional browser notifications require explicit permission and use generic text without medicine names. Closed-browser/background reminders or guaranteed notification delivery are NOT supported. No external provider was configured or fabricated.
- After doctor reassignment, an earlier assignment's schedule remains visible but reminders are withheld until the new doctor reviews/republishes it. Paused/discontinued/expired schedules do not create new reminders. The app does not advise dose changes or catch-up dosing.

## 5. Doctor selected-patient monitoring and overview
- Overview now shows current assigned-patient links without removing legacy dashboard content. Live Monitoring first lists assigned patients.
- Route `/app/doctor/patients/:patientId` has appointments, medical records/report link, private chat, symptoms, medications and monitoring tabs. `care_patient_context` validates the active assignment server-side, and each related RPC/table query has its own access rules.
- No verified per-patient sensor integration or real readings exist in this project. The selected-patient monitoring tab truthfully shows unavailable instead of assigning the global synthetic demo values to that mother. The original shared demo remains separately labelled in existing demo/dashboard areas. Real patient readings require a validated device integration; this is a remaining setup dependency, not a simulated success.

## 6. Administrator chat, broadcasts and records
- Existing Care Team adds explicit mother/doctor recipient selection for separate private admin conversations.
- Admin Notifications adds title/message composition, preview, all-role confirmation and transactional publication. All non-suspended registered roles receive one in-app copy; pending accounts can see their inbox after approval. Publisher/time/status are saved; each user's existing inbox tracks read/unread.
- Broadcast request IDs and user/broadcast unique indexes prevent duplicate inbox copies; retries use original publication content. Email/SMS/push delivery is not claimed.
- Existing Admin Medical Records now has consented original-record search by patient/file and visit-date filters, plus the preserved legacy demo-report metadata index.
- All clinical record access requires BOTH an explicit administrator view grant and the mother's optional admin-record consent. Original files are delivered through `admin-record` with authorization on every request, private binary streaming, no-store headers, no public/signed storage URLs and server audit records. Existing private storage RLS is not loosened for administrators.
- Read-only presentation is default. A separately granted download permission is required for the download action and checked server-side. Editing, deletion and export are not enabled by this update, even though a future export grant field is reserved. Screen capture/browser copying cannot be prevented after authorized viewing.

## Additive database/API changes
New RLS tables:
- care_symptom_questions, care_symptom_checkins
- care_chat_threads, care_chat_messages
- care_med_schedules, care_med_versions, care_med_events
- care_broadcasts, care_admin_record_permissions

Added columns only: care_details.admin_records_consent; care_notifications.message, broadcast_id, reminder_event_id. No existing table/column was dropped. User associations reference existing public.user_profiles. New privileged tables have SELECT policies but no client-side write policies; validated authenticated RPCs perform writes.

RPCs: care_patient_access, care_patient_context, care_submit_checkin, care_checkins_list, care_report_bundle, care_chat_allowed, care_chat_open/list/read/send, care_med_save/bundle/mark, care_publish_broadcast, care_record_consent, care_admin_records_allowed/index, care_admin_document_access. Sensitive mutations, report generation, admin listings and original-file reads/downloads are audited in existing care_audit. Chat bodies and symptom content are not written to browser logs.

Edge Function: `supabase/functions/admin-record/index.ts`, reusable CORS in `supabase/functions/_shared/cors.ts`. Uses existing configured SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY server-side. No new secrets or external services are required. The service-role key never goes into browser code.

## Required owner/permission setup
1. Confirm the `admin-record` Edge Function is deployed in Cloud → Edge Functions. Test an authorized record preview; an unavailable deployment is shown as an error, not success.
2. In Cloud → Data → care_admin_record_permissions, the project owner must create the intended admin's row using its existing user_profiles ID. Set can_view explicitly and optional can_download plus expiry. Public users/admin UI cannot grant these permissions to themselves. Do not grant more than required.
3. Mothers opt in/out under Medical Records. Consent is false for every existing profile until explicitly granted.
4. Have a qualified maternity professional review question wording, safety instructions and all weekly summaries before clinical rollout. Define chat retention governance; current history is retained with access revocation.
5. If actual patient monitoring or closed-app push is required, validated hardware/background notification infrastructure is still needed. This scoped update does not pretend those integrations exist.

## Verification and remaining acceptance tests
Executed: additive SQL migrations returned success. Database checks confirmed all nine new tables have RLS, anonymous patient/chat/admin clinical-record access is false, privileged write/read workflow RPCs deny anon execution and permit authenticated callers subject to internal checks, and duplicate-delivery indexes exist. No patient test data was inserted or modified.

Not executable with the tools in this session: production compilation, browser login flows, mobile layouts, two-device chat, medication due-time runs, PDF rendering and direct role-fixture tests. Do not treat these as passed. Dependency-free `src/lib/workflows.test.ts` provides 40-week completeness, empty-prescription and banner-reference regression checks, plus a read-only unauthorized-patient test accepting a genuine other-patient ID. These functions are provided but not executed. No Vitest dependency was added.

Before release in Preview:
- Submit unique mother answers (including skipped questions, severity and notes); verify Cloud persistence, correct doctor visibility and other-mother/unassigned-doctor denial.
- Generate a dated PDF, submit another check-in on a second device, then Preview/Print/Download again. Verify the new answers, ordered history, correct period, no fabricated empty data and unchanged original banner. Check multipage text and Tamil shaping.
- Test assignment chat both directions, unread/read state, network failures, request retries, pagination, suspended account and immediate reassignment denial.
- Create/edit/pause/discontinue a confirmed clinician schedule; test version conflicts, timezone boundaries, due notifications, countdown, missed/self-reported outcomes and withheld old-assignment reminders.
- Test current-patient links/tabs and direct API denial of unassigned IDs. Verify no global demo readings are presented as actual patient data.
- Publish a previewed broadcast once and retry the same request. Confirm one inbox item per eligible recipient, correct publisher/time and recipient read state.
- Verify admin no-grant/no-consent failures, consented read-only previews, separate download permission, revocation, private file handling and care_audit entries.
- Run the exported project build and checks, verify keyboard/mobile/reduced-motion behavior, then obtain owner approval before production publishing.
