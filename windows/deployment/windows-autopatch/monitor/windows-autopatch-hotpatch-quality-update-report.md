---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/windows-autopatch-hotpatch-quality-update-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pEkZGZH96+SEOAMQc+W2PfBSru4="
last_modified: Fri, 04 Dec 2026 15:34:45 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-hotpatch-quality-update-report
sha256: 6378891a22f2126e48b622a7fc554bea3dc3e012c6edbb6789de71ba979faa04
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hotpatch quality update report

The Hotpatch quality update report provides a per policy level view of the current update statuses for all devices that receive Hotpatch updates. For more information about Hotpatching, see [Hotpatch updates](../manage/windows-autopatch-hotpatch-updates).

**To view the Hotpatch quality update status report:**

1. Go to the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Reports** &gt; **Windows Autopatch** &gt; **Windows quality updates**.
3. Select the **Reports** tab.
4. Select **Hotpatch quality updates**.

Note

The data in this report is refreshed every four hours with data received by your Windows Autopatch managed devices. The last refreshed on date/time can be seen at the top of the page. For more information about how often Windows Autopatch receives data from your managed devices, see [Data latency](windows-autopatch-windows-quality-and-feature-update-reports-overview#about-data-latency).

## Report information

The Hotpatch quality update report provides a visual representation of the update status trend for all devices over the last 90 days.

### Default columns

The following information is available as default columns in the Hotpatch quality update report:

| Column name | Description |
| --- | --- |
| Quality update policy | The name of the policy. |
| Device name | Total number of devices in the policy. |
| Up to date | Total device count reporting a status of Up to date. For more information, see [Up to Date](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#up-to-date-devices). |
| Hotpatched | Total devices that successfully received a Hotpatch update. |
| Not up to Date | Total device count reporting a status of Not Up to date. For more information, see [Not Up to Date](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#not-up-to-date-devices). |
| In progress | Total device counts reporting the In progress status. For more information, see [In progress](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#up-to-date-sub-statuses). |
| % with the latest quality update | Percent of [Up to Date](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#up-to-date-devices) devices on the most current Windows release and its build number |
| Not ready | Total device count reporting the Not ready status. For more information, see [Not ready](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#not-up-to-date-devices). |
| Paused | Total device count reporting the Paused status. For more information, see [Up to Date](../operate/windows-autopatch-groups-windows-quality-and-feature-update-reports-overview#up-to-date-devices). |

## Report options

The following options are available:

| Option | Description |
| --- | --- |
| By percentage | Select **By percentage** to show your trending graphs and indicators by percentage. |
| By device count | Select **By device count** to show your trending graphs and indicators by numeric value. |
