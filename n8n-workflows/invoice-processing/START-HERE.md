# Altrix Automation Lab
## Tutorial 03 — Automated Invoice Processing with n8n

**Version 1.0 | January 2027 | Fictional practice only**

Learn to find a specific demo email, extract text from a PDF invoice, validate it, detect duplicate invoice identities, and archive approved samples in Google Drive with a Google Sheets register.

### Start in this order

1. Read [Setup and configuration](docs/SETUP.md).
2. Create a separate Google spreadsheet and a private Drive folder.
3. Import `Invoice-Register.csv` into a tab named `Invoices`. Keep the seed row.
4. Import `Altrix-Invoice-Processing.json` in n8n as a **new workflow**.
5. Connect your authorized Google credentials and enter the demo spreadsheet ID.
6. After approving the use of your own test mailbox, prepare only the fictional self-addressed messages described in the setup guide.
7. Keep `mode = 'preview'`. Execute through Manual Test and verify the result.
8. Follow [the test plan](docs/TESTING.md). Only use archive_demo with explicit approval for a single demonstration.

No paid API, AI model, OCR service, email-sending node, payment action, scheduled trigger, or activation is included. Use existing account allowances or a self-hosted n8n instance under your control; n8n Cloud is not assumed to be free indefinitely. Stop before any upgrade or charge.

**Never connect a production invoice mailbox or register.** This template accepts only the original five supplied fictional PDF files, not arbitrary invoice layouts.

[Read the complete README](README.md).
