# Legacy WhatsApp bot backup

`actes-whatsapp-bot-legacy-2026-12-16.json` is the active workflow retrieved immediately before deploying the shared customer-path adapter. It contains the original 66 nodes and connections, without the Customer Step API branch.

Embedded tokens are redacted. Customer conversation state, execution data and the duplicate active-version snapshot are intentionally excluded. Credential references are identifiers only, not credential values.

To restore, import the JSON into n8n, select the existing WhatsApp credentials and replace redacted authentication values using securely stored credentials. Review the workflow before publishing it. Never commit a credential-bearing export.

The shared version is generated with `scripts/sync-customer-bot.mjs`; apply it to a fresh live export so unrelated services and their existing credentials remain intact. Publish and verify `/api/public/bot-step` before updating an active workflow.