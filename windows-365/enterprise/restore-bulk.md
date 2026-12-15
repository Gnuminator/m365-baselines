---
source: https://learn.microsoft.com/windows-365/enterprise/restore-bulk
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/BwvasLd7W0EvytaSCy7+682v+o="
last_modified: Sat, 05 Dec 2026 08:16:19 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/restore-bulk
sha256: caca74c8d25247092a31553dc15e7422540d82695f72c0a2bd94372edbf1467a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore multiple Cloud PCs in bulk

You can use the Microsoft Intune admin center to bulk restore multiple Cloud PCs.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All devices** &gt; **Bulk Device Actions**. ![Screenshot of bulk device actions](media/restore-bulk/bulk-device-actions.png)
2. On the **Basics** page, select the following options:
    1. **OS**: Windows
    2. **Device type**: Cloud PCs
    3. **Device action**: Restore
    4. **Specify date and time**: Choose a date and time. This setting defines the time that you’d like to restore the Cloud PCs to. The following options will help determine exactly which restore point that will be used.
    5. **Select restore point time range**: Choose one of the following options:
        - **Before specified date and time**: If you choose this option, the Cloud PCs will be restored to the closest restore point before the date and time you specified.
        - **After specified date and time**: If you choose this option, the Cloud PCs will be restored to the closest restore point after the date and time you specified.
        - **Whichever is closest (before or after specified date and time)**: If you choose this option, the Cloud PCs will be restored to the closest restore point to the date and time you specified.
    6. If you don't want to use unhealthy snapshots for the restore process, select **Skip unhealthy snapshots unless all snapshots are unhealthy for the selected time range**. Selecting this makes sure that the restore uses only healthy snapshots (if there's at least one healthy snapshot in the selected time range). If all snapshots are unhealthy, the one that matches the other criteria is used to attempt the restore. ![Screenshot of bulk device action restore](media/restore-bulk/bulk-device-action-restore.png)
3. Select **Next**.
4. On the **Devices** page, select the Cloud PCs that you want to restore &gt; **Next**.
5. On the **Review + create** page, confirm your choices &gt; **Create**.

On the **All Cloud PCs** page, the status of each device will change to **Restoring** until each is complete. ![Screenshot of Cloud PCs restore status](media/restore-bulk/cloud-pc-status.png)

On each user’s windows365.microsoft.com page, their Cloud PC will show as restoring until it’s complete. ![Screenshot of end user restore status](media/restore-single-cloud-pc/end-user-restore-status.png)
