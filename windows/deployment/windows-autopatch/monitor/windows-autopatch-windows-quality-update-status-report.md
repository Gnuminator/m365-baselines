---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-quality-update-status-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "a5Eb+NzknmNmI0q985oBDb79GAM="
last_modified: Fri, 04 Dec 2026 15:35:49 GMT
learn_updated_at: 2026-10-03T02:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-quality-update-status-report
sha256: 8049ee31a2987a183b3c22c28e32a752331a582cc22ab8c21eb9b001279dea44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Quality update status report

The Quality update status report provides a per-device view of the current update status for all Microsoft Intune devices.

**To view the Quality update status report:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).

1. Navigate to **Reports** &gt; **Windows Autopatch** &gt; **Windows quality updates**.

1. Select the **Reports** tab.

1. Select **Quality update status**.

Note

The data in this report refreshes every four hours with data received by your Windows Autopatch managed devices. See the last refreshed date and time at the top of the page. For more information about how often Windows Autopatch receives data from your managed devices, see [**Data latency**](windows-autopatch-windows-quality-and-feature-update-reports-overview#about-data-latency).

## Report information

### Default columns

The Quality update status report includes the following default columns:

| **Column name** | **Description** |
| --- | --- |
| Device name | The name of the device |
| Update status | The current update state of the device Possible values include: - **Up to date**: Device is on the latest monthly security update. - **In progress**: Device is in the process of installing the latest monthly security update and is still within the compliance window. - **Not up to date**: Device is missing the latest monthly security update and is past the compliance date. |
| Target compliance | The date by which the device is expected to install the latest monthly security update to remain compliant. Calculated as: - For auto-approved or Update ring policy devices: **Release date + Deferral days + Deadline days** - For manually approved releases: **Approval date + Deadline days** If any setting parameter is missing, the value is **Not applicable**. |
| Target release | The latest approved quality update that the device is expected to install. If no release is approved, it shows as **Not available**. For devices in Update ring policies, this is the latest available monthly security update. |
| Installed release | The most recent quality update actually installed on the device |
| Autopatch group | The Windows Autopatch group to which the device belongs |
| Update ring policy | The Update ring policy assigned to the device. If none, it shows as **None assigned**. |
| Quality update policy | The name(s) of the quality update policy/policies assigned to the device. If none, it shows as **None assigned**. Multiple policies appear in order of assignment. |
| Hotpatch readiness | Indicates if the device is ready for hotpatch updates. |
| Build number | The current version or build number of the device. For more information, see [Windows Versions](/en-us/windows/release-information/release-information). |
| Readiness | The device readiness evaluation status. For more information, see [Post registration device readiness checks](../deploy/windows-autopatch-post-reg-readiness-checks). |
| Alerts | The summary of any alerts affecting the device. For more information, see [Device alerts](alerts-remediations). |
| Applied policy | Effective policy applied to the device. |

#### Optional columns

**The following information is available as optional columns in the Quality update status report:**

| **Column name** | **Description** |
| --- | --- |
| Microsoft Entra device ID | The Microsoft Entra device ID associated with the device |
| Serial number | The current serial number for the device recorded in Microsoft Intune |
| Intune last check-in time | The last time the device checked in to Intune |
| Hotpatched | Whether the latest installed release is a hotpatch update. |
| Service state\* | The service state provided from Windows Update |
| Service substate\* | The service substate provided from Windows Update |
| Client state\* | The client state provided from Windows Update |
| Client substate\* | The client substate provided from Windows Update |
| Servicing channel\* | The servicing channel provided from Windows Update |
| Primary user UPN | The user principal name (UPN) for the primary user as reported from Intune |
| Hex error code\* | The hex error code provided from Windows Update |
| Quality update installed time | When the update was installed as reported from Windows Update |

Note

 \*Supplemental columns might not appear for all devices or might not display any values. These columns include Service state, Service substate, Client state, Client substate, Servicing channel, and Hex error code.

### Report options

**The following report options are available:**

| **Option** | **Description** |
| --- | --- |
| Search | Search the report by device name, Microsoft Entra device ID, or serial number. |
| Sort | Select the **column headings** to sort the report data in ascending or descending order. |
| Export | Select **Export devices** at the top of the page to export data from this report into a CSV file. |
| Filter | Select **Add filters** or use the filters at the top of the report to filter the results. |
| Columns | Select a column to add or remove the column from the report. |
