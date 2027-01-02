# Beginner setup — one step at a time

## 1. Prepare a safe environment
- Extract the ZIP. Use a new n8n workflow and separate demo Google resources; do not edit either earlier Altrix tutorial.
- Use a dedicated test Google account/inbox with no real invoices if possible. Use only an account you control and authorize.
- An existing n8n Cloud allowance or already available self-hosted installation is sufficient for this exercise; no paid API is required. Do not purchase an upgrade. Google account limits and n8n availability still apply.
- Do not publish, activate, add scheduled triggers, or enable retries on side-effecting nodes. Do not pin data or manually execute isolated write nodes.

## 2. Create the invoice register
1. Open https://sheets.google.com/ and create a blank spreadsheet named **Altrix Invoice Demo Register**.
2. File → Import → Upload → select Invoice-Register.csv. In the new spreadsheet choose Replace spreadsheet or insert new sheet; never replace an existing business file.
3. Choose comma separation (or auto-detect). If offered, disable conversion of text into numbers, dates and formulas. The workflow writes raw values.
4. Rename the imported tab at bottom to **Invoices** (exact spelling).
5. Confirm row 1 has 13 headers in this order:
   invoice_key, supplier_code, invoice_number, invoice_date, currency, total_amount, source_file, message_id, state, run_token, claimed_at, drive_file_id, archived_at.
6. Keep row 2, the DEMO-SEED record. It checks that the correct demo register and headers are being used; never treat it as an invoice.
7. Copy only the spreadsheet ID between /d/ and /edit in its URL. Do not publish the URL or ID.

## 3. Prepare a private Drive folder
1. Open https://drive.google.com/.
2. Create a folder named **Altrix Invoice Demo Archive** in My Drive.
3. Keep sharing Restricted. Open the folder and copy the folder ID from its URL after /folders/.
4. Only enter this ID when ready for a controlled archive test; preview does not require it. Do not use a production or shared folder.

## 4. Prepare demo Gmail (manual action only)
This workflow never sends mail. Only after you approve using your own test mailbox, manually create one message to yourself per sample. Alternatively stop after import and configuration until approval.
1. Open your dedicated demo Gmail inbox. Create label **ALTRIX-INVOICE-DEMO**.
2. Compose a message addressed solely to your own approved test address. Subject exactly **ALTRIX-INVOICE-DEMO-01**. Body can be “Fictional tutorial practice only.”
3. Attach the original `Altrix-Demo-Invoice-01.pdf` from this kit, exactly one attachment. Do not print to PDF, re-save, edit, or rename it.
4. If you choose to send this fictional self-addressed test message, locate it and apply ALTRIX-INVOICE-DEMO to the message/thread. Confirm it is visible in your authorized inbox. Do not send real invoices or email customers.
5. For cases 02–05 repeat using the matching two-digit suffix and exact corresponding filename. Keep one matching message per case; do not resend the same subject if it already exists.
6. In Gmail search, test `label:ALTRIX-INVOICE-DEMO from:me subject:"ALTRIX-INVOICE-DEMO-01" has:attachment`. Confirm exactly one matching message. If multiple messages are returned, stop and tidy only the fictional test label/messages yourself. Do not label real invoices.
7. The workflow reads at most two search matches to detect ambiguity and refuses to download unless a unique result has the exact subject. It also rejects multiple attachments or nonmatching bytes.

## 5. Import the workflow
1. Sign in to your existing n8n environment.
2. Create a new workflow. Open the workflow's top-right menu (often three dots) → **Import from File**.
3. Choose Altrix-Invoice-Processing.json. Workflow name: Altrix | Invoice Processing (DEMO ONLY).
4. Save as a draft. Do not click Publish or Activate. There is only a Manual Trigger.
5. Zoom to fit all nodes. The long canvas is organized into four labelled stages; zoom into each stage as needed.

## 6. Configure credentials
Use n8n's credential selector and official Google OAuth connection flow. Do not paste passwords or tokens into the Code node. The JSON includes no credential IDs or account details.
- **Find Demo Email**, **Download Demo Attachment**: select the authorized test Gmail credential.
- **Read Register**, **Reserve Pending Row**, **Re-read Register**, **Mark Archived**, **Confirm Register**: select the demo Google Sheets credential.
- **Archive PDF**: select the demo Google Drive credential.
- On Cloud, use available managed OAuth where offered. For self-hosted Google OAuth follow n8n's credential documentation; stop if the account requires a paid service or admin permission. Do not use unrelated account access.
- Never expose credential screens in the video. A credential may grant broader permission than this workflow uses; use an isolated account.

## 7. Configure node values
Open **Configure** (Code, Run Once for All Items). Near the top change only the settings, not the large embedded fixture data or logic:
```javascript
const mode = 'preview';
const caseNumber = '01';
const spreadsheetId = 'PASTE_YOUR_DEMO_SPREADSHEET_ID';
const folderId = 'REPLACE_PRIVATE_DEMO_FOLDER_ID';
const approval = '';
```
Replace the example spreadsheet ID with your actual demo ID. The folder placeholder may remain during preview. CaseNumber is always two characters, e.g. '02'. The workflow accepts the n8n editor execution modes manual and test only.

### Verify the imported node settings (no execution yet)
| Node | Important fields |
|---|---|
| Find Demo Email | Message → Get Many; Return All off; Limit 2; Simplify on; Search expression from Configure; Read Status both |
| Download Demo Attachment | Message → Get; Message ID expression; Simplify off; Options → Download Attachments on; prefix attachment_ |
| Normalize Attachment | Code; verifies exact filename, application/pdf MIME, one binary, header, size and original file bytes; names output binary data |
| Extract PDF Text | Extract From File → Extract From PDF; Input Binary Field data; Join Pages on; Keep Source JSON (if available); on error continue using regular output for the review path |
| Parse Invoice | Code; fixed fictional format; required fields and positive total |
| Read Register / Re-read Register / Confirm Register | Sheet Within Document → Get Row(s); Document By ID expression; Sheet By Name Invoices; no filters; unformatted values; formatted date strings; Always Output Data on |
| Reserve Pending Row | Append Row; same document and tab; manually map all 13 fields; RAW values (Let n8n format or raw option as supported) |
| Mark Archived | Update Row; same document and tab; match invoice_key; map ONLY invoice_key, state, drive_file_id, archived_at; RAW values |
| Archive PDF | File → Upload; input data field data; File Name expression archiveName; Parent Drive My Drive; Parent Folder By ID expression from Configure |
| IF nodes | Boolean true: attachmentOk, valid, writeAllowed respectively |

If Google Sheets shows a red warning about Date Formatting, select **Formatted String**. If dynamic ID prevents columns from loading, temporarily choose the same demo sheet from the list to refresh columns, then restore the By ID expression and verify By Name Invoices. If mapping UI differs, use manual column mapping exactly as described. Do not use append-or-update for Mark Archived. Save the draft again.

## 8. First preview
1. Close the node editor. In the canvas, use Manual Test → Execute workflow (or the editor equivalent). Never use a schedule.
2. Inspect green nodes through **Preview Duplicate or Review**.
3. Case 01 should output PREVIEW_NEW, valid true, writeAllowed false, key DEMO-TECH|DEMO-INV-001 and INR total 12500.00.
4. Confirm no new Google Sheets row and nothing uploaded to Drive. Seed remains the only row.
5. Case 05 should stop at Invoice Review with MANUAL_REVIEW, “Missing or invalid positive total.” No writes.
6. Perform archive tests only after explicit approval; see TESTING.md.

## 9. Troubleshooting
- No message or multiple: check exact subject, label, sender, mailbox and attachment. Do not loosen search filters.
- Attachment review: check Download Attachments option, Binary tab, exact original filename and file bytes (manifest in tests/).
- Extract PDF output should have text; scanned images are intentionally unsupported. If validation fails despite correct fixture, compare output with tests/extracted-fixture-text.json. Do not disable validation.
- Google Sheets 404: verify spreadsheet ID, credentials' access and By Name Invoices (not list value Invoices).
- Wrong sheet or missing sentinel: check headers and row 2, not production data.
- Google Drive 403/404: confirm the private folder and authorized Drive credential; do not retry a Pending case automatically.
- OAuth or permission errors: configure through approved n8n/Google OAuth; do not grant public sharing.
- If the workflow stops after a reservation, see SECURITY.md before continuing.

All menu names may vary with installed n8n version. The supplied JSON uses stable node versions; the live import and credential behavior have not been independently tested.
