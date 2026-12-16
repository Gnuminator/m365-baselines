---
source: https://learn.microsoft.com/exchange/hybrid-deployment/remove-completed-migration-batches
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "JDttqGXn50w6JrKeVy86O/PuHU4="
last_modified: Thu, 10 Dec 2026 01:09:48 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/hybrid-deployment/remove-completed-migration-batches
sha256: 969c6d872847bd214eb96f91294e1298b97ae2ac661775d27b83b228e5dab412
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remove completed migration batches

After the "mailbox moves" process has been completed, we recommend removing the completed migration batches to minimize the likelihood of errors if the same users are moved again.

You can remove a migration batch using the following methods:

- EAC
- PowerShell

## EAC

To remove a completed migration batch using EAC (Exchange Online EAC or on-premises EAC), perform the following steps:

1. Go to **Home** &gt; **Migration**. The **Migration batches** page appears.
2. Select a completed migration batch that has the value **Completed** under the column titled **Status**. The dialog containing the details of the migration batch displays.
3. Select the **Delete** icon on the dialog. A prompt displays, seeking confirmation of whether the user wants to delete the migration batch.
4. Select **Confirm**. A notification message that reads **Operation successful** is displayed, indicating that the migration batch has been successfully deleted.

## PowerShell

For information on how to delete a migration batch using PowerShell, see [Remove-MigrationBatch](/en-us/powershell/module/exchangepowershell/remove-migrationbatch).
