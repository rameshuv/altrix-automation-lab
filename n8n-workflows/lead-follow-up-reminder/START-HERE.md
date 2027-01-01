# Start here — in five steps

1. **Extract the ZIP** to a folder. Do not import the ZIP into n8n.
2. Open Google Sheets and create a **new, private demo spreadsheet**. Import Leads-Demo.csv (File → Import → Upload). Turn off conversion of text to numbers, dates and formulas if offered. Rename the tab **Leads**. Confirm 13 columns and 8 data rows; ISO UTC dates must remain exactly as text.
3. Open n8n and create a **new workflow**. From the workflow menu choose Import from File; select Altrix-Lead-Follow-up-Reminder.json. Do not publish or activate.
4. Open Configure, replace only REPLACE_WITH_DEMO_SPREADSHEET_ID with the ID between /d/ and /edit in your new spreadsheet URL. Keep mode 'preview', ownerEmail blank and demoClock unchanged. Connect your personal Sheets credential on all four Google Sheets nodes (use your own permitted account).
5. Start a fresh run from Manual Test (not Hourly Schedule, not an individual write/email node). Inspect Select Overdue Leads: dueCount 2, selectedCount 2, sendAllowed false; verify Preview or Nothing Due runs and there are no writes.

Stop here for a safe, useful demo. Read [setup](docs/SETUP.md) and [testing](docs/TESTING.md) before attempting a controlled email to your own inbox. Never set the To field to a customer's address.
