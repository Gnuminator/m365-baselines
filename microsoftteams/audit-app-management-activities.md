---
source: https://learn.microsoft.com/microsoftteams/audit-app-management-activities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aHaU2N9+aLj5x0Gef/Gb+fsBGTU="
last_modified: Fri, 04 Dec 2026 08:58:13 GMT
learn_updated_at: 2026-06-01T13:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/audit-app-management-activities
sha256: a386790373c928653503f84bb03f6286e2171faa7bacffb60dde824194885828
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Search the audit logs of app management events - Microsoft Teams

Microsoft Purview Audit (Standard) in Microsoft 365 lets you log and search the audited activities performed in the various Microsoft 365 services by users and administrators.

Before you can search the audit records, ensure that you complete the following prerequisites:

- [Obtain organization's subscription and user licensing](/en-us/purview/audit-standard-setup#step-1-verify-organization-subscription-and-user-licensing).
- [Turn on auditing in the Microsoft Purview](/en-us/purview/audit-log-enable-disable) portal.
- [Assign permissions to search the audit log](/en-us/purview/audit-standard-setup#step-2-assign-permissions-to-search-the-audit-log).

## Search the audit logs for app events in Teams

The audit logs for app events in Teams help you investigate specific actions related to app management by admins. While you can search the logs for a wide-range of actions, the following table lists some such actions that are logged.

| Teams app action | Activity name in the Portal | Description |
| --- | --- | --- |
| **Installed app** | `AppInstalled` | An app is installed or added to a Teams client. |
| **Upgraded app** | `AppUpgraded` | An app is upgraded to its latest version in the catalog. |
| **Uninstalled app** | `AppUninstalled` | An app is uninstalled or removed from a Teams client. |
| **Published app** | `AppPublishedToCatalog` | An app is added to the catalog. |
| **Updated app** | `AppUpdatedInCatalog` | An app is updated in the catalog. |
| **Deleted app** | `AppDeletedFromCatalog` | An app is deleted from the catalog. |
| **Deleted all organization apps** | `DeletedAllOrganizationApps` | Deleted all organization apps from the catalog. |

For a complete list of Teams activities that are audited, see [Teams activities](audit-log-events#teams-activities) and [Shifts in Teams activities](audit-log-events#shifts-in-teams-activities).

Note

App events from private channels are also logged as those events are accomplished in Teams and in the standard channels.

To search the audit logs of Teams app activities, follow these steps:

1. Sign in to Microsoft Purview and go to **Solutions** &gt; **[Audit](https://compliance.microsoft.com/auditlogsearch)**.
2. On the **Audit** page, update the following fields as required:

    - **Date and time range**: Select the start and end dates of the time period for which you want to check the audit logs.
    - **Activities**: Enter Microsoft Teams activities. From the list, select one or more app activities. To quickly find the Teams activities, you can search for the word `Teams activities` in the **Activities** search field.
    - **File, folder, or site**: Enter file name or a URL or a part of it.
    - **Users**: Add the users whose audit log you want to search.
3. Select **Search**.

    [![Screenshot that shows how to search for Teams activities in the Microsoft Purview to audit for Teams events.](media/compliance-search-teams-activities-trimmed.png)](media/compliance-search-teams-activities.png#lightbox)

You can export the searched audit records as a CSV file. For more information, see [Export, configure, and view audit logs](/en-us/purview/audit-log-export-records).

Note

When one of the above activities is performed by a user or admin, Teams generates and stores an audit record. In Audit (Standard), records are retained for 90 days, which means you can search for activities that occurred within the past three months.

Tip

You can commission the custom development of a per-user report to know if a user has blocked or muted a bot. For more information, see [Understand who blocked, muted, or uninstalled a bot](/en-us/microsoftteams/platform/bots/how-to/conversations/send-proactive-messages#understand-who-blocked-muted-or-uninstalled-a-bot).
