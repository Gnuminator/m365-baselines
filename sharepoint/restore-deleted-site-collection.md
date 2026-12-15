---
source: https://learn.microsoft.com/sharepoint/restore-deleted-site-collection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Jms5PwQ53Z2wlCN2ldDCn0VlTCM="
last_modified: Fri, 04 Dec 2026 14:43:01 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/restore-deleted-site-collection
sha256: 5e88a8d7f4f5b5caf68f4f516848e679f860369f26fa8c27e77273f748c48087
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore deleted sites - SharePoint in Microsoft 365

Deleted SharePoint sites are retained for 93 days. After 93 days, sites and all their content and settings are permanently deleted, including lists, libraries, pages, and any subsites.

Note

If you need to retain content for a minimum period of time to comply with industry regulations or internal policies, you can create a retention policy to keep a copy of it in the Preservation Hold library. For info, see [Overview of retention policies](/en-us/office365/securitycompliance/retention-policies).

For info about restoring items within a site, see [Restore items in the Recycle Bin of a SharePoint site](https://support.office.com/article/6df466b6-55f2-4898-8d6e-c0dff851a0be).

For info about restoring deleted sites in SharePoint Server, see [Restore deleted site collections using Microsoft PowerShell](/en-us/powershell/module/sharepoint-server/restore-spdeletedsite).

## Restore a deleted site in the new SharePoint admin center

In the new SharePoint admin center, you can delete and restore all the new types of sites with the permissions of a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) or [more](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365.

1. Go to [**Deleted sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185070), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Deleted sites page.

    ![Screenshot that shows Deleted sites in the new SharePoint admin center](sharepointonline/media/b195b8c7-ee2b-4a02-92cb-ed61899edd24.png)

    Note

    You can sort and filter deleted sites the same way you sort and filter sites on the Active sites page. You can also sort and filter deleted sites by Time deleted.
2. Select the site you want to restore.
3. Select **Restore**. (If you don't see the **Restore** button, make sure only one site is selected. The button won't appear if multiple sites are selected.)

Note

Restoring a site that belongs to a Microsoft 365 group restores the Microsoft 365 group and all its resources. The other group resources are retained for only 30 days, whereas the site is retained for 93. If the other group resources have been deleted, you can use the PowerShell command [Remove-SPODeletedSite](/en-us/powershell/module/sharepoint-online/remove-spodeletedsite) to permanently delete the site. For info about permanently deleting sites from the Deleted sites page, see [Permanently delete a deleted site](delete-site-collection#permanently-delete-a-site).
