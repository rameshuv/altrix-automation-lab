# Controlled test guide
## Keep workflow inactive — run one case at a time
No test requires a real invoice. Never press Publish. No outgoing email node exists.

### 1. Read-only stage
Start with a fresh register (only DEMO-SEED) and empty private folder. Configure mode preview and run each case through Manual Test.

| Case | Invoice | Expected preview result | Sheet/Drive changes |
|---|---|---|---|
| 01 | DEMO-TECH / DEMO-INV-001 | PREVIEW_NEW | none |
| 02 | DEMO-OFFICE / DEMO-INV-002 | PREVIEW_NEW | none |
| 03 | DEMO-DIGITAL / DEMO-INV-003 | PREVIEW_NEW | none |
| 04 | DEMO-TECH / DEMO-INV-001 | PREVIEW_NEW on empty register | none |
| 05 | DEMO-ENTERPRISE / DEMO-INV-004 | MANUAL_REVIEW (missing total) | none |

Case 04 becomes a duplicate only after the identity has been archived or reserved. Preview does not reserve records.

### 2. Approved archive of case 01
Only after you explicitly approve writing one sample row and uploading one sample file:
- Confirm case 01 preview completed and no earlier archive attempt is running.
- In Configure change mode to 'archive_demo', caseNumber to '01', folderId to the actual private demo folder ID, and approval to 'I_APPROVE_ONE_DEMO_ARCHIVE'. Keep the same spreadsheet ID.
- Run Manual Test once. Do not execute individual write nodes.
- Expected: Reserve Pending Row appends one row with state Pending and a run token; Verify Reservation checks the unique row and token; Archive PDF uploads DEMO-TECH_DEMO-INV-001.pdf; Mark Archived updates that row; Archive Result outputs ARCHIVED and the Drive file ID.
- Open the demo sheet and private folder independently. Confirm exactly one non-seed data row and one archive file, correct key and amount, drive_file_id, state Archived, claimed_at and archived_at. Screenshot actual results if filming.
- Immediately set mode back to preview and approval back to empty, save as draft.

### 3. Duplicate test
- With case 01 already successfully archived, run case 04 in preview; expect DUPLICATE and writeAllowed false.
- Run case 01 again in preview; expect DUPLICATE.
- If explicitly approved, run case 04 in archive_demo with the approval string to demonstrate that the duplicate branch still prevents writes. Compare row and file counts before and after. Restore preview afterward.
- No duplicate row or upload should occur in these sequential tests.

### 4. Remaining cases
- Preview case 02 and 03. If separately approved, archive each one sequentially, following step 2.
- After all three successful approved archives, expect four total register rows (including seed), three archive files and INR 25,800 total across the three unique valid invoices. Do not sum the same invoice twice.
- Case 05 in preview stops with MANUAL_REVIEW. Inspect Parse Invoice output; no row or upload. This review is an execution output, not a persistent review queue. Record the issue manually if needed.
- Optional negative attachment test: if you explicitly approve a separate fictional self-mail test, use a wrong attachment or altered file, with no second matching email. Expect Attachment Review and zero writes. Do not disturb the original test messages unnecessarily.
- Optional Pending test: in a separate disposable copy of the register, manually add the complete fictional invoice key with state Pending. Run case 01 in preview; expect MANUAL_REVIEW. Do not alter a real Pending record.

### 5. Capture evidence for Tutorial 3
Screen record the invoice sample, workflow overview, preview output, one approved archive, actual Drive PDF, sheet row, duplicate rejection, and missing total review. Hide email account, message IDs, spreadsheet/folder/file IDs, OAuth settings, personal avatar, and instance URL. Show only test data. Do not manufacture results or claim production readiness. Use the actual execution evidence.

### 6. Offline verification (already performed)
If you have Node.js 18+ installed, run from the kit root:
```bash
node tests/validate.mjs
```
Compare with tests/TEST-RESULTS.txt. File hashes identify exact original PDFs. The test script uses actual Poppler-extracted PDF text saved in tests/extracted-fixture-text.json, runs the Code-node logic and mocks n8n input, execution and binary context. It does not contact Gmail, Drive, Sheets or n8n. Live node serialization, credentials and API behavior need the manual integration test before filming a verified end-to-end demonstration.

### End state
Save the workflow inactive in preview, with approval blank. Keep fictional test files for the recording or remove them yourself after verifying their identity. Nothing is published or activated by this kit.
