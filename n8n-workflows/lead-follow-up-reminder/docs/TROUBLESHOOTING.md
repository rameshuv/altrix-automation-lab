# Troubleshooting

| Symptom | What to check |
|---|---|
| Import fails | Extract ZIP first; import only .json into a new blank workflow. Check n8n supports the included node versions. |
| Configure: Enter your demo spreadsheet ID | Replace the placeholder with the ID from the new sheet URL, not gid or full URL. |
| Google Sheets 404 | Confirm ID and credential account access; set tab selector By Name and value Leads. |
| 0 leads in preview | Verify sheet tab, exact headers, actual text timestamps and fixed demo clock. If Sent/Pending already exists, this is expected. |
| Invalid UTC timestamp | The timestamp should be exact ISO UTC text ending in Z; Google Sheets may have converted to date serial or localized format. Re-enter the ISO string after formatting as Plain text. |
| No input data | Start a fresh Manual Test execution; avoid individual nodes referencing outputs of earlier runs. |
| Test sends require manual execution | Use editor Manual Test. The test code permits reported manual/test execution modes, not scheduled/production runs. |
| Send Allowed? false | Correct in preview mode or when no leads qualify. Do not force the true output. |
| Update Row cannot find match | Confirm lead_id column, uniqueness, mapped match value and selected spreadsheet/tab. |
| Claim mismatch or Lead changed | Stop; do not manually bypass Verify Claims. Review the sheet, other executions, and Pending state. |
| Gmail authorization error | Connect a Gmail credential you own. Inspect Sent and execution result before any retry. |
| Gmail acknowledged but final update failed | Reconcile Gmail Sent using the token/IDs. Confirm delivery then manually update only the corresponding rows if appropriate, following SECURITY.md. |
| Column mapping UI shows extra fields | Refresh schema after choosing sheet; remove all unused mappings rather than sending blank values. |
| Schedule absent | It is intentionally inactive. No schedule activation is required or approved for this demo. |

## Debug order

Start at Configure; check the read-only Read Leads output and Select Overdue Leads. Stop on any error. Only proceed to a send test with an explicitly approved recipient and fictitious sheet. Never run the Gmail node by itself from old cached data. Capture errors without personal emails, spreadsheet URLs, OAuth info or customer names.
