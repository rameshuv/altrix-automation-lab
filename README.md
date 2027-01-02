# Altrix Automation Lab

**Practical Automation for Real Businesses**

Hands-on n8n tutorials and sample workflows for business automation, lead management, Google Sheets, Gmail, webhooks and API integrations. Each project includes example files and practical setup instructions.

[Tutorial 1 video](https://youtu.be/8fRY_l1SIco) · [Tutorial 2 video](https://youtu.be/qkuJJuxMvzg) · [Tutorial 3 video](https://youtu.be/rZFwIzwIR1k) · [Automation Lab resource hub](https://altrixweb.com/automation-lab/) · [Subscribe on YouTube](https://www.youtube.com/@AltrixAutomationLab)

## Tutorial library

| Lesson | Watch | Written guide | Project files |
| --- | --- | --- | --- |
| 01 — Customer lead notification | [YouTube](https://youtu.be/8fRY_l1SIco) | [Altrix Web](https://altrixweb.com/automation-lab/customer-lead-notification/) | [Starter project](n8n-workflows/customer-lead-notification/) |
| 02 — Lead follow-up reminder | [YouTube](https://youtu.be/qkuJJuxMvzg) | [Altrix Web](https://altrixweb.com/automation-lab/lead-follow-up-reminder/) | [Starter project](n8n-workflows/lead-follow-up-reminder/) |
| 03 — Automated invoice processing | [YouTube](https://youtu.be/rZFwIzwIR1k) | [Altrix Web](https://altrixweb.com/automation-lab/invoice-processing/) | [Starter project](n8n-workflows/invoice-processing/) |

## Tutorial 1 — Customer Lead Notification — n8n + Google Sheets + Gmail

Automatically receive a website-style enquiry, validate the input, append a lead to Google Sheets, send an email to the business owner and return a confirmation. Invalid submissions are rejected before either integration runs.

| Resource | Purpose |
| --- | --- |
| [Project setup guide](n8n-workflows/customer-lead-notification/README.md) | Step-by-step installation and troubleshooting |
| [Importable workflow](n8n-workflows/customer-lead-notification/workflow.json) | Seven-node n8n workflow |
| [Test enquiry form](n8n-workflows/customer-lead-notification/test-enquiry.html) | Download and open locally in a browser |
| [Spreadsheet headers](n8n-workflows/customer-lead-notification/leads-headers.csv) | Nine required columns |
| [Valid payload](n8n-workflows/customer-lead-notification/valid-test.json) | Fictional happy-path test |
| [Invalid payload](n8n-workflows/customer-lead-notification/invalid-test.json) | Validation rejection test |
| [Original starter kit ZIP](Altrix-Lead-Notification-Starter-Kit%281%29.zip) | Complete original viewer download |

### Quick start

1. Download the original ZIP or the individual files above.
2. Create a test Google spreadsheet with a tab named **Leads**, using the supplied CSV headers.
3. Import the workflow in your own n8n instance and connect your own Google Sheets and Gmail credentials.
4. Set the spreadsheet ID and notification recipient. Keep the workflow unpublished.
5. Arm the webhook test listener, open the locally downloaded HTML form, paste your own test URL and submit fictional data.
6. Verify the HTTP response, spreadsheet row and email. Repeat with the invalid JSON payload to test rejection.

[Read the complete project guide](n8n-workflows/customer-lead-notification/README.md) or [follow the video and written tutorial](https://altrixweb.com/automation-lab/customer-lead-notification/).

## Tutorial 2 — Lead Follow-up Reminder — n8n + Google Sheets + Gmail

Identify enquiries still marked New after 24 hours and, after an explicitly authorized test, send a single internal reminder digest. The separate workflow uses Pending and Sent markers to suppress repeated reminders during sequential runs. It does not email customers or automatically infer replies.

| Resource | Purpose |
| --- | --- |
| [Start here](n8n-workflows/lead-follow-up-reminder/START-HERE.md) | Beginner orientation |
| [Project README](n8n-workflows/lead-follow-up-reminder/README.md) | Architecture and requirements |
| [Importable workflow JSON](n8n-workflows/lead-follow-up-reminder/Altrix-Lead-Follow-up-Reminder.json) | Inactive, read-only preview by default |
| [Demo spreadsheet CSV](n8n-workflows/lead-follow-up-reminder/Leads-Demo.csv) | 8 fictional records and 13 headers |
| [Setup guide](n8n-workflows/lead-follow-up-reminder/docs/SETUP.md) | Node mappings and authorized credentials |
| [Testing guide](n8n-workflows/lead-follow-up-reminder/docs/TESTING.md) | Fixed-clock tests, boundary cases and repeat-run checks |
| [Troubleshooting](n8n-workflows/lead-follow-up-reminder/docs/TROUBLESHOOTING.md) | Common errors and recovery |
| [Security and limitations](n8n-workflows/lead-follow-up-reminder/docs/SECURITY.md) | Pending reconciliation and concurrency caveats |
| [Offline validation report](n8n-workflows/lead-follow-up-reminder/tests/VALIDATION-REPORT.txt) | 29 checks, no external API calls |
| [Viewer starter kit ZIP](https://altrixweb.com/wp-content/uploads/2027/01/Altrix-Lead-Follow-up-Viewer-Starter-Kit-v1.0.zip) | Original download hosted on Altrix Web |

Start with a separate fictional Google spreadsheet, leave the workflow inactive, and run only the Manual Test trigger in preview mode. Expect two eligible leads (54 and 24 hours old), six exclusions, and no write or email. An optional owner-only test requires explicit approval and your own authorized credentials. Do not use this tutorial as a production exactly-once delivery system.

[Watch Tutorial 2](https://youtu.be/qkuJJuxMvzg) · [Read the full tutorial](https://altrixweb.com/automation-lab/lead-follow-up-reminder/) · [Watch the 48-second YouTube Short](https://youtube.com/shorts/ty-qC0tH98U)

## Tutorial 3 — Automated Invoice Processing — n8n + Gmail + Google Drive + Google Sheets

Find a precisely labeled fictional PDF invoice in Gmail, extract and validate the text, detect duplicate invoice identities in a separate Google Sheets register, and archive the original PDF to a private Google Drive folder only after explicit approval.

| Resource | Purpose |
| --- | --- |
| [Start here](n8n-workflows/invoice-processing/START-HERE.md) | Beginner orientation |
| [Project README](n8n-workflows/invoice-processing/README.md) | Workflow map, safety and requirements |
| [Importable workflow JSON](n8n-workflows/invoice-processing/Altrix-Invoice-Processing.json) | Inactive, preview mode by default |
| [Invoice register CSV](n8n-workflows/invoice-processing/Invoice-Register.csv) | 13 headers and mandatory seed row |
| [Five fictional PDF invoices](n8n-workflows/invoice-processing/invoices/) | Three unique valid examples, one duplicate, one missing total |
| [Setup guide](n8n-workflows/invoice-processing/docs/SETUP.md) | Step-by-step configuration |
| [Testing guide](n8n-workflows/invoice-processing/docs/TESTING.md) | Expected outcomes and controlled demo |
| [Security and limitations](n8n-workflows/invoice-processing/docs/SECURITY.md) | Attachment boundary, Pending reconciliation and concurrency |
| [Offline test results](n8n-workflows/invoice-processing/tests/TEST-RESULTS.txt) | 41 checks, no external API calls |
| [Viewer starter kit ZIP](https://altrixweb.com/wp-content/uploads/2027/01/Altrix-Invoice-Processing-Viewer-Starter-Kit-v1.0.zip) | Verified original download on Altrix Web |

Start in preview using fictional data, an authorized test mailbox and a private demo register. The tutorial's controlled archive of case 01 and sequential repeat are distinct from fixture-based validation of case 05 and the 41 offline checks. No outgoing email, payment, scheduled trigger or general invoice OCR is included. Concurrent runs are not supported.

[Read Tutorial 3 and download the starter kit](https://altrixweb.com/automation-lab/invoice-processing/) · [Watch Tutorial 3](https://youtu.be/rZFwIzwIR1k).

## About

Altrix Automation Lab makes business automation accessible through practical examples. Explore [Altrix Web](https://altrixweb.com/) for professional automation and web development services.

## Safety and scope

These files are learning examples, not production-ready deployments. They contain placeholder configuration and fictional customer data. No AI API is needed; n8n hosting and third-party service plans may have limits or costs. Use your own authorized accounts and never commit credentials, private endpoints or real customer details. See the project guide for production considerations.

The first workflow was tested with valid and invalid HTTP requests. The second public workflow passed 29 offline checks; the third passed 41 offline checks. All public exports require fresh configuration and testing on your own instance. No open-source license has been selected yet.
