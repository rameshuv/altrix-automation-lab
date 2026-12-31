ALTRIX AUTOMATION LAB
Customer Lead Notification | Viewer Starter Kit

1. Extract this ZIP. Keep the files on your computer.
2. In your own Google Drive, create a spreadsheet named Altrix Lead Demo.
   Rename the sheet tab to Leads and paste the headers from Leads-Headers.csv
   into row 1 (or import the CSV into a new sheet, then rename the tab).
3. In your own n8n instance, create a workflow and import
   Altrix-Lead-Notification-Viewer-Template.json using Import from File.
4. In Save Lead, select your own Google Sheets credential. Set Document to
   your own spreadsheet (replace REPLACE_WITH_YOUR_SPREADSHEET_ID).
   Select the Leads tab by name. Check the mappings match the headers.
5. In Notify Owner, connect your own Gmail credential and replace
   owner@example.com with your own inbox. Do not enter someone else's email.
6. In Receive Enquiry, copy your own Test URL. Keep the workflow unpublished.
   Click Listen for test event or Execute workflow to arm the test listener.
7. Open Altrix-Viewer-Test-Enquiry.html in a desktop browser. Paste your
   own Test URL, click Fill sample data, then Send test enquiry.
8. Look for HTTP 200, a new row in your own Leads sheet, and a notification
   in your own inbox. A test listener may need rearming for each request.
   If an error occurs after the row was saved, check the sheet before retrying.
9. Optional rejection test: rearm the listener and use an API client to send
   the fictional invalid JSON in Invalid-Test-Payload.json as a POST request
   (Content-Type: application/json) to your own Test URL. Expect HTTP 400 and
   no new row or email. The normal HTML form blocks some invalid inputs
   in the browser before submission.
10. This is a demo, not a production-ready lead intake endpoint. Before going
    live, add appropriate authentication/abuse protection, data handling,
    error handling and duplicate prevention. Never share private endpoints,
    spreadsheet IDs, credentials or actual customer data.

The workflow template has placeholders and no connected credentials.
The form requires your own endpoint. Tools/accounts may have usage limits,
and n8n Cloud access is plan-dependent. No live website is needed for the demo.
