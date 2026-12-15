---
source: https://learn.microsoft.com/sharepoint/app-insights
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "275h0TeXzNATLxNM2uoLpvbUzNI="
last_modified: Fri, 04 Dec 2026 19:27:03 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/app-insights
sha256: 751e656eb9d4c28b80d363d6a92317f5112926e0911e66a61b4f357c13180968
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Generate Enterprise App Insights reports - SharePoint in Microsoft 365

App insights is a [SharePoint Advanced Management](advanced-management) feature that lets [IT administrators](/en-us/microsoft-365/admin/add-users/about-admin-roles) gain insights on the various non-Microsoft applications registered to your Microsoft Entra admin center and how they access your SharePoint content. This report can help you maintain and protect the integrity of your content.

The report is based on the Microsoft audit data logged when a non-Microsoft application accesses content through the following set of events:

- `FileAccessed`
- `FileDownloaded`
- `FileModified`
- `FileUploaded`

## Prerequisites to generate App insights reports

See [SharePoint Advanced Management prerequisites](sharepoint-advanced-management-prerequisites), including requirements for [SharePoint Online PowerShell module](sharepoint-advanced-management-prerequisites#sharepoint-online-powershell-module).

## App insights reports in SharePoint admin center

### Data collection for Enterprise App Insight report

Important

As a one time activity you will see a pop up on the UI to enable data collection for 'Enterprise App Insight' reports, so that the product starts to collect the relevant audit data to build this report. Once enabled, the reports can be generated 24 hours later and contains data from the time of data collection. Data is stored for 28 days. If no reports are generated even once in three months, data collection is paused and should be enabled again.

### Create report

1. In to SharePoint admin center, in the navigation pane, expand **Reports** and then select **App insights**.
2. Once on the **App insights** landing page, select **Add a report** to generate a new report.

    [![Screenshot of the create reports page for app insights dashboard in SharePoint admin center.](sharepointonline/media/app-insights/1-enterprise-app-insights-landing-page.png)](sharepointonline/media/app-insights/1-enterprise-app-insights-landing-page.png#lightbox)
3. Under **Report range**, you can specify and filter data from a respective time frame for your report. [![Screenshot of the report range for app insights in SharePoint admin center.](sharepointonline/media/app-insights/2-enterprise-app-insights-create-new-report.png)](sharepointonline/media/app-insights/2-enterprise-app-insights-create-new-report.png#lightbox)
4. Select **Add and run**.

Note

- It can take up to several hours for generated reports to be available.
- Only one report is allowed per report range.
- Reports can be rerun after 24 hours.

### Manage reports in SharePoint admin center

#### View report status

To check if a report is ready or when it was last updated, see the **Status** column. When a report is ready, select it to view the data.

[![Screenshot of created app insight report in SharePoint admin center.](sharepointonline/media/app-insights/3-enterprise-app-insights-view-report.png)](sharepointonline/media/app-insights/3-enterprise-app-insights-view-report.png#lightbox)

You're able to see the top 100 (by request volume) results on the screen.

You can also filter by **App name**, **App permissions**, and **Site sensitivity** to view relevant results from the top 100 rows.

[![Screenshot of list of insight reports in SharePoint admin center.](sharepointonline/media/app-insights/4-enterprise-app-insights-manage-reports.png)](sharepointonline/media/app-insights/4-enterprise-app-insights-manage-reports.png#lightbox)

Important

To view up to 1 million results, you must select **Download detailed report**.

#### Delete report

To delete a report, select the existing report you want to delete, and then select **Delete report**.

#### Rerun a report

To get updated data for a given report range, select an existing report, and then select **Run**.

Tip

A rerun prompt also appears if you select **Add a report** and select a report range for which there already exists a report.

## App insights reports in SharePoint PowerShell Module

You can generate and manage App insights reports using SharePoint Online Management Shell.

### Create a one-day default duration report

To generate report for the default duration of one day, run the following command:

```powershell
Start-SPOEnterpriseAppInsightsReport
```

### Create report for any other duration

To generate report for any other duration, run the following command:

```powershell
Start-SPOEnterpriseAppInsightsReport -ReportPeriodInDays $ReportPeriodInDays (possible values = 1, 7, 14, 28)
```

### Check status of all active and available reports

To check status of all active and available reports, run the following command:

```powershell
Get-SPOEnterpriseAppInsightsReport
```

### Check status of a specific report

To check status of a specific report, run the following command:

```powershell
Get-SPOEnterpriseAppInsightsReport -reportID $reportID (for the given report ID)
```

### View a specific report

To view a specific report, run the following command:

```powershell
Get-SPOEnterpriseAppInsightsReport -reportID $reportID
```

### Download a report

To download the report, run the following command:

```powershell
Get-SPOEnterpriseAppInsightsReport -reportID $reportID -action download
```

Important

Rerun and delete report capabilities are unavailable for PowerShell. The Create report cmdlets can be used with relevant report duration.

## Known issues

- In new tenants, it can take a few days for data to be available and for these reports to be generated successfully. In large tenants, the data can be delayed by up to 48 hours (about two days).
- A report can be rerun only after 24 hours since the last report generation.
- There can only be one report for each value of **Report range**. This means that you can see a maximum of four reports in the **Enterprise Application Insights** homepage.
- These reports are powered by Audit data and don't include all audit events.
- You might see App ID of a non-Microsoft app, but App name of a middle-tier app in some cases.
