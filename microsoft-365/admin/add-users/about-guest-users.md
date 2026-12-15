---
source: https://learn.microsoft.com/microsoft-365/admin/add-users/about-guest-users
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dWFK5S3Ntgrls1QCe7MMWjzS9PU="
last_modified: Sat, 12 Dec 2026 03:33:09 GMT
learn_updated_at: 2026-12-11T21:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/about-guest-users?view=o365-worldwide
sha256: fc064dd1fe0de4e247fb6f193e00e90255c457da8378e406273c7699f83e6192
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Guests in the Microsoft 365 admin center - Microsoft 365 admin

By default, guest access for Microsoft 365 Groups is turned on for your organization. Admins can control whether to allow guest access to groups for their whole organization or for individual groups.

Any guests you add to your Microsoft Teams, SharePoint, or Microsoft Entra External ID are also added to the **`Guest users`** list in the [Microsoft 365 admin center](https://admin.microsoft.com/). Guests can attend meetings, view documents, and chat in Teams they're invited to. Once a user shows up in the **`Guest users`** list, you can remove their access there.

To view guests, in the [Microsoft 365 admin center](https://admin.microsoft.com/), in the left nav, expand **Users**, and then choose **`Guest users`**.

## Before you begin

To add a guest, you need to have a role that allows you to create users in your tenant directory. For example, at least a [Guest Inviter role](/en-us/entra/identity/role-based-access-control/permissions-reference#guest-inviter) or a [User Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#user-administrator).

Important

Use roles with the fewest permissions. Lower permissioned accounts help improve security for your organization. Global Administrator is a highly privileged role. Limit its use to emergency scenarios when you can't use an existing role. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

## Add guests to Teams

The following video shows how to create a team with guests in Microsoft Teams. It's one minute and 26 seconds long.

## Join a team as a guest

The following video shows how to join a team as a guest in Microsoft Teams. It's one minute and 38 seconds long.

## Understanding guest accounts in Microsoft 365

To easily share files and documents with the right people while preventing oversharing, you need to plan your approach. The following resources provide more background to help you create a secure guest sharing environment in Microsoft 365.

- [Plan external collaboration](/en-us/previous-versions/microsoft-365/solutions/plan-external-collaboration)
- [Create a secure guest sharing environment](/en-us/previous-versions/microsoft-365/solutions/create-secure-guest-sharing-environment)
- [Set up secure file and document sharing and collaboration with Teams in Microsoft 365](/en-us/previous-versions/microsoft-365/solutions/setup-secure-collaboration-with-teams)
- [Guest access in Microsoft Teams](/en-us/microsoftteams/guest-access)

In addition to Microsoft Teams and SharePoint, Microsoft 365 also supports guest access in other applications. The following Microsoft 365 products support guest access.

- **Power Apps (Canvas apps)**: [Share a canvas app with guests](/en-us/power-apps/maker/canvas-apps/share-app-guests).
- **Lists**: [External or guest sharing in OneDrive, SharePoint, and Lists](https://support.microsoft.com/office/external-or-guest-sharing-in-onedrive-sharepoint-and-lists-7aa070b8-d094-4921-9dd9-86392f2a79e7).
- **OneDrive**: [External or guest sharing in OneDrive, SharePoint, and Lists](https://support.microsoft.com/office/external-or-guest-sharing-in-onedrive-sharepoint-and-lists-7aa070b8-d094-4921-9dd9-86392f2a79e7).
- **Planner**: Applies to Web and mobile platforms. [Guest access in Microsoft Planner](https://support.microsoft.com/office/guest-access-in-microsoft-planner-cc5d7f96-dced-4da4-ab62-08c72d9759c6).
- **Microsoft 365 Groups**: [Manage guest access in Microsoft 365 Groups](../create-groups/manage-guest-access-in-groups).
- **Viva Engage**: [Work with external groups in Viva Engage networks not aligned to native mode](/en-us/viva/engage/work-with-external-users/create-and-manage-external-groups).

For apps in Microsoft 365 like Word and Excel, the location of the output file controls guest access. For example, Microsoft SharePoint, Teams, and OneDrive.

## Next steps: Add guests in Microsoft Entra External ID

To add guests in Microsoft Entra External ID, see [add a guest](/en-us/entra/external-id/b2b-quickstart-add-guest-users-portal).

After you add a user, you can also assign them to a group or give them access to an app in your organization. When you add a user in the Microsoft Entra admin center, the user also appears on the **Guest users** page in the [Microsoft 365 admin center](https://admin.microsoft.com/).

To invite multiple guests to collaborate with your organization, see [add guests in bulk](/en-us/entra/external-id/tutorial-bulk-invite).
