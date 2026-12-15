---
source: https://learn.microsoft.com/sharepoint/data-access-governance-sharing-links-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IMiOT9v0spzDwiweOtWCJAPEga8="
last_modified: Fri, 04 Dec 2026 04:29:55 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/data-access-governance-sharing-links-report
sha256: 7a08dfdf518a69842e9a60076cbf2b859ed9b4472e1af41d3c4b5378c4dc470c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data access governance reports - get sharing links activity report for SharePoint sites - SharePoint in Microsoft 365

Sharing links activity reports are one of the two types of Data access governance activity reports available with [SharePoint Advanced Management](advanced-management). These reports help you identify sites where users have created the most new sharing links in the last 28 days. Combined with other Data access governance reports, this report helps you monitor sharing activities and identify potential oversharing risks in your organization.

## What do sharing links activity reports show me?

Sharing links reports show information for the following types of links:

| Name of report | Description |
| --- | --- |
| **'Anyone' links** | This report provides a list of sites in which the highest number of "Anyone" links were created. "Anyone" links allow anyone to access files and folders without signing in. |
| **'People in the organization' links** | This report provides a list of sites in which the highest number of 'People in the organization' links were created. These links can be forwarded internally and allow anyone in the organization to access files and folders. |
| **'Specific people' links shared externally** | This report provides a list of sites in which the highest number of 'Specific people' links were created for people outside the organization. |

Note

We recommend running the [site permissions report](data-access-governance-site-permissions-report) first to understand your organization's current link sharing baseline, then use this activity report to monitor ongoing link sharing activities.

![Screenshot that shows the Sharing links page.](sharepointonline/media/sharing-links-screen.png)

## When to use sharing links reports?

We recommend running the sharing links reports in combination with other Data access governance reports, to get a complete and ongoing picture of your organization's data access landscape. Here's how to use them together effectively:

1. **Start with snapshot reports**: Run site permissions reports and sensitivity label reports first to understand your baseline permission structure and identify sites with the broadest exposure. We recommend running these quarterly to maintain a comprehensive view of your organization's data access.
2. **Follow up with activity reports**: Use sharing links and EEEU activity reports to monitor recent oversharing activities and catch emerging risks. We recommend running these monthly to stay on top of ongoing sharing activities.

## Run sharing links reports

Important

Review these important details before creating your first report:

- Reports are created for SharePoint sites only. OneDrive support is [available via PowerShell](powershell-for-data-access-governance)
- Reports may take up to 24 hours to complete
- Reports capture data from up to 24 hours before generation
- You can run reports again every 24 hours

To get the latest data for each report, you need to manually run it. You can run all reports at once or select individual reports to run. To check if a report is ready or see when it was last updated, check the **Status** column.

## View sharing links reports

After your report is ready, select the report name to view the data. Each sharing link report displays:

- **Top 100 sites**: Sites with the highest number of [sharing links](modern-experience-sharing-permissions) created in the last 30 days
- **Applied policies**: Security policies active on each site:
    - [Site sensitivity labels](/en-us/microsoft-365/compliance/sensitivity-labels-teams-groups-sites)
    - [Site unmanaged device controls](control-access-from-unmanaged-devices)
    - [Site external sharing settings](external-sharing-overview)
- **Primary administrator**: The designated admin for each site

Note

OneDrive data is now [available via PowerShell](powershell-for-data-access-governance).

## Download sharing links reports

You can download any report as a CSV file for offline analysis, containing data for up to 1 million sites.

## Take action based on sharing links report findings

After discovering potential oversharing through sharing links reports, you can take action to remediate risks and improve your organization's data access governance. See [Data access governance reports](data-access-governance-reports#remedial-actions-from-data-access-governance-reports).
