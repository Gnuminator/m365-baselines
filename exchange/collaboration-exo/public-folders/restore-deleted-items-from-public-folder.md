---
source: https://learn.microsoft.com/exchange/collaboration-exo/public-folders/restore-deleted-items-from-public-folder
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "eAHGX6kTuqfLbBxFwOjeQba1seY="
last_modified: Thu, 10 Dec 2026 01:08:32 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/collaboration-exo/public-folders/restore-deleted-items-from-public-folder
sha256: 6cc20ec5abc78b0d57a865fb877b4b7ee3c6fe0cc293524afb03051e8b6ae940
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore deleted items from public folder in Exchange Online

The items deleted from public folders are stored in the recoverable items (dumpster) of public folder until the retention period is over.

## Permissions required

The user restoring items from the public folder must have at least the `Author` public folder client permission assigned. For more information on public folder client permissions, see [Add-PublicFolderClientPermission](/en-us/powershell/module/exchangepowershell/add-publicfolderclientpermission).

## Restore deleted items from public folder

1. In outlook, under **Public Folders**, select the folder from which items were deleted, and click **Recover Deleted Items**.

    ![recover deleted items.](../../exchangeonline/media/restore-pf-imag1.png)
2. Select the item to be restored, ensure **Restore Selected Items** option is selected and click **Ok**.

    ![restore selected items.](../../exchangeonline/media/restore-pf-imag2.png)
3. The item is restored.

    ![restored.](../../exchangeonline/media/restore-pf-imag3.png)

Note

To enable the **Recover Deleted Items** option for non-mail type (for example: Calendar, Contact, Tasks) of public folders, see [Can't recover deleted items from a non-mail public folder](/en-us/outlook/troubleshoot/user-interface/cannot-recover-deleted-items-from-non-mail-public-folder).
