---
source: https://learn.microsoft.com/exchange/mailbox-migration/completion-gspae-migration-batch-powershell
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Dia6eni9dHLoT+hrrgnLOw16ORw="
last_modified: Thu, 10 Dec 2026 01:10:16 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/completion-gspae-migration-batch-powershell
sha256: 1cbd92ba5d528a09197ec362ffa7b1dffc6d6c6ca2d53b2bb9bc74fb862e3267
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Completion of migration batch in Exchange Online PowerShell

In PowerShell, when the migration batch has reached the state of **Synced**, it needs to be completed by running the `Complete-MigrationBatch` cmdlet.

Note

When the batch starts, all the users to be migrated will be converted from MailUsers to Mailboxes. The Microsoft 365 or Office 365 Exchange license must be assigned only after this moment. You have 30 days to assign the license.

During completion, another incremental sync is run to copy any changes that have been made to the Google Workspace mailbox. Additionally, the forwarding address that routes mail from Office 365 to Google Workspace is removed, and a forwarding address that routes mail from Google Workspace to Office 365 is added.

Note

Forwarding addresses are not needed when doing a cutover migration from Google Workspace to Exchange Online.
