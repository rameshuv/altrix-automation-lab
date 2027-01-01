# Beginner setup guide

## A. Prepare a separate Google Sheet

- Create a spreadsheet named Altrix Follow-up Demo, only accessible to you.
- Import Leads-Demo.csv into a new tab. Choose comma separator or automatic detection. Disable automatic date/number/formula conversion if the import dialog offers it. Rename the imported tab exactly **Leads**.
- Verify the header row and all eight fictional rows. If needed, select the received_at, reminder_claimed_at and reminder_sent_at columns and set Format → Number → Plain text, then re-import/re-enter timestamps as exact text. Changing formatting alone does not restore a date that was converted.
- Keep the header row first. Do not add an index column or change the four reminder fields.

| Column | Purpose |
|---|---|
| lead_id | Unique stable ID; never recycle |
| received_at | UTC ISO timestamp, e.g. 2026-12-30T06:00:00.000Z |
| name, email, company, service, message | Fictional enquiry context |
| source | Follow-up demo for controlled test records |
| status | New or Responded (manually updated) |
| reminder_state | Empty, Pending or Sent |
| reminder_token | Run token used for reconciliation |
| reminder_claimed_at | Time when execution reserved lead (actual UTC clock) |
| reminder_sent_at | Actual UTC time after Gmail acknowledges send |

Copy only the spreadsheet ID (not the tab gid or whole URL). The URL pattern is https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit.

## B. Import and configure n8n

1. Create a fresh workflow, use the top workflow menu → Import from File, select Altrix-Lead-Follow-up-Reminder.json.
2. Verify the canvas shows Manual Test, Hourly Schedule, a false preview branch and the send branch. Keep the workflow unpublished/inactive. Depending on n8n version the action may be called Publish or Activate. Do neither for the demo.
3. Open **Configure** (Code node). Edit only the variables at the top. Keep all validation code.
   
   ```js
   const mode = 'preview';
   const spreadsheetId = 'REPLACE_WITH_DEMO_SPREADSHEET_ID';
   const ownerEmail = '';
   const demoClock = '2027-01-01T12:00:00.000Z';
   const maxLeads = 25;
   ```

4. Replace the spreadsheet placeholder with your actual demo ID. Keep the mode preview and the fixed demoClock so the results stay repeatable. maxLeads is checked to be 1–25.
5. Choose your authorized Google Sheets credential in each of these four nodes. If you have no credential, create one using the n8n OAuth sign-in prompts for your deployment. Never paste credentials into Code. Ensure the connected account has edit access to your demo spreadsheet. Self-hosted OAuth setup may require your own Google Cloud OAuth client.
6. Inspect node settings below. Re-select mappings only if n8n asks after import.

| Node | Settings |
|---|---|
| Read Leads | Sheet Within Document → Get Row(s), document By ID expression, Sheet By Name Leads, no filters, Always Output Data enabled |
| Reserve Reminder | Sheet Within Document → Update Row, map manually, match lead_id, update reminder_state, reminder_token, reminder_claimed_at only |
| Re-read Leads | Get Row(s), same document/tab, no filters, Execute Once and Always Output Data enabled |
| Mark Reminder Sent | Update Row, match lead_id, update reminder_state, reminder_token, reminder_sent_at only |
| Email Owner Digest | Gmail Message Send; To = ownerEmail, Subject = subject, Message = message; text; attach your own Gmail credential before a controlled send |

Document expression in all four Sheets nodes:

```
{{ $('Configure').first().json.spreadsheetId }}
```

Sheet selector is **By Name** = Leads, not By ID. Both reads use unformatted values and formatted date strings; dates need to be stored as text for reliable ISO comparison. Both updates use RAW cell values. The update mappings exclude unused fields including status, received_at and all customer fields; do not map those fields to empty strings.

7. In Gmail, verify the To expression is exactly `{{ $json.ownerEmail }}`. The subject and message expressions are `{{ $json.subject }}` and `{{ $json.message }}`. Never substitute a lead's email. No Gmail access is necessary to deliver a preview, but the editor may require credentials before running the full graph; if it does, connect the authorized account or test only through the preview branch without running any send nodes.
8. Keep default failure behavior: stop workflow on error. Do not enable Gmail retry on fail or continue on fail.

## C. Run preview

After saving changes without publishing, choose Manual Test as the starting trigger and execute a fresh workflow run. Do not execute only a downstream node using stale cached/pinned data. The expected output is two candidates (54 and 24 hours) and six skipped leads, sendAllowed false. See TESTING.md.

## D. Optional one-email test

Only after preview is correct and you approve sending a test email to your own inbox, switch mode to send_test and set ownerEmail to your own approved mailbox. Keep the demoClock fixed, do not publish. Verify the recipient and run once from Manual Test, then revert to preview and blank ownerEmail. Detailed checks in TESTING.md.

## E. For a later real deployment (not part of this tutorial)

A separate, reviewed workflow must use approved owner inbox, production sheet with the same schema, real UTC clock (demoClock = ''), and send_owner mode. No automatic customer email is included. Ensure every source system writes a unique lead_id, exact UTC received_at and status New; have staff set Responded when they reply. Test for real integration and handle concurrency/retries before publishing. The Hourly Schedule checks once each hour when activated; a lead may be noticed after 24 hours rather than at the exact threshold. Do not activate as part of this demo. See SECURITY.md.
