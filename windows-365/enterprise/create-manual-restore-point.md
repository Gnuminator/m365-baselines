---
source: https://learn.microsoft.com/windows-365/enterprise/create-manual-restore-point
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "N6qIDkN5qqCv2wQ+JCPnbDvRbyw="
last_modified: Sat, 05 Dec 2026 08:16:03 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/create-manual-restore-point
sha256: 91e384754c9dd0573b02d22e4a96dd1db8a715f94636efcb15946a19de8372cc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a manual Cloud PC restore point in Windows 365

Cloud PC [restore points](restore-overview) can be manually created both singly and in bulk.

## Create a single manual restore point

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All devices** &gt; select a device &gt; **Restore points** &gt; **Create restore points**.
2. (Optiona) If you want to share the restore point to a storage account, select **Create new restore point for share**. If you do, you must also select a **Subscription**, **Storage account**, and **[Access tier](/en-us/azure/storage/blobs/access-tiers-overview)**.
3. Select **Create Restore Points** &gt; **Yes**.

The new restore point will be created. It may take up to an hour or more for the new restore point to appear in the list of restore points. Only one manual restore point can exist for a Cloud PC. If a restore point already exists for this Cloud PC it will be overwritten by the new restore point.

## Create multiple manual restore points in bulk

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All devices** &gt; **Bulk Device Actions**. ![Screenshot of bulk device actions.](media/restore-bulk/bulk-device-actions.png)
2. On the **Basics** page, select the following options:
    - **OS**: Windows
    - **Device type**: Cloud PCs
    - **Device action**: Create restore points
3. (Optional) If you want to share the restore point to a storage account, select **Create new restore point for share**. Then select the following options:
    - **Subscription**: One of your Azure subscriptions.
    - **Storage account**
    - **Access tier**
4. Select **Next**.
5. On the **Devices** page, choose **Select devices to include**.
6. In the **Select devices**, choose the Cloud PCs that you want to create manual restore points for &gt; **Select** &gt; **Next**.
7. On the **Review + create** page, confirm your choices &gt; **Create**.

The new restore points will be created. It may take up to an hour or more for the new restore points to appear in the list of restore points. If any of the selected Cloud PCs already have a restore point, the existing restore points will be overwritten.

You can bulk create restore points on up to 5,000 Cloud PCs at once.
