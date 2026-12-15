---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/common-vulnerabilities-exposures-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nRTI2H0gUNTwkc1IMMbM0WADT1c="
last_modified: Fri, 04 Dec 2026 23:44:40 GMT
learn_updated_at: 2026-11-17T15:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/common-vulnerabilities-exposures-report
sha256: 1b623ceed7cb5c01c00e1f1a6d867defbfd48e99fd384d033928a1b1fd4af2d9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Common Vulnerabilities and Exposures (CVEs) report

This report provides visibility into Common Vulnerabilities and Exposures (CVEs) detected across Windows Autopatch-managed devices, including remediation status and severity distribution.

**To view the Common Vulnerabilities and Exposures (CVEs) report:**

1. Go to the [Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Navigate to **Reports** &gt; **Windows Autopatch** &gt; **Windows quality updates**.
3. Select the **Reports** tab.
4. Select **Common Vulnerabilities and Exposures (CVEs)**.

Note

The data in this report is refreshed every two hours with data received by your Windows Autopatch-managed devices. For more information about how often Windows Autopatch receives data from your managed devices, see [Data latency](windows-autopatch-windows-quality-and-feature-update-reports-overview#about-data-latency).

## Report information

The CVEs report in Windows Autopatch delivers comprehensive visibility into all Windows CVEs. Use it to track vulnerabilities that are addressed by or pending the most recent Windows updates. Devices pending updates within your environment remain exposed to specific CVEs. This actionable insight empowers organizations to prioritize update deployment, reduce risk, and maintain a robust security posture.

For each vulnerability, the report links directly to the Microsoft knowledge base (KB) articles, also known as release notes, for corresponding Windows updates. These links enable IT teams to quickly access detailed remediation guidance.

Note

The scope of this report is CVEs that are related to Windows OS.

## Default columns

The following information is available as default columns in the CVEs report:

| Column name | Description |
| --- | --- |
| CVE Name | The unique identifier for the vulnerability. Each CVE ID in the list is hyperlinked to the official Microsoft Security Response Center (MSRC) page for detailed information. |
| Release | The Windows update that includes the fix for the CVE. It has the date format of YYYY.MM, followed by a letter indicating the week of the month, such as B for a second week of the month. |
| CVE Base Score | [Common Vulnerability Scoring System](https://www.first.org/cvss/) (CVSS) base score for the vulnerability. |
| Exploited | A Yes/No flag indicating whether the vulnerability is known to be publicly exploited or disclosed at the time of release. |
| KB Article | One or more hyperlinked KB articles of the Windows update that fixes the CVE. These links take you to the release notes for that update. |
| Devices Missing Update | Number of devices that don't yet have the update that fixes this CVE. |
| Published | Release date of the Windows update that fixes the CVE. |

The report provides an option to drill down to view the entire list of devices that are missing a specific CVE fix.

## Benefits

The CVEs report:

- Provides improved security visibility and control for Windows Autopatch customers.
- Helps reduce risk by ensuring critical Windows updates are applied.
- Makes Windows CVEs more accessible and integrated into device management.

## Prerequisites

- This report is available to all Windows Autopatch customers.
- No special licensing is required.
