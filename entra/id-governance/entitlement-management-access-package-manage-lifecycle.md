---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-access-package-manage-lifecycle
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "9+JMl9UgghSrplVDUx8ZxU0M3YQ="
last_modified: Sat, 05 Dec 2026 09:51:06 GMT
learn_updated_at: 2026-06-17T17:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-manage-lifecycle
sha256: 3e38ae4a126c208ece21927b534e9e68db4e68af07152c4fc8e899b79e20d543
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Convert guest user lifecycle in entitlement management - Microsoft Entra - Microsoft Entra ID Governance

Entitlement management allows you to gain visibility into the state of a guest user's lifecycle through the following viewpoints:

- **Governed** - The guest user is set to be governed.
- **Ungoverned** - The guest user is set to not be governed.
- **Blank** - The lifecycle for the guest user isn't determined. This happens when the guest user had an access package assigned before managing user lifecycle was possible.

Note

When a guest user is set as **Governed**, based on entitlement management tenant-wide settings their account will be deleted or disabled in specified days after their last access package assignment expires. Learn more about entitlement management settings here: [Manage external access with Microsoft Entra entitlement management](../architecture/6-secure-access-entitlement-managment).

Guest users that already existed in your tenant by being invited are ungoverned. After an ungoverned guest that requests access packages lose their last access package assignment, they'll remain in the tenant indefinitely. If there are guests that have an access package assignment, and only need access from that access package, and there's no other need for them to remain in the tenant, you can convert them to be governed during the time they have that access package assignment. You can directly convert those ungoverned users to be governed by using the **Mark Guests as Governed** functionality in the top menu bar of an access package.

Note

Managing guest user lifecycle from access package assignments in the Microsoft Entra admin center requires the signed-in user to be able to access the admin center. Entitlement management roles, such as Access package assignment manager, authorize assignment-management actions within entitlement management, but they don't by themselves change tenant-wide access settings for the admin center. If the **Restrict access to Microsoft Entra administration portal** user setting is enabled, verify that the delegated user can access the admin center, or use an authorized programmatic method. For more information about this setting, see [Default user permissions](../fundamentals/users-default-permissions).

## Manage guest user lifecycle in the Microsoft Entra admin center

To manage user lifecycle, you'd follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).

    Tip

    Other least privilege roles that can complete this task include the Catalog owner, the Access package manager, and the Access package assignment manager.
2. Browse to **ID Governance** &gt; **Entitlement management** &gt; **Access package**.
3. On the **Access packages** page, open the access package you want to manage guest user lifecycle of.
4. In the left menu, select **Assignments**.
5. On the assignments screen, select the user you want to manage the lifecycle for, and then select **Mark guest as governed**. Only users who requested access for themselves, and not those users who were assigned to the access package, can be changed. [![Screenshot of the governed user lifecycle selection.](media/entitlement-management-access-package-assignments/govern-user-lifecycle.png)](media/entitlement-management-access-package-assignments/govern-user-lifecycle.png#lightbox)
6. Select save.

## Manage guest user lifecycle programmatically

To manage user lifecycle programmatically using Microsoft Graph, see: [`accessPackageSubject` resource type](/en-us/graph/api/resources/accesspackagesubject).
