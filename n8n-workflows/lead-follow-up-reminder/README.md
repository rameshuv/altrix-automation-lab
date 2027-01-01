# Altrix Automation Lab
## 24-hour customer lead follow-up reminder — Starter Kit v1.0

**Never forget an unanswered enquiry.** This independent workflow reads a Google Sheets lead register, identifies unanswered leads that have reached 24 hours, and (only when deliberately enabled) sends a single internal Gmail digest. It does not send replies to customers.

**Start with [START-HERE.md](START-HERE.md).** The template is inactive and defaults to read-only preview. It contains no connected credentials or private spreadsheet identifier.

### What is included

| File | Purpose |
|---|---|
| Altrix-Lead-Follow-up-Reminder.json | Importable n8n workflow with seven color-coded guide notes |
| Leads-Demo.csv | Eight fictional leads with all 13 column headers |
| START-HERE.md | Five-minute orientation |
| docs/SETUP.md | Detailed beginner setup and node mapping |
| docs/TESTING.md | Test scenarios, explicit approval and expected results |
| docs/TROUBLESHOOTING.md | Common failures and recovery |
| docs/SECURITY.md | Data safeguards and limitations |
| CHANGELOG.md | Version and changes |
| tests/validate.mjs | Offline validator (Node.js, no dependencies) |
| tests/VALIDATION-REPORT.txt | Offline test results and scope |

### How it works

Manual Test / Hourly Schedule → Configure → Read Leads → Select Overdue Leads → Send Allowed?

- False: Preview or Nothing Due (read-only result).
- True: Prepare Claims → Reserve Reminder → Re-read Leads → Verify Claims → Email Owner Digest → Prepare Sent Updates → Mark Reminder Sent.

Each reservation is recorded as Pending with an execution token. Following a successful Gmail response, selected rows become Sent. Staff mark status Responded after actually replying. This is a one-reminder-per-lead workflow, not an automatic reply tracker or recurring reminder system.

### Requirements and cost

An existing n8n environment, a Google account with access to a separate demo spreadsheet and (for optional sending) an authorized Gmail connection. The local validator needs Node.js 18+; it does not require external services. No paid node, AI model or upgrade is required by the template. n8n Cloud trial duration, hosting, account limits and OAuth setup may vary; check your own plan. Do not upgrade just to test this tutorial.

### Learning resources

- [Watch Tutorial 2 on YouTube](https://youtu.be/qkuJJuxMvzg)
- [Watch the 48-second YouTube Short](https://youtube.com/shorts/ty-qC0tH98U) — quick overview of the 24-hour lead follow-up reminder.
- [Read the companion tutorial on Altrix Web](https://altrixweb.com/automation-lab/lead-follow-up-reminder/)
- [Download the original viewer starter kit ZIP](https://altrixweb.com/wp-content/uploads/2027/01/Altrix-Lead-Follow-up-Viewer-Starter-Kit-v1.0.zip)
- [Tutorial 1 project — customer lead notification](../customer-lead-notification/README.md)

- Channel: https://www.youtube.com/@AltrixAutomationLab
- Previous lesson — customer lead notification: https://youtu.be/8fRY_l1SIco
- Website: https://altrixweb.com/
- n8n documentation: https://docs.n8n.io/

The original private demo was manually tested with fictional records, a real internal digest, and a repeat-run skip. This sanitized variant was validated offline; each viewer must connect and test their own nodes. No absolute guarantee against simultaneous executions is made. See [security](docs/SECURITY.md) and [test report](tests/VALIDATION-REPORT.txt).

No new license is included or selected. Review permission to redistribute or reuse beyond your own authorized use with the creator.
