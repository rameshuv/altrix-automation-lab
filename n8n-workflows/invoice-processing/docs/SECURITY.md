# Safety, limitations and official documentation

## Deliberate constraints
This demonstration reads one precisely selected self-addressed fictional sample from a dedicated Gmail label. It will only process exact original fixture bytes. It cannot parse arbitrary supplier invoices; no OCR or AI is enabled. Dates, INR totals, supplier codes and invoice numbers are validated against a fixed training format. No calculation of GST, tax compliance, payment authorisation or accounting posting is attempted. Archived means only that the PDF was saved and the register updated.

No credentials, private inbox addresses, production IDs, tokens, private data or paid services are embedded in the template. The strings in the fixtures are synthetic. The JSON has inactive status and a manual trigger only, and no Gmail send or modification operation. Preview is read-only as regards Google resources, but n8n may store execution data, so use only fictional materials.

## Duplicate prevention and recovery
The business key combines the supplier code and invoice number. The register must contain exactly one seed record and all headers. Any existing key prevents automatic processing; Pending or multiple existing rows are manual review. A new row is reserved Pending before the upload; the workflow re-reads and verifies it belongs to the same run before proceeding. On success a Drive file ID is recorded and the row re-read.

These controls are sequential safeguards, not a transactional or concurrency-safe database lock. Run one manual execution at a time; no overlapping executions or retries on write nodes. Google Sheets and Drive do not share an atomic transaction. Failures can leave Pending rows, orphaned files, or an uploaded file despite a timed-out response.

If a run stops after reserving:
1. Leave Pending untouched. Stop and return to preview; do not rerun the failing write node or clear the token.
2. Inspect the execution, specific invoice key and run token, and the private demo folder. Confirm if the archive file exists exactly once and carries the correct original PDF. Check the actual Drive file ID and whether the register says Archived.
3. If the correct file exists, manually reconcile the demo row only with explicit approval: mark Archived and record its verified file ID and actual timestamp. If no file exists, confirm no execution is in progress and no upload happened before deciding whether to reset that fictional reservation.
4. If multiple files/rows or uncertainty, retain Pending and investigate; never delete or blindly retry. No auto-reset is provided.
5. A manual reviewer may need to open a fictional invoice and inspect extraction errors. The workflow does not save a persistent review queue or email review alerts.

## Official n8n reading
- Manual Trigger: https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.manualtrigger/
- Gmail Message operations (Get, Get Many, search, download attachments): https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/message-operations/
- Extract From File (Extract From PDF): https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.extractfromfile/
- Google Sheets sheet operations (Get Row(s), Append Row, Update Row): https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/
- Google Drive File operations (Upload): https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googledrive/file-operations/
- Code binary buffer helper: https://docs.n8n.io/code/cookbook/code-node/get-binary-data-buffer/
- Google OAuth credential guide: https://docs.n8n.io/integrations/builtin/credentials/google/

Design based on official documentation and public n8n source. Installed versions can change UI labels, supported features and credential requirements. A local logic test is not a substitute for importing the workflow and completing a controlled live test.

No existing project, website, repository or account was modified to create this kit. No license is assigned.
