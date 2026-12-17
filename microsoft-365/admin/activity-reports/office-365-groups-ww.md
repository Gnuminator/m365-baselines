---
source: https://learn.microsoft.com/microsoft-365/admin/activity-reports/office-365-groups-ww
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "hes6w2eVY/CCVQikyAToSv5v5zc="
last_modified: Fri, 04 Dec 2026 08:50:58 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/office-365-groups-ww?view=o365-worldwide
sha256: 85af9c65b8f351ff1a24ec1e40877030faf03df07dda941be96b4d804dbe0920
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 Apps Groups Activity Report - Microsoft 365 admin

The Microsoft 365 apps Groups activity report provides insight into the activity of groups in your organization. It includes details about how many groups are created and used.

For general information about usage reports in the Microsoft 365 admin center, and to see a list of all available reports, see [Microsoft 365 admin center usage reports overview](activity-reports).

## View the Microsoft 365 Apps Groups activity report in the Microsoft 365 admin center

For information about the roles needed to view usage reports, see "Before you begin" in [Microsoft 365 admin center usage reports overview](activity-reports#before-you-begin)

1. Go to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. In the navigation menu, select **Reports**. If you don't see **Reports**, select **Show all**, and then select **Reports**.
3. Select [Usage](https://go.microsoft.com/fwlink/p/?linkid=2074756).
4. On the **Usage** page, under **Reports**, select **Microsoft 365 apps**.
5. Select the **Groups activity** tab. If you don't see the tab, select the three dots, and then select **Groups activity**.

## Interpret the Microsoft 365 apps Groups activity report

The report displays trends over the last 7, 30, 90, or 180 days. However, if you select a particular day in the report, the table shows data for up to 28 days from the current date, not the date the report generated.

[![Screenshot of the Microsoft 365 Groups activity report.](../../media/ab90e30b-8938-4110-ab3d-ee472a4cfe21.png)](../../media/ab90e30b-8938-4110-ab3d-ee472a4cfe21.png#lightbox)

To add or remove columns from the report, select **Choose columns**.

[![Screenshot of the Microsoft 365 Groups activity report column options.](../../media/1600556a-f5f1-47d9-b325-cd77c78f4004.png)](../../media/1600556a-f5f1-47d9-b325-cd77c78f4004.png#lightbox)

To export the report data into an Excel .csv file, select **Export**. This action exports the usage data of all users and enables you to do simple sorting, filtering, and searching for further analysis.

The following table contains definitions of the metrics available in the report.

| Metric | Definition |
| --- | --- |
| Group name | The name of the group. |
| Deleted | The number of deleted groups. If the group is deleted, but had activity in the reporting period it shows up in the grid with this flag set to true. |
| Group owner | The name of the group owner. |
| Last activity date (UTC) | This date shows the most recent activity in an email conversation, Viva Engage, or the site. |
| Type | The type of group. This type can be private or public group. |
| Emails received in Exchange | The number of messages received by the group. |
| Emails in Exchange (total) | The total number of items in the group's mailbox. |
| Mailbox storage used for Exchange (MB) | The storage used by the group's mailbox. |
| SharePoint files (total) | The number of files stored in SharePoint group sites. |
| SharePoint files (active) | The number of files in the SharePoint group site that were acted on (viewed or modified, synched, shared internally or externally) during the reporting period. |
| Total site storage used for SharePoint (MB) | The amount of storage in MB used during the reporting period. |
| Messages in Viva Engage (posted) | The number of messages posted in the Viva Engage group over the reporting period. |
| Messages in Viva Engage (read) | The number of conversations read in the Viva Engage group over the reporting period. |
| Messages in Viva Engage (liked) | The number of messages liked in the Viva Engage group over the reporting period. |
| Members | The number of members in the group. |
| External members | The number of external users in the group. |
| Total organized meetings | The sum of one-time scheduled and recurring meetings a user organized during the specified time period. |
| Channel messages | The number of unique messages that a user posted in a team chat during the specified time period. This number includes original posts and replies. |

Note

By default, user-specific information like usernames, display names, groups, and sites is hidden in usage reports. To learn how to display this information in usage reports, see [Show user, group, or site details in usage reports](activity-reports#show-user-group-or-site-details-in-usage-reports).
