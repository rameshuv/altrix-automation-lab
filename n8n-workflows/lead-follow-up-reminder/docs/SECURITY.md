# Safety, privacy and deployment limitations

## Design boundaries

- Template is inactive with preview default, blank ownerEmail, demo spreadsheet placeholder and no credentials. Preview reads only; it never authorizes a write or send.
- send_test limits eligible IDs to DEMO-FU- and exact source Follow-up demo, and requires editor manual/test execution mode. The configured recipient must be one valid-format address; the viewer is responsible for confirming it belongs to an approved owner. A format check cannot prove ownership.
- send_owner requires the real clock and an approved owner inbox. It is not used for the tutorial. Never send customer replies through this template.
- Internal email contains lead IDs, elapsed hours and UTC timestamps, not customer names/emails/message. The sheet and n8n execution history still hold lead data; restrict access, retention and logging appropriately.
- No credentials are included. Use n8n Credential Manager; do not hardcode access tokens, OAuth secrets, passwords or private IDs in shared exports. Review a fresh export before sharing it.

## Reservation is not exactly-once delivery

Pending is set before sending. Re-reading detects many stale or conflicting claims and is a practical sequential duplicate-suppression mechanism. Google Sheets updates are not atomic compare-and-set locks. Two overlapping executions can both pass eligibility, interleave reservations or send around the recheck. A crash after Gmail accepts an email but before Sheets receives the final update leaves a Pending row. The system cannot guarantee exactly-once delivery across Google Sheets and Gmail.

Operate with one execution at a time. Do not overlap manual runs, scheduled runs or retries. Do not retry Gmail automatically; keep stop-on-error. For high-volume/production use, review a transactional datastore, unique reservation keys, exclusive worker/concurrency policy and an outbox/explicit recovery process. A status update by a person after recheck but before send can still cause a stale internal reminder.

## Pending reconciliation

1. Stop further executions. Find the relevant token and lead IDs on the sheet and in n8n execution history.
2. Check the approved owner's Gmail Sent folder for the same digest subject/token and the lead IDs. Verify the exact content rather than assuming absence after a transient error.
3. If sent, update only those rows to Sent with the correct send/claim audit data. Do not change New to Responded unless a person actually replied to the lead.
4. If definitely not sent and no execution remains in flight, an authorized operator may clear all four reminder fields for only the affected rows, record the reason and retry once. Never clear existing example Pending/Sent rows just to force the tutorial to send again. If uncertain, leave Pending for manual review.

## Operational limits

Up to 25 eligible leads per digest, oldest first. Extra eligible leads remain for subsequent runs. The demo uses a fixed UTC clock to make boundary cases reproducible; actual timestamps written by the workflow use the actual clock. Invalid strings and missing dates are excluded; this is not a general-purpose date parser. Every lead requires a stable unique ID. Hourly schedules have normal execution delay and may incur hosting or usage costs. Keep the demo unpublished. No live website or original lead workflow changes are required.
