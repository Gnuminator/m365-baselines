---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-feature-update-status-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "R2EMvH68Vsmi0PlGiD/gCklg5Wk="
last_modified: Fri, 04 Dec 2026 04:59:42 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-feature-update-status-report
sha256: 66b5da4d39153caa071c33d7215d0e0283e6c89b9c5ffc7bb638d01e632f1b3c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Feature update status report

The Feature update status report provides a per device view of the current Windows OS upgrade status for all Intune devices.

**To view the Feature update status report:**

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Reports** &gt; **Windows Autopatch** &gt; **Windows feature updates (preview)**.
3. Select the **Reports** tab.
4. Select **Feature update status**.

## Report information

### Default columns

The following information is available as default columns in the Feature update status report:

| Column name | Description |
| --- | --- |
| Device name | The name of the device. |
| Deployment ring | The currently assigned Windows Autopatch deployment ring for the device. |
| Update status | The current update status for the device. For more information, see [Windows feature update statuses](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#windows-quality-and-feature-update-statuses). |
| Pause status | The current pause status. For more information, see [Pause and resume a release](../operate/windows-autopatch-groups-manage-windows-feature-update-release#pause-and-resume-a-release). |
| Current version | The current version or build number of the device. For more information, see [Windows Versions](/en-us/windows/release-health/release-information?msclkid=ee885719baa511ecb838e1a689da96d2). |
| Readiness | The device readiness evaluation status. For more information, see [Post-device registration readiness checks](../deploy/windows-autopatch-post-reg-readiness-checks). |
| Alerts | The summary of any alerts affecting the device. For more information, see [Device alerts](../operate/windows-autopatch-device-alerts). |

### Optional columns

The following information is available as optional columns in the Feature update status report:

| Column name | Description |
| --- | --- |
| Microsoft Entra device ID | The current Microsoft Entra ID recorded device ID for the device |
| Serial number | The current Intune recorded serial number for the device |
| Intune last check-in time | The last time the device checked in to Intune |
| Service State | The Service State provided from Windows Update |
| Service Substate | The Service Substate provided from Windows Update |
| Client State | The Client State provided from Windows Update |
| Client Substate | The Client Substate provided from Windows Update |
| Servicing Channel | The Servicing Channel provided from Windows Update |
| User Last Logged On | The last user who logged on as reported from Intune |
| Primary User UPN | The Primary User UPN as reported from Intune |
| Hex Error Code | The hex error provided from Windows Update |
| Feature Update Installed Time | The time the update was installed as reported from Windows Update |
| Servicing Channel | The Client Servicing Channel as defined in Windows Update |
| Phase | The phase as indicated from the Feature Update Release Scheduled |
| Release | The release the devices are associated with |

Note

The Service State, Service Substate, Client State, Client Substate, Servicing Channel, and Hex Error Code columns may not display any values. These columns are supplemental and might not display for all devices

## Report options

The following options are available:

| Option | Description |
| --- | --- |
| Search | Use to search by device name, Microsoft Entra device ID, or serial number |
| Sort | Select the **column headings** to sort the report data in ascending and descending order. |
| Export | Select **Export devices** at the top of the page to export data from this report into a CSV file. |
| Filter | Select **Add filters** or use the filters at the top of the report to filter the results. |
| Columns | Select a column to add or remove the column from the report. |
