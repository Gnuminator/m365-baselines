---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-user-storage-export
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tlgowrzaBZHaAwWFmeeYL0ziT4k="
last_modified: Sat, 05 Dec 2026 08:16:27 GMT
learn_updated_at: 2026-11-19T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-user-storage-export
sha256: 352fe515d544ba337d55ef84bbe3eda58ee5ec35b36fea95d94c800097faf7bf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Export User Experience Sync storage to Azure Storage (preview)

User Experience Sync export (preview) creates a VHD copy of a user's restore point in an Azure Storage account that you control. Use an export for an investigation, audit, legal hold, or offline data access.

Important

Exporting User Experience Sync storage is available in public preview.

Export doesn't change the user's active storage or remove the restore point.

## Prerequisites

Before you export user storage, make sure that you have:

- A User Experience Sync policy with user storage.
- A restore point for the user. For more information, see [Create a restore point](windows-365-flex-user-storage-restore#create-a-restore-point).
- An Azure Storage account in the destination subscription. For setup guidance, see [Set up your Azure storage account](place-cloud-pc-under-review#set-up-your-azure-storage-account).
- Permission to manage role assignments on the storage account for both the acting administrator and the Windows 365 service principal.
- Permission to manage User Experience Sync storage in Microsoft Intune.

An Azure network connection isn't required for export.

## Configure Azure Storage permissions

Assign these Azure roles at the destination storage-account scope:

| Principal | Required roles |
| --- | --- |
| Administrator who runs the export | Storage Account Contributor and Storage Blob Data Contributor. |
| Windows 365 service principal | Storage Account Contributor and Storage Blob Data Contributor. |

The service principal normally appears as **Windows 365**. In some older tenants, it might appear as **Cloud PC**.

For information about Azure Storage role assignments, see [Assign an Azure role for access to blob data](/en-us/azure/storage/blobs/assign-azure-role-data-access).

Note

The export wizard lists only subscriptions and storage accounts that the required permissions allow you to use. It doesn't show a permission error while you browse. Azure role assignments can take time to appear in the wizard.

## Export a restore point

To export user storage:

1. Sign in to the [Microsoft Intune admin center](https://intune.microsoft.com/).
2. Select **Devices**.
3. Under **Manage Windows 365 Cloud PCs**, select **Provision Cloud PCs**.
4. Select **Provisioning policies**.
5. Select the User Experience Sync policy.
6. Select **User storage**.
7. Select **Restore points**.
8. Select one or more users.
9. Select **Next**.
10. Select **Export to Azure storage account**.
11. Select the subscription.
12. Select the storage account.
13. Enter the container name.

## Verify the export

After the operation finishes:

1. Sign in to the [Azure portal](https://portal.azure.com/).
2. Open the destination storage account.
3. Confirm that the exported VHD is present.
4. Review the VHD access settings and retention controls for your investigation, audit, or legal requirements.

The export is a copy. The user's active storage and restore point remain available in Windows 365.

## Subscription or storage account isn't listed

The export wizard doesn't show a permission error when you browse for a destination. If the expected subscription or storage account isn't listed:

1. Confirm that the administrator has both required roles on the destination storage account.
2. Confirm that the Windows 365 service principal has both required roles on the same storage account.
3. Check whether the service principal appears as **Cloud PC** in the tenant.
4. Wait for recent role assignments to propagate.
5. Close and reopen the export wizard.

## Limitations

- Export uses the user's current restore point. Restore-point history isn't available.
- Export produces a VHD copy. Importing an exported VHD into User Experience Sync isn't supported.
- Export doesn't move or delete the source user storage.
- You manage access, retention, and deletion for exported VHDs in your Azure Storage account.
