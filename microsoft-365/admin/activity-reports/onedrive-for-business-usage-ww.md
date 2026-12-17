---
source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/onedrive-for-business-usage-ww
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "8sUsdVC2gqZqcgDKDlqD5+gn2Mk="
last_modified: Fri, 04 Dec 2026 22:23:34 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/onedrive-for-business-usage-ww?view=o365-worldwide
sha256: 943f4ce88a31da622865de2e83b14c553af0297846568bdda0189509c7a70538
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OneDrive Usage Report - Microsoft 365 admin

The OneDrive Usage report provides a high-level view of the value you get from OneDrive. The report includes details about the total number of accounts, files, and storage used across your organization. You can drill into it to understand the trends of active OneDrive accounts, how many files users are interacting with, and the amount of storage used. It also gives you details for each user's OneDrive.

Important

The report only includes users who have a valid OneDrive license.

For general information about usage reports in the Microsoft 365 admin center, and to see a list of all available reports, see [Microsoft 365 admin center usage reports overview](activity-reports).

## View the OneDrive Usage report in the Microsoft 365 admin center

For information about the roles needed to view usage reports, see "Before you begin" in [Microsoft 365 admin center usage reports overview](activity-reports#before-you-begin)

1. Go to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. In the navigation menu, select **Reports**. If you don't see **Reports**, select **Show all**, and then select **Reports**.
3. Select [Usage](https://go.microsoft.com/fwlink/p/?linkid=2074756).
4. On the **Usage** page, under **Reports**, select **OneDrive**.
5. On the report page, select the **Usage** tab.

## Interpret the OneDrive Usage report

The report displays trends over the last 7, 30, 90, or 180 days. However, if you select a particular day in the report, the table shows data for up to 28 days from the current date, not the date the report generated.

[![Screenshot of the Microsoft OneDrive usage report.](../../media/3cdaf2fb-1817-479b-a0e1-2afa228690cf.png)](../../media/3cdaf2fb-1817-479b-a0e1-2afa228690cf.png#lightbox)

To add or remove columns from the report, select **Choose columns**.

[![Screenshot of the columns available for the OneDrive usage report.](../../media/9ee80f25-cfe3-411d-8e31-08f1507d18c1.png)](../../media/9ee80f25-cfe3-411d-8e31-08f1507d18c1.png#lightbox)

To export the report data into an Excel .csv file, select **Export**. This action exports the usage data of all users and enables you to do simple sorting, filtering, and searching for further analysis.

| Metric | Definition |
| --- | --- |
| URL | The web address for the user's OneDrive. Note: URL is temporarily empty. |
| Deleted | The deletion status of the OneDrive. It takes at least seven days for accounts to be marked as deleted. |
| Owner | The username of the primary administrator of the OneDrive. |
| Owner principal name | The email address of the owner of the OneDrive. |
| Last activity date (UTC) | The latest date a file activity was performed in the OneDrive. If the OneDrive has no file activity, the value is blank. |
| Files | The number of files in the OneDrive. |
| Active files | The number of active files within the time period. **NOTE:** If you remove files during the specified time period for the report, the number of active files shown in the report might be larger than the current number of files in OneDrive. Deleted users continue to appear in reports for 180 days. |
| Storage used (MB) | The amount of storage the OneDrive uses in MB. |
| Site ID | The site ID of the site. |

Note

By default, user-specific information like usernames, display names, groups, and sites is hidden in usage reports. To learn how to display this information in usage reports, see [Show user, group, or site details in usage reports](activity-reports#show-user-group-or-site-details-in-usage-reports).

Note

The OneDrive site URL might not display in related usage reports. You can use PowerShell to display the site URL. For more information, see [Use PowerShell to resolve site URLs](resolve-site-urls).
