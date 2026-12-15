---
source: https://learn.microsoft.com/windows-365/enterprise/share-restore-points-storage
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CKs7pqQOuomzhtCG46/3QHSaM1k="
last_modified: Sat, 05 Dec 2026 08:16:21 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/share-restore-points-storage
sha256: 277890885a5f41e548bb5ea60fe42685bee1abff23debe3697c7654c31997db6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Share Cloud PC restore points to storage

Cloud PC [restore points](restore-overview) can be shared to a storage account both for single Cloud PCs and in bulk.

You might want to share (move or copy) a Cloud PC and its contents to:

- Create a geographically distributed copy of a Cloud PC.
- Make a copy of a cloud PC during the off-boarding process.
- Get a historical view of a Cloud PC (vs current) for eDiscovery.
- Create a VHD that can be mounted on a physical device.

## Requirements

Before you share a restore point, create and configure an Azure storage account for Windows 365. For complete requirements, see [Requirements for Azure storage accounts used with Windows 365](requirements-azure-storage-accounts).

## Share a single restore point

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All Cloud PCs** &gt; select a device &gt; **Restore points** &gt; Fore restore point, select the ellipses (**...**) &gt; **Share**.
2. Select the **Subscription**, **Storage account**, and **Access tier**. For guidance on choosing a tier, see [Storage tiers and performance considerations](requirements-azure-storage-accounts#storage-tiers-and-performance-considerations).
3. Select **Share**.

A folder is created in the storage account. The folder name is identical to the Cloud PC name. The folder contains a VHD copy of the Cloud PC device disk.

## Share multiple restore points in bulk

Note

Share no more than 3,000 restore points to the same Azure storage account at one time. Larger batches can time out.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All devices** &gt; **Bulk Device Actions**. ![Screenshot of bulk device actions.](media/restore-bulk/bulk-device-actions.png)
2. On the **Basics** page, select the following options:
    1. **OS**: Windows
    2. **Device action**: Share Cloud PC restore point to storage
    3. **Specify date and time**: Choose a date and time. This setting defines the Cloud PC restore point time that you’d like to share. The following options help determine exactly which restore point is used for each of the Cloud PCs you select.
    4. **Select restore point time range**: Choose one of the following options:
        - **Before specified date and time**: Share the closest Cloud PC restore point before the date and time you specified.
        - **After specified date and time**: Share the closest Cloud PC restore point after the date and time you specified.
        - **Whichever is closest (before or after specified date and time)**: Share the Cloud PC restore point closest to the date and time you specified.
3. Select the **Subscription**, **Storage account**, and **Access tier**. For guidance on choosing a tier, see [Storage tiers and performance considerations](requirements-azure-storage-accounts#storage-tiers-and-performance-considerations). Then select **Next**.
4. On the **Devices** page, choose **Select devices to include**.
5. In the **Select devices**, choose the Cloud PCs that you want to share restore points for &gt; **Select** &gt; **Next**.
6. On the **Review + create** page, confirm your choices &gt; **Create**.

For each Cloud PC restore point shared, a folder is created in the storage account. The folder name is identical to the Cloud PC name. The folder contains a VHD copy of the Cloud PC device disk.
