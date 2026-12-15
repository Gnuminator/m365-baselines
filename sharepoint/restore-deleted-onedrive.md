---
source: https://learn.microsoft.com/sharepoint/restore-deleted-onedrive
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "eBH0N/mp6hLN0bl3t1eyVPgssPU="
last_modified: Fri, 04 Dec 2026 16:26:08 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/restore-deleted-onedrive
sha256: a3a427e2fca67101eb21dcfd4c1850f4fb976ae051c741b4836ea69e1eef4fd9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore a deleted OneDrive - SharePoint in Microsoft 365

When you delete a user in the Microsoft 365 admin center (or when a user is removed through Active Directory synchronization), the user's OneDrive is retained for the number of days you specify in the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219). (For info, see [Set the default file retention for deleted OneDrive users](set-retention).) The default is 30 days. During this time, other users can still access shared content. At the end of the time period, the OneDrive remains in a deleted state for 93 days and can only be restored by a SharePoint Administrator.

For info about using Files Restore to restore a OneDrive to a previous point in time, see [Restore your OneDrive](https://support.office.com/article/fa231298-759d-41cf-bcd0-25ac53eb8a15).

For info about restoring items from the recycle bin in OneDrive, see [Restore deleted files or folders](https://support.office.com/article/949ada80-0026-4db3-a953-c99083e6a84f).

## Restore a deleted OneDrive when the deleted user no longer appears in the Microsoft 365 admin center

If the user was deleted within 30 days, you can restore the user and all their data from the Microsoft 365 admin center. To learn how, see [Restore a user in Microsoft 365](/en-us/office365/admin/add-users/restore-user). If you deleted the user more than 30 days ago, the user will no longer appear in the Microsoft 365 admin center, and you need to use PowerShell to restore the OneDrive.

1. [Download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251).

    Note

    If you installed a previous version of the SharePoint Online Management Shell, go to Add or remove programs and uninstall "SharePoint Online Management Shell."
2. Connect to SharePoint as a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) in Microsoft 365. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
3. Determine if the OneDrive is available for restore.

    - If you know the URL of the OneDrive, run the following command:

        ```PowerShell
        Get-SPODeletedSite -Identity <URL>
        ```

        A user's OneDrive URL is based on their username. For example, `https://contoso-my.sharepoint.com/personal/user1_contoso_com`. You can find their username on the Active users (or Deleted users) page in the Microsoft 365 admin center.
    - If you don't know the URL of the deleted OneDrive, run the following command:

        ```PowerShell
        Get-SPODeletedSite -IncludeOnlyPersonalSite | FT url
        ```
    - If the OneDrive appears in the results, it can be restored.
4. Restore the OneDrive to an active state:

    ```PowerShell
    Restore-SPODeletedSite -Identity <URL>
    ```
5. Assign an administrator to the OneDrive to access the needed data:

    ```PowerShell
    Set-SPOUser -Site <URL> -LoginName <UPNofDesiredAdmin> -IsSiteCollectionAdmin $True
    ```

For more info about these cmdlets, see [Get-SPODeletedSite](/en-us/powershell/module/sharepoint-online/get-spodeletedsite) and [Restore-SPODeletedSite](/en-us/powershell/module/sharepoint-online/restore-spodeletedsite).

Note

When a OneDrive is restored, it continues to remain available until it's explicitly deleted.

## Permanently delete a OneDrive

After you recover the data you need from the OneDrive, we recommend that you permanently delete the OneDrive by running the following command:

```PowerShell
Remove-SPOSite -Identity <URL>
Remove-SPODeletedSite -Identity <URL>
```

Caution

When you permanently delete a OneDrive, you won't be able to restore it.
