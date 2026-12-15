# Embedded viewer reliability
- [x] Connect GitHub API in the new workspace; old connection IDs are invalid.
- [x] Connect n8n in the new workspace.
- [x] Carry verified quote-user sessions without third-party cookies; keep admin and quote ownership protection.
- [x] Bypass and remove only app query snapshots in embedded/bypass mode.
- [x] Update viewer iframe permission hints in its GitHub repository; verified commit cd10d60.
- [x] Run permission/cache tests (48 passed) and exercise commercial sizing inside an iframe with cookies blocked (86,000 kWh/month; Solis options visible on desktop/mobile).
- [x] Refresh the data backup and commit the application changes.
- [x] Reconnect GitHub API and n8n in the new workspace
- [x] Reconnect GitHub API and n8n in the new workspace (again)
- [x] Search official datasheets for remaining empty battery/inverter facets
- [x] Export full data snapshot to data/backup and commit
- [x] Shorten the system-file SMS link automatically and verify one-segment delivery payloads.
- [x] Diagnose slow opening of the reported study link: measured 0.20s shortener, 0.61s app redirect, and 0.76s download for a 2.21 MB PDF; customer-side delay not reproduced.
- [x] Reconnect GitHub API after the latest workspace move; verified account access (HTTP 200).
- [x] Reconnect n8n after the latest workspace move; verified workflow access (HTTP 200).
- [x] Check ready-file access across the system button, SMS preparation/upload/send, shortener, app redirect, PDF viewer, and PDF merge helper: ready files are reused, not rebuilt on SMS-link opening; no background job or database function builds the file on opening.
- [x] Verify the published `/s/<code>` redirect on the separate `acte.lovable.app` project without changing this project's URL; real file `znmv6xz2` returns the system-file page (HTTP 200).
- [x] Switch SMS links to the separate redirector and shorten the wording to fit 70 characters (69 total); send only after upload.
- [x] Reconnect GitHub API in the new workspace; verified account access (HTTP 200) and the backup repository's main branch (HTTP 200).
- [x] Reconnect n8n in the new workspace; verified workflow listing (HTTP 200), the app's n8n server address matches the connected instance, and the webhook endpoints respond (no real message sent).

- [x] Send study SMS link only after the system PDF is verified ready
- [x] Short link opens the file directly with a top download button
- [x] Restore existing engineer registration before saving local drafts; verified existing data and create → edit → save → fresh-browser return (one row, temporary row removed).
- [x] Rule audit: returning with the same phone restores the existing pending self-registration and saves changes to that row. Read phone entry, draft restoration, project/service editors, submit, success-screen edit, re-entry, joinLoad/joinSave/saveRow, private adder and dashboard shared form; no other registration restore path or background/database restore function exists. Kept existing permissions and settled records unchanged.

- [x] Reconnect GitHub API in the new workspace (verified HTTP 200)
- [x] Reconnect n8n in the new workspace (verified HTTP 200)
- [x] Customer link /customer with visibility control (code 123), formal studies message, bot phone token (hide/show verified)
- [x] Link GitHub API after the latest workspace move.
- [x] Link n8n after the latest workspace move.
- [x] Reorganize CRM into sales, service/support and system administrator; move customer visibility settings to administrator, remove reports, keep maintenance empty; verified live login, CRM data and settings save/reload.
- [x] Re-link GitHub API and n8n after the workspace move; verified account profile (HTTP 200) and workflow listing (HTTP 200).

- [x] Replace the CRM engineer platform with an approved-engineer portal, registration requests, and compact join/add links; verified live profiles, pending lists, return, copy, registration/add entry and mobile/desktop layouts; 15 tests passed.
- [x] Assistant small window + one matching catalog (open/zoom inside, download)
- [x] Re-linked GitHub and n8n after workspace move (Dec 3)

- [x] Put user path as a first-screen entry above system administrator; remove the login heading and forget-device button
- [x] Make the existing GitHub backup repository private and verify its existing database snapshot and stored files.
- [x] Save the latest application code to the private backup repository.
- [x] Retain and verify the existing complete database snapshot and stored-file backup in the private repository, as requested; no new live database export.
