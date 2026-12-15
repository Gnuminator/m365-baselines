---
source: https://learn.microsoft.com/windows-365/enterprise/cross-region-disaster-recovery-activate
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "byQVcW7ygcvsJDCPSxvpZP0oE4g="
last_modified: Sat, 05 Dec 2026 08:16:03 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/cross-region-disaster-recovery-activate
sha256: dedaa868519d31d9eb6d62f030eaa10c5e321b8dfe89acaca194bc8396dddada
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Activate/deactivate cross region disaster recovery in Windows 365.

If there’s a regional outage, you must determine whether to activate [cross region disaster recovery](cross-region-disaster-recovery). Before doing so, you must [set up cross region disaster recovery](cross-region-disaster-recovery-set-up).

Using bulk actions, you can activate/deactivate cross region disaster recovery for individual devices or devices for all users in a group.

Activating cross region disaster recovery moves users to a new Cloud PC in a temporary region. Users can’t access their Cloud PCs until the move is complete. Until the cross region disaster recovery is deactivated, users work from a Cloud PC in this region.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Check the [Cloud PCs cross region disaster recovery status](cross-region-disaster-recovery-report) report. If there are errors, work to correct them before continuing.
3. Select **Devices** &gt; **All devices** &gt;**Bulk device actions**.
4. On the **Basics** page, select the following options:

    - **OS**: Windows
    - **Device type**: Cloud PCs
    - **Device action**: Optional disaster recovery
5. For **Action type**, select one of the following options:

    - **Activate cross region disaster recovery**
    - **Deactivate cross region disaster recovery**. It may take up to one hour for the transfer back to the primary Cloud PC to complete. During this time, the user may continue to use their temporary backup Cloud PC. When the transfer completes, the user sign back into their primary device within a few minutes.
6. Select **Next**.
7. On the **Devices** page, select individual Cloud PCs or a group of Cloud PCs. When you select devices, only devices that are currently appropriate appear in the list. If you want to deactivate all devices that are currently Activated, you can select the box to select all devices.
8. Select **Next**.
9. On the **Review + create** page, select **Create**.
