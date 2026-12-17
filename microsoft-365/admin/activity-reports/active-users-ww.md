---
source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/active-users-ww
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "sxsjfp2cS/vcIgvVB5xe6zxNQGo="
last_modified: Fri, 04 Dec 2026 04:19:08 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/active-users-ww?view=o365-worldwide
sha256: e20cd1893a3e6b520542fed1955ba43a134c69f0afc435813b30e09a71da62b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Apps Active Users Report - Microsoft 365 admin

The Microsoft 365 apps Active users provides details about how many product licenses people in your organization use. You can drill into the report for information about which users are using what products. This report helps administrators identify underutilized products or users who might need extra training or information.

For general information about usage reports in the Microsoft 365 admin center, and to see a list of all available reports, see [Microsoft 365 admin center usage reports overview](activity-reports).

## View the Microsoft 365 apps Active users report in the Microsoft 365 admin center

For information about the roles needed to view usage reports, see "Before you begin" in [Microsoft 365 admin center usage reports overview](activity-reports#before-you-begin)

1. Go to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. In the navigation menu, select **Reports**. If you don't see **Reports**, select **Show all**, and then select **Reports**.
3. Select [Usage](https://go.microsoft.com/fwlink/p/?linkid=2074756).
4. On the **Usage** page, under **Reports**, select **Microsoft 365 apps**, and then select the **Active users** tab.

## Interpret the Microsoft 365 apps Active users report

The report displays trends over the last 7, 30, 90, or 180 days. However, if you select a particular day in the report, the table shows data for up to 28 days from the current date, not the date the report generated. The data in each report usually covers up to the last 24 to 48 hours.

[![Screenshot of the active users report.](../../media/56fe2e54-76ad-49e5-886f-1344c2697258.png)](../../media/56fe2e54-76ad-49e5-886f-1344c2697258.png#lightbox)

The **Users** chart shows daily active users in the reporting period separated by product. On the **Users** chart, the X axis shows the selected reporting time period and the Y axis displays the daily active users separated and color coded by license type.

The **Activity** chart shows you daily activity count in the reporting period separated by product. On the **Activity** chart, the X axis shows the selected reporting time period and the Y axis displays the daily activity count separated and color coded by license type.

The **Services** chart shows the count of users by activity type and service. On the **Services** activity chart, the X axis displays the individual services your users are enabled for in the given time period, and the Y axis is the count of users by activity status, color coded by activity status.

You can filter the series you see on each chart by selecting an item in the legend. Changing this selection doesn't change the info in the grid table.

To add or remove columns from the report, select **Choose columns**.

Note

If your subscription is operated by 21Vianet in China, you don't see data for Viva Engage.

To export the report data into an Excel .csv file, select **Export**. This action exports the usage data of all users and enables you to do simple sorting, filtering, and searching for further analysis.

The table displays a breakdown of the user activities at the per-user level.

| Metric | Definition |
| --- | --- |
| Username | The identifier of the user. |
| Last active date for Exchange | The date the user last used Exchange. |
| Last active date for OneDrive | The date the user last used OneDrive. |
| Last active date for SharePoint | The date the user last used SharePoint. |
| Last active date for Viva Engage | The date the user last used Viva Engage. |
| Last active date for Microsoft Teams | The date the user last used Microsoft Teams. |
| Exchange licenses | Whether an Exchange license is assigned to the user. |
| OneDrive licenses | Whether a OneDrive license is assigned to the user. |
| SharePoint licenses | Whether a Viva Engage license is assigned to the user. |
| Viva Engage licenses | Whether a OneDrive license is assigned to the user. |
| Microsoft Teams licenses | Whether a Microsoft Teams license is assigned to the user. |
| Deleted date | The date the user was deleted. |
| License assign date for Exchange | The date an Exchange license was assigned to the user. |
| License assign date for OneDrive | The date a OneDrive license was assigned to the user. |
| License assign date for SharePoint | The date a SharePoint license was assigned to the user. |
| License assign date for Viva Engage | The date a Viva Engage Exchange license was assigned to the user. |
| License assign date for Microsoft Teams | The date a Microsoft Teams license was assigned to the user. |

Note

By default, user-specific information like usernames, display names, groups, and sites is hidden in usage reports. To learn how to display this information in usage reports, see [Show user, group, or site details in usage reports](activity-reports#show-user-group-or-site-details-in-usage-reports).
