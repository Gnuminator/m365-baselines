---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-exclude-device
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lyRQPlqn1hfI3wRqn6TqBBdScqc="
last_modified: Sat, 05 Dec 2026 09:00:35 GMT
learn_updated_at: 2026-05-14T21:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-exclude-device
sha256: a66c41ca256bb2b656aa8a58915f3cd0076f4ae455248c6db202cc6f2f57746e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Exclude a device

To avoid end-user disruption, excluding a device in Windows Autopatch only deletes the Windows Autopatch device record itself. Excluding a device can't delete the Microsoft Intune and/or the Microsoft Entra device records. Microsoft assumes you manage those devices yourself in some capacity.

When you exclude a device from the Windows Autopatch service, the device is flagged as **Excluded** so Windows Autopatch doesn't try to restore the device into the service again. The exclusion command doesn't trigger device membership removal from any other Microsoft Entra group, used with Autopatch groups.

Important

The Microsoft Entra team doesn't recommend appending query statements to remove specific device from a dynamic query due to dynamic query performance issues.

**To exclude a device:**

1. Sign into the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Go to **Devices** &gt; **Windows Update** &gt; **Monitor** &gt; **Autopatch Groups Membership**.
3. Select the device(s) you want to exclude.
4. Once a device or multiple devices are selected, select **Exclude device**.

Warning

When you exclude devices from the Windows Autopatch Device Registration group, or any other Microsoft Entra group, used with Autopatch groups doesn't exclude devices from the Windows Autopatch service.

## Only view excluded devices

You can view the excluded devices in the [**Autopatch groups membership report**](../deploy/windows-autopatch-register-devices#windows-autopatch-groups-membership-report) to make it easier for you to bulk restore devices that were previously excluded from the Windows Autopatch service.

**To view only excluded devices:**

1. Sign into the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Go to **Devices** &gt; **Windows Update** &gt; **Monitor** &gt; **Autopatch Groups Membership**.
3. Select the **Not Registered** tab.
4. Use **Add filters** and choose **Excluded** then **Apply**. Leave all other filter options unselected.

## Restore a device or multiple devices previously excluded

**To restore a device or multiple devices previously excluded:**

1. Sign into the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Go to **Devices** &gt; **Windows Update** &gt; **Monitor** &gt; **Autopatch Groups Membership**.
3. Select the **Not Registered** tab.
4. Select the device(s) you want to restore.
5. Once a device or multiple devices are selected, select the **Restore excluded device** option.
