# Altrix Automation Lab

**Practical Automation for Real Businesses**

Hands-on n8n tutorials and sample workflows for business automation, lead management, Google Sheets, Gmail, webhooks and API integrations. Each project includes example files and practical setup instructions.

[Watch the YouTube tutorial](https://youtu.be/8fRY_l1SIco) · [Automation Lab resource hub](https://altrixweb.com/automation-lab/) · [Subscribe on YouTube](https://www.youtube.com/@AltrixAutomationLab)

## Customer Lead Notification — n8n + Google Sheets + Gmail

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

## About

Altrix Automation Lab makes business automation accessible through practical examples. Explore [Altrix Web](https://altrixweb.com/) for professional automation and web development services.

## Safety and scope

These files are learning examples, not production-ready deployments. They contain placeholder configuration and fictional customer data. No AI API is needed; n8n hosting and third-party service plans may have limits or costs. Use your own authorized accounts and never commit credentials, private endpoints or real customer details. See the project guide for production considerations.

The original workflow was tested with valid and invalid HTTP requests; the public export requires fresh configuration and testing on your own instance. No open-source license has been selected yet.
