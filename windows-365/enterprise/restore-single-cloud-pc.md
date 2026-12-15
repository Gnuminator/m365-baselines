---
source: https://learn.microsoft.com/windows-365/enterprise/restore-single-cloud-pc
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LsP+eQCvPgMa6ORr/L/r75VRH+w="
last_modified: Sat, 05 Dec 2026 08:16:20 GMT
learn_updated_at: 2026-04-09T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/restore-single-cloud-pc
sha256: 67710e335bb63ba32ba0bbf40dd31ed5e26c6c6e61193ef6adfba4017eae6d2b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore a single Cloud PC to a previous state

You can use the Microsoft Intune admin center to restore a Cloud PC to a previous state.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **All Cloud PCs** &gt; choose the Cloud PC to restore.
2. Select **Restore** &gt; under **Select restore point**, select the point that you want to restore the Cloud PC to &gt; **Select**. Unhealthy snapshots are indicated in with the ![Image of unhealthy restore point warning icon](media/restore-overview/triangle.png) icon. Unhealthy snapshots can be used for restoring, but have a lower probability of a successful restore. ![Screenshot of selecting a restore point](media/restore-single-cloud-pc/select-restore-point.png)
3. In the confirmation dialog box, select **Restore**.

On the **All Cloud PCs** page, the status of the device will change to **Restoring** until it’s complete. ![Screenshot of Cloud PC restore status](media/restore-single-cloud-pc/restore-status.png)

On the user’s windows365.microsoft.com page, the Cloud PC will show as restoring until it’s complete. ![Screenshot of end user restore status](media/restore-single-cloud-pc/end-user-restore-status.png)
