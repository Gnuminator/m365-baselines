---
source: https://learn.microsoft.com/exchange/mailbox-migration/completion-gspace-migration-batch
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "7VMSACPlV/mChanLsvoquo/iqsQ="
last_modified: Thu, 10 Dec 2026 01:10:16 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/completion-gspace-migration-batch
sha256: 23ee2e6e73b3cbe35b3341766f7ecccdc1158d2aefa73d957e966d1cbc9b224e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Completion of migration batch in Exchange Online

Based on whether you're using EAC, or PowerShell cmdlets to perform the migration, the completion process differs.

## Finalizing your migration

After you have successfully migrated all of your Google Workspace users to Microsoft 365 or Office 365, you can switch your primary MX record to point to Microsoft 365 or Office 365. The update to the MX record propagates slowly, taking up to the length of time in the record's previous TTL (time to live). At this point, you're free to decommission your source Google Workspace tenant.
