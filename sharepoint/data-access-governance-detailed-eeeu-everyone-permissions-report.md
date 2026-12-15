---
source: https://learn.microsoft.com/sharepoint/data-access-governance-detailed-eeeu-everyone-permissions-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uIWFznfVA5qJO7eohOwsSkjGLok="
last_modified: Fri, 04 Dec 2026 13:13:22 GMT
learn_updated_at: 2026-08-18T21:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/data-access-governance-detailed-eeeu-everyone-permissions-report
sha256: 34cb09ad464a51abf41c667bf58e3cb4ff39dd756b088190d0aa54746594e8b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data access governance reports - get sites and files shared via special SharePoint groups - SharePoint in Microsoft 365

The **Sites and files shared via special SharePoint groups** report is one of the [Data access governance snapshot reports](data-access-governance-reports#what-are-snapshot-reports) available with [SharePoint Advanced Management](advanced-management). This report provides exact item-level permission details for every item where the special SharePoint groups **Everyone except external users** (EEEU) or **Everyone** are the recipients.

## What does the report show?

The report captures the permission state of the EEEU and Everyone groups at a specific point in time. Each row identifies a single item that either group can access, along with the full hierarchy of identifiers from your organization down to that item, the permission level granted, and the parent group when access is indirect. For the complete list of metrics captured in the report, see the Download the report section.

## When should I use this report?

Use this report when you want to find exactly where oversharing happens in your organization and fix it through scripting, rather than depending on individual site owners to review and modify permissions.

Unresolved EEEU permissions are a top oversharing risk. Content shared with these groups is visible to every internal user, and it surfaces directly in Microsoft Copilot search results, which makes cleanup critical for Copilot adoption. Because the report identifies each affected item individually, you can build targeted cleanup programs and scripts instead of reviewing sites one at a time.

## Before you begin

Review [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).

Important

Review these important details before you run your first report:

- Make sure that the [site permissions for your organization report](data-access-governance-site-permissions-report) is generated at least once.
- Reports capture data from up to 48 hours before generation.
- You need the SharePoint Advanced Admin role. See Assign the SharePoint Advanced Management Administrator role.
- The report covers both SharePoint and OneDrive. You can't scope the report to a single workload.
- The downloaded file is limited to 1 million rows.
- The report doesn't include permissions granted to EEEU or Everyone for system files and system groups.
- You can run reports again every 30 days.

## Assign the SharePoint Advanced Management administrator role

Standard SharePoint administrators and Global administrators can't view file properties across sites they don't own. The **SharePoint Advanced Management Administrator** role lets you view file names, paths, and URLs, and modify permissions as appropriate.

A Global administrator must assign the SharePoint Advanced Admin role before you can run this report.

For more information, see [RBAC role assignements](/en-us/sharepoint/sharepoint-advanced-management-prerequisites#role-based-access-control-rbac-role-assignments).

## Run the report

The report is available for two special SharePoint groups, and each group has its own report. Here's how to run either one:

1. In the SharePoint admin center, in the navigation pane, expand **Reports**, and then select **Data access governance**.
2. Under **Snapshot reports**, in the **Sites and files shared via special SharePoint groups** section, select **View reports**.

    [![Screenshot that shows the sites and files shared via special SharePoint groups report on the data access governance page.](sharepointonline/media/data-access-governance/special-sharepoint-groups-landing.png)](sharepointonline/media/data-access-governance/special-sharepoint-groups-landing.png#lightbox)
3. Select **Run report** under either **Content shared with 'Everyone' group** or **Content shared with 'Everyone except external users' group**.
4. Check the status of the report. When the report is ready, the status shows **Report available** along with the date it was generated and the number of sites found.

    [![Screenshot that shows the reports for the Everyone group and the Everyone except external users group.](sharepointonline/media/data-access-governance/special-sharepoint-groups-reports.png)](sharepointonline/media/data-access-governance/special-sharepoint-groups-reports.png#lightbox)

## Download the report

Select **Download report** on the report for the group you want. The download is a ZIP file that contains a CSV file listing all items where that group has direct or indirect access.

The downloaded report contains the following information:

| Column | Description |
| --- | --- |
| TenantId | GUID identifying the organization |
| SiteId | GUID identifying the site collection |
| WebId | GUID identifying the root web of the site collection or a subsite |
| ListId | GUID identifying the list, if applicable |
| ScopeId | GUID identifying a specific scope of permissions in SharePoint or OneDrive |
| UniqueId | GUID identifying a specific file or folder. Use it to connect permission data with file metadata. |
| ListItemId | Position of the item within the list, if applicable |
| ItemType | Type of the permissioned item. Has values Web (site), List, Folder, or File. File includes list items. |
| Item Url | URL that gives the name and the absolute path of the item |
| Role definition | Permission level on the item. Has values such as Full control, Read, Edit, Contributor, Creator, or Viewer. |
| LinkId | ID of the sharing link, if applicable |
| LinkScope | Scope of the sharing link permission, such as Read, Write, or Edit |
| Recipient | Everyone except external users, or Everyone |
| UserPrincipalName | Everyone except external users, or Everyone |
| ParentObjectID | Microsoft Entra object ID of the parent entity, when access is indirect |
| ParentGroupName | Name of the parent group, when access is indirect |
| ParentGroupEmail | Email of the parent group, if applicable |
| ParentGroupType | Type of the parent group. Has values Security group, SharePoint group, or Microsoft 365 group. |
| TotalUserCount | Number of users who accessed the item at least once. The item is already shared with all internal users or with everyone, so this number tells you the actual exposure. |
| ReportDate | Time of generation of the report |

The identifier columns form a hierarchy, from your organization down to the individual item, which lets you pivot or summarize across a specific identifier. For example, filtering on a single site ID shows all permissions within that site across all scopes.

## Examples

### EEEU is part of a SharePoint group

If EEEU is part of the Contoso Finance visitors group, which makes the Contoso Finance site accessible to your entire organization, the key columns show the following values:

| Column | Value |
| --- | --- |
| ItemType | Web |
| Item Url | /sites/ContosoFinance |
| Role definition | Read |
| Recipient | Everyone except external users |
| ParentGroupType | SharePointGroup |
| ParentGroupName | Contoso finance visitors |

Any unique permissions for the Contoso Finance visitors group also appear in the report.

### A single file is shared with EEEU

If only the file `Doc1.docx` is shared with EEEU, which makes that file accessible to your entire organization, the key columns show the following values:

| Column | Value |
| --- | --- |
| ItemType | File |
| Item Url | /teams/ContosoFinance/Shared Documents/Doc1.docx |
| Role definition | Read |
| Recipient | Everyone except external users |
| ParentGroupType | Empty |
| ParentGroupName | Empty |

## Exceptions

This report doesn't show permissions granted to EEEU or Everyone for system files and system groups.

For example, the report doesn't include the **Everyone** group inside the **Style Resource Readers** group. In classic publishing site templates, the Style Resource Readers group controls read permissions for the Master Page Gallery and restricted access to the Style Library. Including Everyone in this group is intentional, because the master page and style library apply to all pages within the site. Without access to these style resources, users might see broken or unstyled pages when a page is shared with them.

## Take action based on the report findings

After you discover potential oversharing, take action to remediate risks and improve your organization's data access governance. For more information, see [Remedial actions from Data access governance reports](data-access-governance-reports#remedial-actions-from-data-access-governance-reports).
