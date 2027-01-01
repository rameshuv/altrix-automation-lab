# Verification with fictional data

## 1. Preview initial sheet

Fixed clock: 2027-01-01 12:00 UTC. It is deliberately simulated; no waiting 24 hours is necessary. In a fresh demo sheet, preview must return dueCount = 2, selectedCount = 2 and sendAllowed = false. The candidate ordering is oldest first.

| Demo lead suffix | Expected |
|---|---|
| OVERDUE | Eligible, 54 hours |
| BOUNDARY | Eligible, exactly 24 hours |
| RECENT | Skipped, 2 hours |
| RESPONDED | Skipped, status not New |
| SENT | Skipped, already sent |
| PENDING | Skipped, reservation exists |
| INVALID | Skipped, invalid UTC timestamp |
| FUTURE | Skipped, not yet 24 hours |

Inspect the False Branch and Preview or Nothing Due. No row should change and no email should send. Capture the three results (full canvas, candidate output, sheet) before continuing.

## 2. Controlled test delivery (optional, requires your explicit approval)

- Ensure you are using a new separate demo sheet, all eight fake leads, and the approved mailbox you own. Stop other executions and leave the workflow unpublished.
- Configure mode = 'send_test' and ownerEmail = your own approved email address. Leave demoClock unchanged. The code rejects non-demo leads in this mode and allows only editor execution modes manual/test. Do not use a schedule or automatic retries.
- Execute once from Manual Test. After reading 8 rows, the true branch must select exactly 2 leads with the initial untouched fixture.
- Expect two Pending updates (lead_id, reminder_state, reminder_token, reminder_claimed_at); one re-read of the sheet; one verified digest to your own inbox; one Gmail message ID; two Sent updates.
- Search your own inbox or Gmail Sent for "[DEMO] Lead follow-up reminder | FU-". Confirm both eligible IDs appear in one message with 54 and 24 hours, respectively. No customer names or email addresses are in the digest.
- Verify OVERDUE and BOUNDARY have Sent, the run token, and non-empty claimed/sent UTC timestamps. Other data, including status New, should be unchanged. The six skipped rows should remain unchanged.
- Actual claimed and sent times come from the execution wall clock, not the demo clock, so they can be earlier than the simulated as-of time. This is normal in testing.

## 3. Repeat-run suppression

Revert to 'preview' and blank ownerEmail first. Run from Manual Test again with the same sheet and clock. Expect dueCount = 0, selectedCount = 0, sendAllowed = false, eight skipped. This demonstrates that both sent leads now fail eligibility. No additional email or update should occur.

For a stronger test, if you expressly authorize another controlled run targeting only your own inbox, keep send_test with the same finished sheet and run again once. It must take the false branch, Gmail must not execute and no extra digest should be in Sent. Restore preview immediately afterwards. A Pending state is also excluded; that is deliberate even if email failed. Do not clear reservations merely to force another email.

## 4. Manual Responded demonstration

Explain that status is manually maintained, not inferred from Gmail. A lead marked Responded before selection is excluded (RESPONDED fixture). For an optional independent preview-only test in a new copy of the CSV, set OVERDUE status to Responded. Expect one selected lead (BOUNDARY), never send from that copy. Keep original test evidence.

## 5. Error cases

- Duplicate lead_id: both records excluded.
- Empty sheet: dueCount 0.
- Changed claim token, status or timestamp between reserve/re-read: Verify Claims throws and no digest should be sent.
- Gmail missing message ID: Prepare Sent Updates throws and leaves Pending. Reconcile before retrying.
- Non-demo row in send_test: skipped or rejected during recheck.
- No placeholder ID or owner address for send modes: Configure refuses.

The tests/validate.mjs script runs these logic checks offline with simulated data and mocked n8n inputs; it does not call Google or Gmail. The actual live demo is separate. To repeat the original first run, import the CSV into a NEW disposable spreadsheet and use a fresh ID. Do not reset existing Pending/Sent rows unless you have reconciled them and intentionally want a new test.
