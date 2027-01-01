# Changelog

## v1.0 — 2027-01-01

- Derived from the creator's manually tested private workflow export.
- Preserved all 14 functional nodes and original connections, including preview, reservation, recheck, Gmail digest and final Sent update.
- Removed credential references, private spreadsheet ID, hardcoded private recipient, instance metadata and Gmail webhook ID. Generated fresh node identifiers. Empty pinData.
- Seven color-coded stage notes; inactive by default, placeholder spreadsheet ID, blank owner inbox and demo clock retained.
- Public users configure their own approved inbox; single-address format validation still applies. Test mode still filters to demo lead IDs and source. Added integer range check for maxLeads.
- Aligned both Sheets read formats and both update modes to RAW values for consistent string handling. Original mappings retained.
- Included eight fixture rows, beginner setup, safe testing, troubleshooting, security/concurrency disclosure and offline validation.

The public import has not been executed against a real Google account; viewer-specific credential and integration testing remains necessary. No license has been selected.
