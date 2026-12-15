---
source: https://learn.microsoft.com/sharepoint/manage-site-collection-administrators
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LC88GZ2ZrKz6cyxFLVNED/wAHOw="
last_modified: Fri, 04 Dec 2026 04:36:42 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/manage-site-collection-administrators
sha256: ee5050db5eea09776e6e44c24ffbad5f1438e4bb8bdcbc7c95f1203d97d15920
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage site admins - SharePoint in Microsoft 365

This article describes how a [SharePoint Administrator](/en-us/sharepoint/sharepoint-admin-role) and [above](/en-us/microsoft-365/admin/add-users/about-admin-roles) in Microsoft 365 can add and remove [site admins](/en-us/sharepoint/site-permissions#site-admins) (previously called "site collection admins"). If you're an owner of a communication site, or a site that belongs to a Microsoft 365 group, see [Manage your SharePoint site settings](https://support.office.com/article/8376034d-d0c7-446e-9178-6ab51c58df42#__BKMKMngSitePermissions) for info about giving people access to your site. If you're an admin for a classic site, see [Manage your SharePoint site settings](https://support.office.com/article/8376034d-d0c7-446e-9178-6ab51c58df42#id0eaabaaa=server).

Note

If you're a Global Administrator and want info about assigning other users the SharePoint Administrator role in Microsoft 365, see [Assigning admin permissions](/en-us/office365/admin/add-users/assign-admin-roles).Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

## Add or remove site admins in the new SharePoint admin center

By using the new [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219), you can change the owners for sites that use the new team site and communication site templates. You can also add and remove group members in the Microsoft 365 admin center. For info, see [Add or remove members from Microsoft 365 groups](/en-us/office365/admin/create-groups/add-or-remove-members-from-groups).

1. Go to [**Active sites** in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185220), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Active sites page.
2. In the left column, select a site.
3. Select **Membership** on the command bar to open the details panel. For a group-connected team site, you can add and remove group owners and additional site admins. For other sites, you can add and remove site admins and change the primary admin. Note that if you remove a person as a primary admin, they will still be listed as an additional admin. For info about each role, see [About site permissions](site-permissions).

    ![Changing admins for a team site](sharepointonline/media/change-admins.png)
4. In the details panel, you can add or remove the owners, members, site admins, site owners, site members, and site visitors.

    ![Screenshot of changing membership from details panel](sharepointonline/media/membership-details-panel.png)
