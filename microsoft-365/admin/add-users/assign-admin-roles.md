---
source: https://learn.microsoft.com/microsoft-365/admin/add-users/assign-admin-roles
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "igJkhXTvNNinbvRlMZo/nZUqSpk="
last_modified: Fri, 04 Dec 2026 04:56:06 GMT
learn_updated_at: 2026-11-19T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/assign-admin-roles?view=o365-worldwide
sha256: 9995d06998805617786f480edc73cccec79f57e688d7d78e96a9a922d89609b9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign admin roles in the Microsoft 365 admin center - Microsoft 365 admin

A Microsoft 365 subscription comes with a set of administrator roles that you can assign to users in your organization by using the [Microsoft 365 admin center](https://admin.microsoft.com). Each administrator role maps to common business functions and gives people in your organization permissions to do specific tasks in the admin centers. For more information, see [About administrator roles](about-admin-roles).

Important

If you're the one who purchased your organization's Microsoft 365 for business subscription, you're the [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) by default. This role gives you unlimited control over the products in your subscriptions and access to most data. The Global Administrator role is a highly privileged role. As a best practice, make sure to limit the number of people in your organization who have the Global Administrator role assigned.

When you add new users, if you don't assign them an administrator role, they're assigned a user role. Users don't have administrator privileges to any of the Microsoft admin centers. Remember also to [assign licenses](../manage/assign-licenses-to-users) when you add new users.

If you need help with administrative tasks, you can assign an administrator role to a trusted user. In keeping with [best practices](/en-us/entra/identity/role-based-access-control/best-practices), assign the role that's needed to complete specific tasks. For example, if you need someone to help reset user passwords, assign them the [Password Administrator role](/en-us/entra/identity/role-based-access-control/permissions-reference#password-administrator) and not the Global Administrator role.

You can assign users to a role in two different ways in the Microsoft 365 admin center:

- Go to the user's details and select **Manage roles** to assign a role to the user.
- Go to **Roles**, select the role, and then add multiple users to it.

## Overview to add an administrator

The following video shows how to add another administrator in the Microsoft 365 admin center. It's one minute and 13 seconds long.

Tip

If you found this video helpful, check out the [complete training series for small businesses and customers new to Microsoft 365](https://www.youtube.com/channel/UCBcPPMQmVe5O3on4v5VKrYA) on YouTube.

## Add an administrator

When you sign up for Microsoft 365 for business for your organization, you're automatically a Global Administrator. You can assign other administrator roles as well.

1. In the [Microsoft 365 admin center](https://admin.microsoft.com), select **Users** &gt; **Active users**. (Or, go directly to the [Active users page](https://admin.cloud.microsoft/?#/users).)
2. Choose the user you want to make an administrator, then select **Manage roles**.
3. Select the administrator access you want the user to have and select **Save changes**. For recommendations about least privileged roles, see [Least privileged roles by task in Microsoft Entra ID](/en-us/entra/identity/role-based-access-control/delegate-by-task).

### Assign administrator roles to users using Roles

1. In the [Microsoft 365 admin center](https://admin.microsoft.com), go to **Roles** &gt; **Role assignments**. (Or go directly to the [Role assignments page](https://admin.cloud.microsoft/?#/rbac/directory).)

    To view the administrator roles available for your organization, choose the **Microsoft Entra ID**, **Exchange**, **Intune**, or **Billing** tab. The specific tabs you see depend on your organization's Microsoft 365 subscription.
2. Select the administrator role that you want to assign the user to. (See [Least privileged roles by task in Microsoft Entra ID](/en-us/entra/identity/role-based-access-control/delegate-by-task).)
3. On the Assigned tab, select **Add users** or **Add groups**.
4. Type the user's **display name** or **username**, then select the user from the list of suggestions.
5. Add multiple users until you're done.
6. Select **Add**, and the user or users are added to the list of assigned administrators.

### Assign a user to an administrator role from Active users

::: moniker range="o365-worldwide"

1. In the admin center, go to **Users** &gt; **Active users**. (Or, go directly to the [Active users page](https://admin.cloud.microsoft/?#/users).)

::: moniker-end

::: moniker range="o365-21vianet"

1. In the admin center, go to **Users** &gt; **Active users**. (Or, go directly to the [Active users page](https://portal.partner.microsoftonline.cn/AdminPortal/Home?ref=users).)

::: moniker-end

1. On **Active users**, select the user whose administrator role you want to change. In the flyout pane, under **Roles**, select **Manage roles**.
2. Select the administrator role that you want to assign to the user. If you don't see the role you're looking for, select **Show all** at the bottom of the list. (See [Least privileged roles by task in Microsoft Entra ID](/en-us/entra/identity/role-based-access-control/delegate-by-task).)

## Assign administrator roles to multiple users

If you know PowerShell, see [Assign roles to user accounts with PowerShell](../../enterprise/assign-roles-to-user-accounts-with-microsoft-365-powershell). It's ideal for assigning roles to hundreds of users.

Use the following instructions to assign roles to tens of users.

## Export, search, and filter

You can export the administrator list and search and filter by role.

![Screenshot: Export your list of administrator roles, search for roles and filter by role.](../../media/export-search-filter-roles.jpg)

- Use **Export admin list** to get a full list of all the administrator users in your organization. The list is stored in an Excel .csv file.
- Use **Search** to search for an administrator role and see your users who are assigned to that role.
- Use **Filter** to change your view of displayed administrator roles.

## Check administrator roles in your organization

You might not have the correct permissions to assign administrator roles to other users. Check to make sure you have the correct permissions or ask another administrator to assign roles for you.

You can check administrator role permissions in two different ways:

- Go to the user's details and look under **Roles** on the **Account** page.
- Go to **Roles**, select the administrator role, and select assigned administrators to see which users are assigned.

## Compare roles

You can now compare permissions for up to three roles at a time so you can find the least permissive role to assign.

In the admin center:

- Select up to three roles and choose **Compare roles** to see the permissions each role has.

![A figure that shows a comparison of administrator roles.](../../media/compare-roles-list.png)
