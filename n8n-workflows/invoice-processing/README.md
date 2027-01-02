# Automated Invoice Processing with n8n
### Altrix Automation Lab · Practical business automation · Tutorial 03

A safe, manual-first demonstration of Gmail → PDF extraction → validation → duplicate check → Google Sheets + Google Drive.

[Written tutorial on Altrix Web](https://altrixweb.com/automation-lab/invoice-processing/) · [Download the complete free starter kit (ZIP)](https://altrixweb.com/wp-content/uploads/2027/01/Altrix-Invoice-Processing-Viewer-Starter-Kit-v1.0.zip) · [Watch Tutorial 3 on YouTube](https://youtu.be/rZFwIzwIR1k) · [Subscribe to Altrix Automation Lab](https://www.youtube.com/@AltrixAutomationLab)

Start with [START-HERE.md](START-HERE.md). The kit uses no paid AI API; service account and hosting limits may apply.

## Workflow map

```text
Manual Test → Configure → Find Demo Email → Select Demo Message
 → Download Demo Attachment → Normalize Attachment
    ├─ attachment rejected → Attachment Review
    └─ exact sample PDF → Extract PDF Text → Parse Invoice
                           ├─ invalid → Invoice Review
                           └─ valid → Read Register → Check Duplicate
                              ├─ preview / duplicate / review → stop
                              └─ explicitly approved new invoice
                                 → Prepare Reservation → Reserve Pending Row
                                 → Re-read Register → Verify Reservation
                                 → Archive PDF → Prepare Archived Update
                                 → Mark Archived → Confirm Register → Archive Result
```

## What's included

| File | Purpose |
|---|---|
| [Altrix-Invoice-Processing.json](Altrix-Invoice-Processing.json) | Importable inactive workflow |
| [Invoice-Register.csv](Invoice-Register.csv) | 13-column demo register, including mandatory sentinel |
| [invoices/Altrix-Demo-Invoice-01.pdf](invoices/Altrix-Demo-Invoice-01.pdf) | New valid invoice, INR 12,500 |
| [invoices/Altrix-Demo-Invoice-02.pdf](invoices/Altrix-Demo-Invoice-02.pdf) | New valid invoice, INR 4,800 |
| [invoices/Altrix-Demo-Invoice-03.pdf](invoices/Altrix-Demo-Invoice-03.pdf) | New valid invoice, INR 8,500 |
| [invoices/Altrix-Demo-Invoice-04.pdf](invoices/Altrix-Demo-Invoice-04.pdf) | Duplicate of invoice 01 by business key |
| [invoices/Altrix-Demo-Invoice-05.pdf](invoices/Altrix-Demo-Invoice-05.pdf) | Missing total, manual review |
| [docs/SETUP.md](docs/SETUP.md) | Beginner walkthrough and node settings |
| [docs/TESTING.md](docs/TESTING.md) | Controlled tests and expected results |
| [docs/SECURITY.md](docs/SECURITY.md) | Limitations, recovery and source references |
| [tests/](tests/) | Fixture integrity manifest, extracted text, executable logic tests and results |

All five PDFs are fictional, text-based and explicitly not payable. The invoice key combines supplier code and invoice number, rather than filename or email subject. The workflow uses exact sample file bytes to prevent accidental processing of real PDFs. It is therefore intentionally unsuitable for production invoices.

## Modes

- **preview** (default): reads matching demo Gmail and, for valid invoices, the separate register. Doesn't upload or mutate the sheet.
- **archive_demo**: requires an explicit approval string and a private folder ID. Reserves one new fictional invoice, verifies the reservation, uploads one PDF, then marks the row Archived.
- No live mode, no schedule, no outgoing messages, no deletion or payments.

The reservation helps avoid sequential duplicate processing. Google Sheets is not an atomic locking database; concurrent runs are not supported. Errors leaving Pending need human reconciliation, not automatic retries.

## Setup
Open [START-HERE.md](START-HERE.md), then [SETUP.md](docs/SETUP.md). The expected results are in [TESTING.md](docs/TESTING.md).

## Verification
The included Node.js harness executed the imported workflow's Code-node JavaScript against actual PDF text extracted by Poppler, with mocked n8n context and binary helper. It passed 41 checks. Re-run locally with `node tests/validate.mjs` from this folder. See the [offline report](tests/TEST-RESULTS.txt) and [fixture manifest](tests/fixture-manifest.json). The offline harness is not a live n8n or Google integration test; validate the import and credentials in your own environment.

The tutorial documents one controlled case-01 archive (one invoice row, excluding the seed, and one original PDF; INR 12,500), followed by a sequential duplicate test with no additional writes. The case-05 manual review uses fixture-based validation, not fresh Gmail retrieval. Cases 02–04 are supplied practice/offline scenarios. Concurrent runs and arbitrary invoice formats are not certified.

The website ZIP was verified with SHA-256 `959f0fc79d5862b1c64b15e9274558e6e1e66738f0cf03e415054985ae87c61d`. All workflow, PDF, CSV, documentation and test files are unchanged from that archive except this README, enhanced with repository links and demonstration scope.

## Official documentation
See [SECURITY.md](docs/SECURITY.md) for official node documentation.

Altrix Automation Lab · https://www.youtube.com/@AltrixAutomationLab · https://altrixweb.com/

No new license selected in this kit.
