---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/windows-update-status-risk-reports-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tbQYwETjG14YJK/w/kbLx2hYf5w="
last_modified: Sat, 05 Dec 2026 09:00:42 GMT
learn_updated_at: 2026-11-11T00:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-update-status-risk-reports-overview
sha256: a70c3abb5059666407f15d9942c13f467cf7100e7c0d43cef38af7557366d658
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows update status and risk reports overview

## Prerequisites

Windows Autopatch requires and uses Windows diagnostic data to display device update statuses in Autopatch reports.

- Service states and substate data are included for all devices configured for Windows quality and feature updates. No data collection configuration is required.
- Client and substate data are collected from devices only if Windows data collection data is properly configured.

This data collection configuration method using Windows diagnostic data in Intune is shared across Autopatch reports. To support Autopatch reporting, you must configure the **Enable Windows diagnostic data collection** settings from devices at the **Required** or higher level.

## Report Access

Users with the following permissions can access the reports:

- Intune Service Administrator
- Global Reader
- Services Support Administrator
- Policy and Profile Manager
- Read Only Operator
- Help Desk Operator

### Permissions and scope to view reports

To view Windows Update reports, you must be assigned an Intune role with the **Device Configuration** &gt; **View reports** permission. The following built-in roles include this permission:

- Policy and Profile Manager
- Read Only Operator
- Helpdesk Operator

The following roles have **Reports** &gt; **Read** permissions to access Windows Autopatch reports. These permissions are included in the following built-in roles:

- Windows Autopatch Administrator
- Windows Autopatch reader

The report displays data based on device scope tags only. Therefore, Windows Update reports might include Update policies and Autopatch group information that aren't in the same scope as the device. For more information, see role-based access control in Windows Autopatch.

To ensure accurate display of information, ensure that the Autopatch groups and update policies are accurately assigned to the same scope on the device.

## Data source and latency

The data source for these reports is Windows diagnostic data and Microsoft Intune. The data typically uploads from enrolled devices every hour. Then, the data is processed in batches before being made available in Windows Autopatch. The maximum end-to-end latency is approximately four hours.

## Windows update status and risk reports

These reports show an overview of how quickly your organization is applying Windows updates and whether your devices are following Microsoft's recommended update timelines. It shows which Windows feature and quality updates are installed across your device estate and classifies each device as Current, Exposed, or Critical based on how quickly it receives the latest security update and whether its Windows version is still supported.

Additionally, the report evaluates your existing update policies against these recommendations and highlights changes that can help you patch faster and achieve a more secure configuration. When policies are identified as Exposed or Critical, you may take action to adjust the rollouts according to the recommendations provided and prioritize based on device impact.

### Feature update risk assessments

**Current:** Devices running a version of Windows with at least three months of support remaining

**Exposed:** Devices running a version of Windows that reaches end of support within three months

**Critical:** Devices running a version of Windows that is out of support and not enrolled in Extended Security Updates (ESU)

### Quality update risk assessments

**Current:** Devices on the latest security update within three days of update release

**Exposed:** Devices not on the latest security update within three to seven days of release

**Critical:** Devices not on the latest security update within seven days of release
