---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/net-framework-updates-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vdlqMuYU+0PJR4XshjPm9Gaiddk="
last_modified: Sat, 05 Dec 2026 06:01:12 GMT
learn_updated_at: 2026-12-01T17:56:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/net-framework-updates-report
sha256: a820cd51aa8117d9e0a8356f106353ab1755f08fc9e4717339fda7419e4cc5d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# .NET Framework updates report

The .NET Framework update report provides a per-device view of the deployment status of a selected .NET Framework release. Use it to watch the deployment progress of an update across your tenant, which devices the update applies to, and which devices need attention.

Note

Windows Autopatch manages .NET Framework updates only for Windows 11 devices assigned to a Windows quality update policy.

Windows 10 devices enrolled in Extended Security Updates (ESU) continue to receive .NET Framework updates from Windows Update based on client-side settings. Therefore, they appear as *Not applicable* in this report. For more information, see [Windows quality updates and .NET Framework updates](/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview).

**To view the .NET Framework updates report:**

1. Go to the [Microsoft Intune admin center](https://intune.microsoft.com).
2. Navigate to **Reports** &gt; **Windows Autopatch** &gt; **Windows quality updates**.
3. Select the **Reports** tab.
4. Select **.NET Framework updates report**.
5. In the **.NET Framework release** dropdown list, select the release you want to review.
    Note

    The **.NET Framework release** list shows all .NET Framework updates that Microsoft published in the past six months, whether or not you deployed them in your tenant. The list matches the .NET Framework updates available on the **Manage updates** page in Microsoft Intune.
6. Select **Generate report**.

The data in this report refreshes every four hours with data received by your Windows Autopatch managed devices. See the date and time the report was generated at the top of the page. For more information about how often Windows Autopatch receives data from your managed devices, see [Data latency](/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-quality-and-feature-update-reports-overview#about-data-latency).

## Report information

### Update status summary

Each generated report includes a numeric summary of devices in each update status for the selected update. It appears above the device list. Use this report to review the following metrics.

| Metric | Description |
| --- | --- |
| **Needs review** | Devices that are waiting for admin approval. This status applies only if the selected update applies to the devices and only to policies that use manual approval. |
| **In progress** | Devices that are approved but that didn't install the update yet. Windows Autopatch offers the update to these devices. |
| **Installed** | Devices that installed the selected update successfully. |
| **Failed** | Devices that encountered an error while installing the update. |
| **Paused** | Devices that didn't install the update because an admin paused it. |
| **Applicable devices** | Devices assigned to a quality update policy that the selected update applies to. This count is the sum of **Needs review**, **In progress**, **Installed**, **Failed**, and **Paused**. Each device appears in only one of these status categories. |
| **Devices in quality update policies** | The total number of devices assigned to Windows quality update policies. |
| **Total devices** | The total number of devices in your tenant. |

Note

A .NET Framework update doesn't always apply to every device. Applicability depends on the device's Windows version and the .NET Framework versions included in the update.

The summary and the device list honor your scope tags and role-based access control (RBAC) permissions. If your permissions limit the data you can see, the report shows the message, *Some data is not available because of restricted permissions*.

### Report columns

The device list includes all devices in your tenant, regardless of whether the update applies to them. This means the report includes both devices that the selected update applies to and devices that it doesn't apply to.

To see only the devices that the update applies to, filter **Release applicability** to `Yes`.

The .NET Framework updates report includes the following default columns:

| Column name | Description |
| --- | --- |
| **Device name** | The name of the device. |
| **Release applicability** | Indicates whether the selected update applies to the device. `Yes` means that the device is assigned to a quality update policy, and the update applies to the device's Windows version. `No` means that the update doesn't apply to the device's Windows version, or the device isn't assigned to a quality update policy. |
| **Update status** | The current update state of the device for the selected update. Possible values include `Needs review`, `In progress`, `Installed`, `Failed`, `Paused`, and `Not applicable`. For definitions, see Update status values. |
| **Quality update policy** | The names of all quality update policies assigned to the device. If none, it shows as `None`. Select a policy name to open the policy in a new tab. |
| **Applies policy** | The quality update policy that offers and deploys the selected update to the device. If more than one policy offers the update, the first policy to offer it remains the applied policy. |
| **Last scan time** | The last time that the device scanned for updates. |
| **OS build** | The Windows version running on the device. |
| **Microsoft Entra device ID** | The Microsoft Entra device ID associated with the device. |
| **Alerts** | The number of active alerts on the device. |

### Update status values

The **Update status** column shows one of the following values for the selected update:

| Value | Description |
| --- | --- |
| **Needs review** | The update applies to the device and is waiting for admin approval. This status applies only to policies that use manual approval. |
| **In progress** | Windows Autopatch offered the update to the device after approval, but the device didn't install it yet. |
| **Installed** | The device installed the selected update successfully. |
| **Failed** | The device encountered an error while installing the update. |
| **Paused** | An admin paused the release before the device installed it. For more information, see [Pause a release](/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-windows-quality-update-overview#pause-a-release). |
| **Not applicable** | The selected update doesn't apply to the device. |

## Report options

The following report options are available:

| Option | Description |
| --- | --- |
| **View release details** | Select **View release details** to open the details of the selected update, such as severity and included KBs. This view is the same view that's available on the **Manage updates** page. |
| **Search** | Search the report by device name or Microsoft Entra device ID. |
| **Sort** | Select the column headings to sort the report data in ascending or descending order. |
| **Export** | Select **Export** at the top of the page to export the device list from this report into a CSV file. |
| **Filter** | Select **Add filters** to filter the results. You can filter every column except for **Microsoft Entra device ID**, including **OS build** and **Last scan time**. |
| **Columns** | Select **Columns** to add or remove columns from the report. Windows Autopatch saves your column selections for the next time you open the report. |
