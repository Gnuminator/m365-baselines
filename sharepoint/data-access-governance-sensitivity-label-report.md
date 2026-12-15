---
source: https://learn.microsoft.com/sharepoint/data-access-governance-sensitivity-label-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TIjWWMJuFLuOJdCC48Bu8vMk3r8="
last_modified: Fri, 04 Dec 2026 13:13:23 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/data-access-governance-sensitivity-label-report
sha256: 1e06c6844bb7428c0264d3d3289dda45b454b8922edf5f6a6566fe04af2167ce
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data access governance reports - get sensitivity label snapshot report for SharePoint sites - SharePoint in Microsoft 365

Sensitivity label for files report is one of the Data access governance snapshot reports available with [SharePoint Advanced Management](advanced-management). This report provides a snapshot of your organization's current sensitivity label distribution across all SharePoint and OneDrive sites, helping you understand how your data is classified and protected. This snapshot approach helps you quickly assess your overall data protection posture and identify sites that need immediate attention.

## What does the sensitivity label report show me?

The sensitivity label report includes the following information:

- **Sites with labeled files**: Lists sites containing the highest number of [Office files with the selected sensitivity label applied](/en-us/microsoft-365/compliance/sensitivity-labels-sharepoint-onedrive-files)
- **Applied policies**: Shows which security policies are active on each site:
    - [Site sensitivity labels](/en-us/microsoft-365/compliance/sensitivity-labels-teams-groups-sites)
    - [Site unmanaged device access controls](control-access-from-unmanaged-devices)
    - [Site external sharing settings](external-sharing-overview)

![Screenshot of a CSV table of SharePoint sites showing site details, admin contacts, document sensitivity, and policy settings for governance.](sharepointonline/media/details-screen.png)

This data helps you verify that sites containing sensitive content have appropriate security policies in place.

## When to use the sensitivity label report?

We recommend running the sensitivity label report in combination with other Data access governance reports, to get a complete and ongoing picture of your organization's data access landscape. Here's how to use them together effectively:

1. **Start with snapshot reports**: Run site permissions reports and sensitivity label reports first to understand your baseline permission structure and identify sites with the broadest exposure. We recommend running these quarterly to maintain a comprehensive view of your organization's data access.
2. **Follow up with activity reports**: Use sharing links and EEEU activity reports to monitor recent oversharing activities and catch emerging risks. We recommend running these monthly to stay on top of ongoing sharing activities.

## How to add sensitivity label reports?

Important

Review these important details before creating your first report:

- Reports are created for SharePoint sites only (OneDrive is not currently supported)
- Reports may take up to 24 hours to complete
- Reports capture data from up to 120 hours before generation
- You can run reports again every 24 hours

You can create a sensitivity label report for each label you want to monitor. When you add a report, the system automatically runs it for the first time.

Note

You can only create reports for sensitivity labels that have 'File' included in their scope.

![Screenshot of the Add sensitivity label reports panel](sharepointonline/media/sensitivity-labels-screen.png)

## Run sensitivity label reports

To get the latest data for each report, you need to manually run it. You can run all reports at once or select individual reports to run. To check if a report is ready or see when it was last updated, check the **Status** column.

![Screenshot showing reports for sites with files labeled Confidential and Highly confidential](sharepointonline/media/sensitivity-labels-reports-link.png)

## Download the sensitivity label reports

After running a report, you can download the data as a CSV file for offline analysis. Here's how:

1. Select the report name to access the download option
2. Download the CSV file containing up to 10,000 sites

## Take action based on sensitivity label report findings

After discovering potential oversharing through sensitivity label reports, you can take action to remediate risks and improve your organization's data access governance. See [Data access governance reports](data-access-governance-reports#remedial-actions-from-data-access-governance-reports).
