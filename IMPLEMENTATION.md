# தாய்மடி — implementation and handoff

## Latest scoped upgrade
The six requested workflow changes are implemented in code and additive Cloud migrations. See `REQUESTED_CHANGES.md` for the current feature/API inventory, permission setup and test status. Earlier foundation limitations below describe the previous delivery and are superseded for symptoms, private care chat, medication schedules, week-by-week education, selected-patient profiles, broadcasts and consented admin record previews. Existing banner and legacy modules remain intact. Browser end-to-end verification and qualified clinical review are still pending.

## Status
A new application was authorized because no existing repository was available. No previous accounts, medical documents or working legacy modules were imported. The original supplied banner URL is preserved independently of the replacement mother illustration. The full historical PDF specification is NOT completely implemented: the delivered foundation prioritizes the seven-parameter shared simulation, exact report snapshots, cloud accounts and consent-led management.

## Implemented routes
- Public: `/`, `/demo` and its workspace sections, `/contact`.
- Authentication: `/login/mom`, `/login/doctor`, `/login/admin`; corresponding `/register/:role`; `/forgot-password`, `/auth/recovery`.
- Protected: `/app/:role` and role-appropriate `live`, `records`, `team`, `appointments`, `profile`, `notifications`, `journey`, `accounts`, `activity`, `settings`.
- Mothers have medical uploads, appointments, accepted-care consent, profile and notifications. Doctors have authorized patients, private original document reviews and appointment responses. Administrators have operational accounts, consent-required allocation, shared demo settings, report metadata and audit activity.

## Cloud schema
Executed additive migrations created `care_accounts`, `care_details`, `care_invitations`, `care_assignments`, `care_appointments`, `care_documents`, `care_demo_reports`, `care_notifications`, `care_audit`, `care_demo_settings`. Existing `user_profiles` was retained. RLS is enabled on every new table. Client writes to privileged workflow tables are denied; validated security-definer functions enforce authorization. An active assignment unique index restricts one doctor per mother. A doctor-slot partial unique index rejects competing active appointment requests. Private storage bucket `care-records` has owner upload/delete and assigned authorized clinician read policies. Files are accessed through short-lived signed URLs. Report snapshots are in a dedicated DEMO table, not a patient sensor-history table.

## Account verification and first administrator
Registration uses email OTP (4 digits), then a password (minimum 6 characters), then confirmed profile persistence. Doctor and admin requests stay pending. Public selection never grants approved admin privileges. Verify all professional credentials outside the application before approval.
For the FIRST admin only: register an admin request, verify the email, then use the authenticated project-owner Cloud → Data UI → `care_accounts` to confirm the intended account and set its status to `approved`. Do NOT change the role of an arbitrary public account or share administrator credentials. Future approvals can be performed by this authorized administrator. There is no embedded admin password and no public privileged demo login.

## Simulation contract
The cloud stores a shared demo epoch, interval, pause tick and illustrative display bounds. One module-level store derives deterministic samples from that clock. All seven metrics share one tick/timestamp; polling reads shared controls every 3 seconds. Rendering continues across route navigation. All devices calculate the same values for the same shared time bucket; network latency/clock differences can cause a short boundary discrepancy and this is not a clinical synchronization guarantee. Local Pause freezes ONLY the current browser, persists only synthetic readings in sessionStorage, and is clearly labelled. Admin controls operate on the shared clock. No patient content is stored in localStorage; only interface language is persisted there. Demo settings and reports persist in Cloud.
No physical sensor integration exists. Baby Vibration is synthetic activity, not fetal heart rate or measured movement. Visual demo bounds do not trigger clinical alerts. Card charts use deterministic history; the line series is not randomized per component.

## Report contract
Clicking Preview takes a deep clone of the currently displayed central store. The frozen DEMO readings remain identical for Print and Download. In the latest scoped upgrade, each Preview/Print/Download also performs an uncached Cloud read of actual symptom check-ins and the original-document index for the stated reporting period, updating the visible report before export. Symptom answers are not stored in the demo snapshot dataset. A mother's cloud demo-history save can fail without hiding the already generated preview; the UI explicitly reports that failure. Dates filter original uploaded records. Original files are indexed, not appended. Missing profile/clinical fields show unavailable, never invented patient details. The report banner references the exact original URL supplied in the brief. PDF generation rasterizes each report section to preserve Tamil glyph shaping and paginates A4. Long sections may split; check actual exports for page breaks. PDFs are image-based, not searchable/accessibility-tagged PDFs.

## Environment variable names
`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` are injected by OnSpace Cloud. No additional secrets are required for delivered workflows. The service-role key must never be placed in client environment variables. Email provider delivery depends on backend email configuration.

## Tests and verification
SQL migrations returned success. No browser automation, terminal/build tool or external device testing was available in this session. Do not treat visual, auth, cross-device or security acceptance checks as verified. `src/lib/simulation.test.ts` exports dependency-free browser checks for deterministic seven readings, common timestamps, frozen snapshot isolation, paused/stopped behavior and exact banner reference preservation; checks were NOT executed. In the Vite development page's browser console, run `import('/src/lib/simulation.test.ts').then(module => console.table(module.runSimulationChecks()))`. This is an explicit check function, not a test-framework suite, and it does not run automatically. Run `npm run build` in a downloaded repository. Because package.json is platform-managed, dependencies may be installed automatically by OnSpace; ensure @supabase/supabase-js, sonner, recharts, react-hook-form, zod, @hookform/resolvers, html2canvas and jspdf exist in an external checkout. No additional test-framework dependency is required.

Before owner approval:
1. Register a mother, confirm OTP and verify saved cloud details after refresh and a second-device login.
2. Register pending doctor/admin accounts; verify no privileged route or direct API access before approval.
3. Test A mother cannot select B's documents; unassigned and suspended doctors cannot obtain signed file access.
4. Verify first admin bootstrap, doctor approval, directory consent, invitations, acceptance/decline and revocation.
5. Book same doctor/hour concurrently; ensure one conflict is rejected. Test reschedules, cancellation and in-app updates.
6. Compare demo dashboard and Live Monitoring values at a common tick, navigate, reload, pause/resume and admin reset.
7. Capture a report while running/paused/stopped; compare all seven values and timestamp, wait for new ticks, then print/download and ensure exports stay frozen.
8. Check private uploads, invalid MIME/size, server failure, original-file preservation, doctor dated reviews and report date ranges.
9. Check mobile/tablet/desktop navigation, native Tamil shaping, keyboard controls, reduced motion, chart controls and PDF page breaks.
10. Test email reset redirect configuration, invalid passwords/codes, session expiry, network failure and cloud write failures.

## Known gaps relative to the full supplied PDF
- Full six-language translation is NOT delivered: navigation and selected headings support six native-script languages; remaining workflow, validation and clinical text is English. No patient-entered documents or notes are translated. Clinical translation requires human review.
- Daily symptom assessments, clinician-governed red flags, real measurement history/manual entries, medication reminders, actual AI/OCR/chat, SOS event dispatch, family sharing, device credential/MQTT/Bluetooth ingestion and backup automation remain unimplemented. No placeholder navigation pretends these integrations work.
- Pregnancy Journey offers a 1–40 selector and external NHS resources, not a clinically reviewed per-week guide or saved checklist. Source URLs are newly configured official NHS links because no prior source repository was available.
- Contact numbers are supplied content, NOT independently reverified government information; the page explicitly states this. Regional service rules and a controlled emergency-number update workflow remain required.
- Admin notifications now includes transactional all-role IN-APP broadcasts with preview, confirmation and per-inbox deduplication. No external notification provider is configured.
- Lists are capped at 200 rows and currently client-filtered; server pagination and concurrent profile edit version checks remain follow-up work.
- Record access/export/download audit coverage is incomplete; core consent, admin account, appointment, settings and doctor-review changes are audited. Privacy/legal notices, consent revocation UX, data retention and clinical/regulatory reviews are required before healthcare use.
- No production deployment was performed or approved. No guarantee of emergency response, clinical accuracy or regulatory certification is claimed.

## Preview and Vercel deployment
1. Validate OnSpace Preview with the checklist above. Do not publish production until the owner approves.
2. Export/download the project or connect GitHub. Install dependencies and run tests and production build.
3. In Vercel import the repository, use Vite preset, build command `npm run build`, output `dist`, and configure the two VITE variables using project-specific public values.
4. Add SPA rewrites in Vercel settings or a vercel.json file: rewrite non-asset application routes to `/index.html`.
5. Configure the production site URL and recovery redirect allowlist in Cloud Auth Settings, including the custom domain `/auth/recovery` route. Verify email delivery from the deployed domain.
6. Test a Vercel Preview deployment first; check protected routes and direct API/storage permissions. Promote to production only after explicit approval and required privacy/clinical reviews.
