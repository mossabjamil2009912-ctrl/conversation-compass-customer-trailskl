# Clean application repository
- [ ] Create a separate private clean repository; preserve the original backup.
- [ ] Include runtime source, media references, tests and setup requirements; exclude historical customer exports and duplicate archives.
- [ ] Verify remote file hashes and explain separate data/service setup.
- [ ] Decide whether to embed all media bytes (waiting for owner; measured pointer media total ~1.1 GB).

# Private GitHub handoff
- [x] Save all current tracked source, existing data snapshots/storage mirrors and sanitized current n8n workflows in the approved new private repository.
- [x] Add import instructions that request secure secret cards and connector authorization in the destination account; do not promise automatic authorization.
- [x] Verify remote source manifest after upload: 1990 source files matched Git blob hashes byte-for-byte, plus transfer manifest; new repository privacy verified as private.
- [x] Verify the preserved application: 142 test files / 877 tests passed; archive structure and token checks passed.
- [x] Explain the export navigation after Manage: Settings → Export data → Database Export → Start export.
- [x] Add the owner-supplied full database export to the private repository only; PostgreSQL archive index verified (39 public table-data entries and auth.users), Git blob hash matched the original 846020-byte file. Snapshot: 2026-12-16 04:51:07 UTC; no restore or live database changes.
- [ ] Add current storage downloads (waiting for the owner to download the private buckets through Lovable Cloud; database export excludes file contents and existing mirrors are not current full backups).

# WhatsApp writing forms
- [x] Prepare dynamic writing forms and bind submitted answers to the existing customer quote session.
- [x] Verify 35 focused tests, generated node syntax, repeatable generation and a fresh live workflow diff: only the three intended nodes change; existing connections and credentials remain intact.
- [ ] Publish and validate the Flow in Meta, configure its real Flow ID, then apply the adapter to a fresh active n8n export (waiting on Meta account access / published Flow ID).
- [ ] Verify actual form opening and delivery on an authorized WhatsApp phone after activation.

# Import requested latest version
- [x] Select b623c334 at 851fb414 and retain the latest data snapshot.
- [x] Copy latest application code without source secrets or repository metadata.
- [x] Transfer source media into this project.
- [x] Reconcile monitoring schema.
- [x] Import 2729 filtered records as the user-approved saved data migration.
- [x] Import the approved December 15 CSV archive as an insert-only saved migration; all 7603 source keys covered and pre-existing rows preserved.
- [x] Verify imported station reading in the running app; corrected counts are 2320 messages / 81 customers / 5 orders; all 811 tests pass.
- [ ] Restore 169 private storage files (blocked: available upload tool requires public access; keep private files private).
- [x] Verify typecheck, 808 tests, home/station/NOC screens, admin login and Cloud note write.
- [ ] Verify external provider readings and messages (credentials saved previously; GitHub and n8n reconnected in the new workspace, provider runtime checks still pending).
- [x] Reconnect GitHub API after workspace move and verify repository access.

# Quote-path controls
- [x] Hidden customer pages advance using the enabled visible choice, including inverter/battery choices and Back (browser verified with local response-only settings).
- [x] Grounding is included automatically without a toggle in customer and user paths; updated optional labels and preserved existing eligibility.
- [x] Verified 819 tests, customer inverter/battery skip and Back/revisit in the browser; grounding normalization tested for both wizard modes.

# Night-energy voltage limit
- [x] Added editable total-night kWh limit and commercial night choice before voltage; browser verified 45 boundary, automatic HV skip, Back and changed limit. Bot parity and hourly sums tested; 825 tests passed.

# Assistant catalog/specification requests
- [x] Separated file requests from textual specifications; corrected HiTHIUM datasheet classification. Verified HiTHIUM PDF download, Suntech file card and live textual specifications in preview; 832 tests passed.

# Quote display and close control
- [x] Hid the kWh tariff in both wizard paths without changing calculations; mobile browser verified close and reopen in customer/user paths with mocked saves; 28 related tests passed.

# Exact assistant product answers
- [x] Return live item-list specifications as text; support model follow-ups and all file-request phrasings.
- [x] Match Hithium 16 to MaxPower 16; browser verified downloadable PDF, live Solis 50 specs after model selection, and a subsequent catalog request. All 842 tests passed.

# Unified customer / bot quote engine
- [x] Extract shared quote calculations and one deterministic step engine.
- [x] Connect customer wizard and authenticated bot-step API to the same engine and current visibility.
- [x] Adapt the existing n8n quote branch, preserving other services and durable session state.
- [x] Verify paths, hidden defaults, Back, voltage, grounding and WhatsApp transport; authenticated live API reached results; mobile customer path and signed bot continuation reached the same quote/study/purchase buttons and Back without test writes.

- [x] Reconnect GitHub API and n8n after workspace moves; save/select the encrypted n8n Header Auth credential; prepare updated workflow. Keep the active bot unchanged: n8n PUT publishes immediately, so application of this prepared update awaits app publication.
- [x] Save a sanitized copy of the original active 66-node bot in `n8n/backups/` before deployment.
- [x] Save the same sanitized legacy backup in the latest GitHub repository, `conversation-compass-customer-trails-7e2f3471`, as requested; GitHub confirmed creation.
- [x] Apply the shared adapter to the active n8n bot after the published endpoint works: published authenticated POST returned 200; fresh live export updated with the encrypted credential; active version verified with 69 nodes and all unrelated services preserved.
- [x] Verify published customer questions/options against the bot API at 45 kWh total night energy and above it, including result actions and restart; all 27 focused tests passed and the active adapter matches the tested code. Legacy backup remains identical in the project and latest GitHub repository.
- [ ] Verify actual WhatsApp delivery through the updated workflow (waiting for a real user message; no customer test messages sent).
- [x] Browser compared every displayed question and option against the authenticated bot API in preview, including the 45 kWh night boundary and automatic HV skip above it; all result buttons and restart matched. 27 focused engine/API/adapter tests passed.

- [x] Final verification: 141 test files / 869 tests passed; build OK; signed continuation, result actions and Back browser verified.
