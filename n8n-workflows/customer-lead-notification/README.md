# Customer Lead Notification

An educational seven-node n8n workflow for automated lead capture and owner notifications.

**[Watch the tutorial](https://youtu.be/8fRY_l1SIco)** | **[Written tutorial and downloads](https://altrixweb.com/automation-lab/customer-lead-notification/)**

## Workflow

```mermaid
flowchart LR
    A[Receive Enquiry] --> B[Validate Lead]
    B --> C{Valid Lead?}
    C -->|Yes| D[Save Lead]
    D --> E[Notify Owner]
    E --> F[Confirm Receipt: HTTP 200]
    C -->|No| G[Reject Invalid Lead: HTTP 400]
```

## Requirements

- An accessible n8n instance (Cloud trial or existing/self-hosted installation).
- Your own Google Sheets and Gmail accounts, with authorized OAuth credentials.
- A desktop browser and optionally curl or another HTTP client.
- Fictional data only. No live website or paid AI API is required.

## Setup

1. Download [workflow.json](workflow.json), [test-enquiry.html](test-enquiry.html), [leads-headers.csv](leads-headers.csv), [valid-test.json](valid-test.json) and [invalid-test.json](invalid-test.json). Alternatively download the original ZIP from the repository root.
2. Create a private spreadsheet named **Altrix Lead Demo**. Rename its worksheet tab to **Leads**. Import the CSV into row 1, keeping each header in its own column: lead_id, received_at, name, email, company, service, message, source, status.
3. Open your n8n editor, create a workflow and use **Import from File** to import the JSON. Keep the workflow inactive/unpublished.
4. In **Save Lead**, connect your own Google Sheets OAuth credential. Set the document by ID to your spreadsheet ID (replace the placeholder). Under Sheet, choose **By Name** and enter exactly `Leads`, or select the actual tab from the list. Use Append Row and Map Each Column Manually. Check all nine mappings; retain RAW cell formatting.
5. In **Notify Owner**, connect your own Gmail OAuth credential. Replace `owner@example.com` with your own inbox. Retain the existing subject and text message expressions.
6. In **Receive Enquiry**, copy your own **Test URL**. The webhook accepts POST, with response handled by the Respond to Webhook nodes. Click **Listen for test event** or execute the workflow to arm the temporary listener.
7. Open the downloaded HTML file locally, paste your test URL, click **Fill sample data**, then click **Send test enquiry** once. A new browser tab displays the webhook response. No information is sent to Altrix Web by this form.
8. Verify the workflow execution, new spreadsheet row, email and HTTP response. Rearm the listener separately before each test.

## API tests

From the directory containing the JSON files, replace the placeholder URL with your own test URL. Rearm the listener before each command. Windows PowerShell users can call `curl.exe`.

```bash
curl -i -X POST "https://YOUR-N8N-HOST/webhook-test/altrix-lead-demo" -H "Content-Type: application/json" --data-binary @valid-test.json
```

Expect HTTP 200, JSON with `ok: true` and a lead ID, one spreadsheet row and one owner notification. An execution-based ID identifies the run; it is not duplicate prevention.

```bash
curl -i -X POST "https://YOUR-N8N-HOST/webhook-test/altrix-lead-demo" -H "Content-Type: application/json" --data-binary @invalid-test.json
```

Expect HTTP 400, JSON with `ok: false` and validation messages. The Save Lead and Notify Owner nodes must not execute. Confirm that the sheet row count and inbox remain unchanged. The HTML form enforces browser validation and is not suitable for sending arbitrary invalid inputs.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Webhook 404 | Use Test URL, POST, and rearm listener immediately before submission. |
| Sheets 404 | Check the document ID and whether the OAuth account can edit the spreadsheet. |
| Sheet with ID Leads not found | Choose By Name with Leads; list mode requires a real selected sheet ID, not a typed name. |
| Missing columns | Confirm exact case-sensitive CSV header names and manual field mappings. |
| Gmail fails | Verify the connected account, authorized send access and recipient placeholder. |
| Browser error / partial success | Examine execution history and sheet first; the append may have succeeded before an email failure. Do not blindly retry. |

## Security and production considerations

- Never use real customer data in the demo or share private credentials, spreadsheet IDs, webhook URLs or execution logs.
- Do not expose this unauthenticated educational webhook as a production service. Add appropriate authentication or abuse controls, server-side rate limits, payload limits, spam prevention and HTTPS.
- Add durable idempotency/deduplication, retry handling, failure alerts, monitoring, access controls and appropriate retention/privacy measures.
- Use RAW cell formatting and retain formula-like input neutralization. Treat exported CSV data carefully when opening it in spreadsheet software.
- The original workflow passed real valid/invalid HTTP tests. This public template has been sanitized and requires your own end-to-end test; it is not a production guarantee.

More tutorials: [Altrix Automation Lab](https://www.youtube.com/@AltrixAutomationLab) · [Altrix Web](https://altrixweb.com/)
