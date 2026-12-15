---
source: https://learn.microsoft.com/sharepoint/recent-actions-panel
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "w6n/19Yo6lGdMSvCsEOVKP0QKGk="
last_modified: Fri, 04 Dec 2026 19:27:52 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/recent-actions-panel
sha256: 5b2bb2953c8904816efd2e089ae03d93a60136b541bf4b7348b68a9e742e21c0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Review your recent changes to SharePoint site properties - SharePoint in Microsoft 365

The recent actions panel lets you review and monitor the last 30 changes you've made to a SharePoint site's properties (such as renaming a site, deleting a site, changing storage quota) within the last 30 days in the [SharePoint admin center](/en-us/sharepoint/get-started-new-admin-center). This feature only shows changes made by you and not other administrators. Also, changes made to site properties at the organization-level don't show in the panel.

[![Screenshot of restricted access control for SharePoint sites.](sharepointonline/media/sam-overview/5-recent-admin-actions-panel.png)](sharepointonline/media/sam-overview/5-recent-admin-actions-panel.png#lightbox)

Note

Recent actions panel isn't available for global readers. [GDAP administrators](/en-us/partner-center/gdap-introduction) can't see the previous and current values of the administrator actions.

## Prerequisites to review your recent changes to SharePoint site properties

See [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).

Important

Without Microsoft SharePoint Advanced Management, you can only view actions made in the current session. Once you close the browser or sign out, the recent actions panel clears the history.

## View recent actions of a site

1. In the SharePoint admin center, expand **Sites** and select **Active sites**.
2. Select **Your recent actions**. The recent actions panel appears and lists your most recent 30 actions made within the last 30 days.
3. Select **Export** to download the list as a CSV file.
4. Select **View site details** to open the site info panel. From here, you can make changes to site properties like site name, site address, hub association, and aliases.

![Screenshot of .csv file of recent admin actions](sharepointonline/media/exported_csv.png)

Note

If you close the browser while actions are in-progress, they aren't recorded in the panel or the CSV file. Failed actions are recorded in the panel, but are removed once you exit the current session. The exported CSV file doesn't contain failed actions.

## Bulk site edits

Here's an example of how bulk edits are grouped as one action in the recent actions panel:

Suppose that you deleted four SharePoint sites on May 21 at 12:10 AM. The bulk edit shows as one item named **Deleted 4 sites** on the recent actions panel. Select that action and the list of deleted SharePoint sites appears.

![screenshot of recent actions panel with successful and failed actions](sharepointonline/media/rac_panel_bulk_edit_successful_and_failed_actions.png)

![screenshot of recent actions panel with bulk edit action expanded to show sites affected](sharepointonline/media/rac_panel_bulk_edit_delete_sites_selected_4_sites_expanded.png)
