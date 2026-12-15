---
source: https://learn.microsoft.com/sharepoint/data-access-governance-site-permissions-users-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "U29HB/c0r2PnWkKWGRGavKcu9a4="
last_modified: Fri, 04 Dec 2026 04:37:37 GMT
learn_updated_at: 2026-11-20T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/data-access-governance-site-permissions-users-report
sha256: 9020d074072814550e2ca2f6b3012e08ad5a4d6162c09e9952d8bf5820b7d996
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data access governance reports - get site permissions for users or groups - SharePoint in Microsoft 365

The **Site permissions for users or groups** report is one of the [Data access governance snapshot reports](data-access-governance-reports#what-are-snapshot-reports) available with [SharePoint Advanced Management](advanced-management). This report lists all sites a specified user or group can access and helps you determine the extent of that access. Use it to assess your security posture and identify sites that need attention.

You can select users, Microsoft 365 groups, or Microsoft Entra security groups. Groups must be identifiable in Microsoft Entra ID. SharePoint groups and distribution lists aren't supported as report inputs. Each report contains either users or groups, not both.

## What does the site permissions for users or groups report show me?

The report captures the permission state of the selected users or groups at a specific point in time. For each user or group, it lists all accessible sites and shows whether the entire site is shared or access is limited to specific files or folders.

- For users, the report includes counts of items shared directly with the user and items accessible indirectly through group membership.
- For groups, the report shows whether the entire site is shared with the group and the count of items shared directly with the group. It doesn't include a count of items with indirect permissions.

Note

Group reports don't expand nested-group permissions. If a security group is a member of another group, access granted to the parent group isn't included in the nested group's report.

For the complete list of metrics, see Download the site permissions for users or groups report.

## When should I use the site permissions for users or groups report?

Use the report when you want to review permissions for users before assigning them a Copilot license. Use it if you want to clean up permissions when the user is about to leave the organization or changed departments.

Select groups when you want to review which sites and items are accessible to a Microsoft 365 group or Microsoft Entra security group. Use the results to identify access that needs review.

## Run the site permissions for users or groups report

Important

Review these important details before creating your first report:

- Make sure that the site permissions for your organization report is generated at least once.
- Reports capture data from up to 48 hours before generation.
- You can have up to five reports.
- You can run reports again every 30 days.
- You can include up to 100 groups in a group report.

Here's how to run the site permissions for users or groups report:

1. From the Data access governance landing page, select **View reports** under **Site permissions for users or groups**.
2. Select **Create report** to generate your report.
3. Under **Create report for**, select **Users** or **Groups**, then select **Next**. A single report can't include both recipient types.

    [![Screenshot of the Create a report pane with Users and Groups options under Create report for.](sharepointonline/media/data-access-governance/users-groups-report-recipient-selection.png)](sharepointonline/media/data-access-governance/users-groups-report-recipient-selection.png#lightbox)
4. Add the users or groups for whom you want to generate the report, then select **Save**. For groups, select Microsoft 365 groups or Microsoft Entra security groups. You can edit the selection to add or remove users or groups of the selected recipient type.
5. Specify the **Scope** - either SharePoint or OneDrive.
6. Provide the **Report name** - a unique name to identify this report.
7. Select **Create and run** to trigger the creation of report.
8. Check the **Status** column to see if a report is ready or when it was last updated.

### How do I view the site permissions for users or groups report?

1. From the Data access governance landing page, select **View reports** under **Site permissions for users or groups**.
2. Review the available reports, their status, the users or groups included in each report, and the number of sites. You can also download the entire report.
3. Select the relevant **Report name**.
4. Select a user or group from the list on the left. The right side shows the sites accessible to that user or group and whether the entire site is shared. For users, it also shows counts of items with direct and indirect access. For groups, it shows only the count of items with direct access.

The following example shows a user report:

![Screenshot of a user report listing sites accessible to the selected user.](sharepointonline/media/data-access-governance/user-permission-report.png)

The following example shows a group report. **Site shared** indicates whether the entire site is shared with the selected group, and **Direct access items** shows the count of items shared directly with it. There's no indirect-access count.

[![Screenshot of a group report listing sites accessible to the selected group, with Site shared and Direct access items columns.](sharepointonline/media/data-access-governance/group-permission-report.png)](sharepointonline/media/data-access-governance/group-permission-report.png#lightbox)

## Download the site permissions for users or groups report

You can download the report for a specific user or group, or for all users or groups included in the report, by using one of the following options:

1. To download a CSV file for a specific user or group, select that recipient and use the download link above the site list. For example, a SharePoint group report shows **Download SharePoint report for** followed by the selected group's name. Each CSV file has a limit of 1 million sites.
2. Select **Download report for all groups** in a group report, or **Download detailed report** in a user report, to get a ZIP file containing CSV files for all recipients included in the report.
3. On the previous page where all reports are listed, select **Download report** to get a ZIP file containing CSV files for all users or groups included in the report.

The downloaded report contains the following information. The **Items with indirect access count** column is included only in user reports.

| Column | Description |
| --- | --- |
| TenantID | GUID identifying the organization |
| Site ID | GUID identifying the organization |
| Site Name | Name of the site |
| Site URL | URL of the site |
| Site Template | Specifies the type of site. Has values such as Communication site, Team site, Team site (no Microsoft 365 Groups), Other sites |
| Primary admin | Site administrator marked as Primary in Active sites page |
| Primary admin email | Email of primary site administrator |
| ExternalSharing | Specifies whether content can be shared with external guests. Yes or No. |
| Site Privacy | Applicable in Microsoft 365 connected team sites. Specifies the privacy setting of the group. Has values Public or Private |
| Site Sensitivity | Specifies the sensitivity label applied to the site |
| Files | Approximate number of all files in the site |
| Is site shared | Specifies whether the entire site is shared with the user or group. Yes or No. This indicates membership in one or more SharePoint groups with site-level access. |
| Items with direct access count | Number of files or folders shared directly with the user or group. |
| Items with indirect access count | User reports only. Number of files or folders the user can access through group membership. This column isn't included in group reports. |
| Microsoft Entra object ID | GUID identifying the user or group in Microsoft Entra ID. |
| User principle name | Unique name identifying the user in Microsoft Entra |
| Display name | Name as displayed in people selection/search related experiences |
| Report Date | Time of generation of report. It might take up to 48 hours to reflect any changes in the report |
