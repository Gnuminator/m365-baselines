---
source: https://learn.microsoft.com/entra/id-governance/privileged-identity-management/groups-discover-groups
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Wqz86+IxIdxdG9AWm73i+pVAxKE="
last_modified: Sat, 05 Dec 2026 09:51:20 GMT
learn_updated_at: 2026-06-23T07:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/groups-discover-groups
sha256: 9c4d4124b5b06040933ed1abc12923309df19ebd8648181a368bcb55bcf2c2d5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Bring groups into Privileged Identity Management - Microsoft Entra ID Governance

## Overview

In Microsoft Entra ID, you can use Privileged Identity Management (PIM) to manage just-in-time membership in the group or just-in-time ownership of the group. Use groups to provide access to Microsoft Entra roles, Azure roles, and various other scenarios. To manage a Microsoft Entra group in PIM, you must bring it under management in PIM.

## Identify groups to manage

Before starting, you need a Microsoft Entra Security group or Microsoft 365 group. To learn more about group management in Microsoft Entra ID, see [Manage Microsoft Entra groups and group membership](/en-us/entra/fundamentals/how-to-manage-groups).

Dynamic groups and groups synchronized from an on-premises environment can't be managed in PIM for Groups.

You need appropriate permissions to bring groups into Microsoft Entra PIM. For role-assignable groups, you need a Microsoft Entra role with `microsoft.directory/groupsAssignableToRoles/owners/update` and `microsoft.directory/groupsAssignableToRoles/members/update` permissions, such as Privileged Role Administrator or Global Administrator, or be an active owner of the group. For non-role-assignable groups, you need a Microsoft Entra role with `microsoft.directory/groups/owners/update` and `microsoft.directory/groups/members/update` permissions, such as Groups Administrator or Identity Governance Administrator, or be an active owner of the group. Role assignments for administrators can be scoped at directory level or administrative unit level. Built-in and custom Microsoft Entra roles are supported.

Privileged Identity Management doesn't support permissions that start with `microsoft.directory/groups.security/` or `microsoft.directory/groups.unified/`. Use permissions that start with `microsoft.directory/groups/` instead.

Privileged Identity Management doesn't support groups in Restricted Management Administrative Units (RMAU).

Note

Administrators and group owners can manage groups through the Groups experience and other interfaces, overriding changes made in Microsoft Entra PIM.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) with a Microsoft Entra role that has permissions to manage groups as outlined in the previous section.
2. Browse to **ID Governance** &gt; **Privileged Identity Management** &gt; **Groups**.
3. View groups that are already enabled for PIM for Groups.

    [![Screenshot of where to view groups that are already enabled for PIM for Groups.](media/pim-for-groups/pim-group-1.png)](media/pim-for-groups/pim-group-1.png#lightbox)
4. Select **Discover groups** and select a group that you want to bring under management with PIM.

    [![Screenshot of where to select a group that you want to bring under management with PIM.](media/pim-for-groups/pim-group-2.png)](media/pim-for-groups/pim-group-2.png#lightbox)
5. Select **Manage groups** and **OK**.
6. Select **Groups** to return to the list of groups enabled in PIM for Groups.

Or, you can use the Groups pane to bring a group under Privileged Identity Management.

[![Screenshot of the Groups pane, so you can select a group to bring under management with PIM.](media/pim-for-groups/enable-pim-group.png)](media/pim-for-groups/enable-pim-group.png#lightbox)

Important

Once a group is managed, it can't be taken out of management. This prevents another resource administrator from removing PIM settings. If a group is deleted from Microsoft Entra ID, it might take up to 24 hours for the group to be removed from the **PIM for Groups** option.
