---
source: https://learn.microsoft.com/sharepoint/sharepoint-admin-role
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CkWZ7o8uDYFvkCkc9EAI3nb4F4o="
last_modified: Fri, 04 Dec 2026 02:36:25 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sharepoint-admin-role
sha256: ed1db19db7440f2ed2c9974c92dfce424fcc083d592c23f2f9e5124090a78aac
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# About the SharePoint Administrator role in Microsoft 365 - SharePoint in Microsoft 365

Users assigned the SharePoint Administrator role have access to the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219) and can create and manage sites, designate site admins, manage sharing settings, and manage Microsoft 365 groups, including creating, deleting, and restoring groups, and changing group owners.

Global Administrators in Microsoft 365 can assign users the SharePoint Administrator. The Global Administrator role already has all the permissions of the SharePoint Administrator role.

For info about assigning a user the SharePoint administrator role, see [Assign admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/assign-admin-roles). If a user's role is changed so they gain or lose access to the SharePoint admin center, it takes about an hour for the change to take effect.

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

#### Site management

Global Administrators and SharePoint Administrators don't have automatic access to all sites and each user's OneDrive, but they can give themselves access to any site or OneDrive. They can also use Microsoft PowerShell to manage SharePoint and OneDrive. See more about this role's [Key tasks of the SharePoint admin](sharepoint-admin-role#BK_KeyTasks).

Site admins have permission to manage sites, but they don't need to have an admin role in Microsoft 365, and don't have access to the SharePoint admin center.

For info about adding or removing a site admin, see [Manage site admins](manage-site-collection-administrators).

#### Term store administration

There's a separate role within SharePoint called the Term Store administrator. Users assigned to this role can add or change terms in the term store (a directory of common terms you want to use across your organization). To learn more, see [Assign roles and permissions to manage term sets](assign-roles-and-permissions-to-manage-term-sets).

#### API access

To manage API access in the SharePoint admin center, you need at least a [application administrator role](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator). For more information, see [Manage access to Microsoft Entra ID-secured APIs](api-access).

## Key tasks of the SharePoint admin

Here are some of the key tasks users can do when they're assigned to the SharePoint Administrator role:

- [Create sites](create-site-collection)
- [Delete sites](delete-site-collection)
- [Manage sharing settings at the organization level](turn-external-sharing-on-or-off)
- [Add and remove site admins](manage-site-collection-administrators)
- [Manage site storage limits](manage-site-collection-storage-limits)
