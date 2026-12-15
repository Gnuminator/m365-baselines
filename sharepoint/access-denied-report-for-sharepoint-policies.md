---
source: https://learn.microsoft.com/sharepoint/access-denied-report-for-sharepoint-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZJjXvU5aMp71oHF85WF0sAy0ofs="
last_modified: Fri, 04 Dec 2026 19:26:13 GMT
learn_updated_at: 2026-12-04T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/access-denied-report-for-sharepoint-policies
sha256: 07c5c6cc0885b6be414cf2db8e7b07ede9cbdc23355b2cc6aabfac3b71d7f1fe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Access denied report for SharePoint policies (preview) - SharePoint in Microsoft 365

The access denied report helps administrators identify SharePoint and OneDrive access denials, the affected sites and users, and the policy responsible for each blocked action. SharePoint Administrators and Global Administrators can generate the report in the SharePoint admin center or by using the SharePoint Online Management Shell.

This report provides insights into access denials; it doesn't change your configured access policies.

Note

This report is in public preview and might not be available in every tenant.

## Supported policies

The report supports the following policies:

- Restricted access control.
- Unmanaged device.
- Information barrier.
- Restricted domain.
- Restricted access for OneDrive sites.
- IP address-based access policy.
- Authentication context.
- Sensitive by default.
- Block download for Microsoft 365 groups.
- Data loss prevention with device restrictions.
- Block download file type.
- Block access from everyone.
- Data loss prevention.

## Report details

- **Report frequency:** You can generate a new report at most once every 24 hours through the SharePoint admin center or PowerShell.
- **Reporting period:** Reports cover the last 28 days. Custom reporting periods aren't supported.
- **Policy filtering:** The SharePoint admin center report covers all supported policies and can't be run for a specific policy. To filter the access denied report to a specific policy, use the `-PolicyName` parameter in PowerShell.
- **Report history:** The SharePoint admin center displays only the latest completed report. You can list, view, and download previously completed reports in PowerShell using their report IDs.

## Before you begin

Your tenant needs a SharePoint Advanced Management (SAM) license or a Microsoft 365 Copilot license to run the access denied report.

To use PowerShell, use a supported version of the SharePoint Online Management Shell and connect to your tenant's SharePoint administration endpoint:

```powershell
Connect-SPOService -Url "https://<tenant>-admin.sharepoint.com"
```

Replace `<tenant>` with your tenant name.

## View the report in the SharePoint admin center

1. In the SharePoint admin center, expand **Reports**, and then select **Content policy analytics**.
2. Select **Run new report**.
3. After the report is available, review the sites with the highest access-denial activity.
4. Select **Download detailed report** to download a CSV file for analysis of the affected sites, users, and policies.

[![Screenshot of the access denied report on the Content policy analytics page in the SharePoint admin center.](sharepointonline/media/content-policy-analytics-access-denied-report.png)](sharepointonline/media/content-policy-analytics-access-denied-report.png#lightbox)

Although the description in the screenshot refers to "restricted site access," the report covers all the policies listed in Supported policies.

## Understand report information

The access denied report shows sites with the highest access-denial activity and identifies the policy responsible for each blocked action. The report displays the following information:

- **Site name**.
- **URL**.
- **Site sensitivity**.
- **Site type**.
- **Access denials**.
- **Unique users denied access**.
- **Policy**.

The detailed CSV report includes a **Policy** column. If you use scripts or downstream tools to process reports, review how they handle this column.

## Generate and manage reports with PowerShell

Use `Start-SPORestrictedAccessForSitesInsights` to generate an access denied report and `Get-SPORestrictedAccessForSitesInsights` to list reports, check their status, view denials, or download the detailed report.

### Generate a report for all supported policies

Omit `PolicyName` to generate an all-policy access denied report:

```powershell
Start-SPORestrictedAccessForSitesInsights -ActionsBlockedByPolicy
```

### Generate a report for a specific policy

Use `PolicyName` to filter a report to any one of the supported policies. Policy name matching is case-insensitive. Avoid leading or trailing spaces in the policy name.

For example, to generate a report for Restricted access for OneDrive sites:

```powershell
Start-SPORestrictedAccessForSitesInsights -ActionsBlockedByPolicy -PolicyName "Restricted access for OneDrive sites"
```

To generate a report for Restricted access control:

```powershell
Start-SPORestrictedAccessForSitesInsights -ActionsBlockedByPolicy -PolicyName "Restricted access control"
```

### List reports and check status

List generated reports with their IDs, creation times in UTC, and statuses:

```powershell
Get-SPORestrictedAccessForSitesInsights -ActionsBlockedByPolicy | Format-Table Id,CreatedDateTimeInUtc,Status
```

### View and download denials

After the report completes, select its ID from the list and replace `<report-id>` in the following examples with that ID. You can also use an earlier completed report's ID:

```powershell
Get-SPORestrictedAccessForSitesInsights -ActionsBlockedByPolicy -ReportId <report-id> -Content AllDenials
```

Download all denials as a CSV file:

```powershell
Get-SPORestrictedAccessForSitesInsights -ActionsBlockedByPolicy -ReportId <report-id> -Content AllDenials -Action Download
```

## Related information

- [Restricted access control for SharePoint sites](restricted-access-control).
- [Restrict access to OneDrive content](onedrive-site-access-restriction).
- [Use information barriers with SharePoint](/en-us/purview/information-barriers-sharepoint).
- [Control access from unmanaged devices](control-access-from-unmanaged-devices).
- [Control access based on network location](control-access-based-on-network-location).
- [Use authentication contexts with SharePoint sites](authentication-context-example).
