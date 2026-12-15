---
source: https://learn.microsoft.com/entra/external-id/use-dynamic-groups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pq6oVElj4/qYOBPommKr430gRWY="
last_modified: Tue, 08 Dec 2026 12:14:39 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/use-dynamic-groups
sha256: 11cf3420947ac0afb70bf6315371cc0fdfe1a1dc2013136b9bc82e221d974908
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Dynamic groups setup - Microsoft Entra External ID

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to workforce tenants.](media/common/applies-to-yes.png) Workforce tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

## What are dynamic membership groups?

A dynamic membership group is a security-based configuration for Microsoft Entra available in the [Microsoft Entra admin center](https://entra.microsoft.com). Administrators can set rules to populate dynamic membership groups that are created in Microsoft Entra ID based on user attributes (such as [userType](user-properties), department, or country/region). Members can be automatically added to or removed from a security group based on their attributes. These groups can provide access to applications or cloud resources (SharePoint sites, documents) and to assign licenses to members. Learn more about [dedicated groups in Microsoft Entra ID](/en-us/entra/fundamentals/how-to-manage-groups).

## Prerequisites

[Microsoft Entra ID P1 or P2 licensing](https://www.microsoft.com/security/business/identity-access-management/azure-ad-pricing) is required to create and use dynamic membership groups. Learn more in [Create attribute-based rules for dynamic membership groups in Microsoft Entra ID](../identity/users/groups-dynamic-membership).

## Creating an "all users" dynamic group

You can create a group containing all users within a tenant using a membership rule. When users are added or removed from the tenant in the future, the group's membership is adjusted automatically.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [User Administrator](../identity/role-based-access-control/permissions-reference#user-administrator).
2. Browse to **Entra ID** &gt; **Groups** &gt; **All groups**, and then select **New group**.
3. On the **New Group** page, under **Group type**, select **Security**. Enter a **Group name** and **Group description** for the new group.
4. Under **Membership type**, select **Dynamic User**, and then select **Add dynamic query**.
5. Above the **Rule syntax** text box, select **Edit**. On the **Edit rule syntax** page, type the following expression in the text box:

    ```
    user.objectId -ne null
    ```
6. Select **OK**. The rule appears in the Rule syntax box:

    [![Screenshot of rule syntax for all users dynamic group.](media/use-dynamic-groups/all-user-rule-syntax.png)](media/use-dynamic-groups/all-user-rule-syntax.png#lightbox)
7. Select **Save**. The new dynamic group will now include B2B guest users and member users.
8. Select **Create** on the **New group** page to create the group.

## Creating a group of members only

If you want your group to exclude guest users and include only members of your tenant, create a dynamic group as described above, but in the **Rule syntax** box, enter the following expression:

```
(user.objectId -ne null) and (user.userType -eq "Member")
```

The following image shows the rule syntax for a dynamic group modified to include members only and exclude guests.

[![Screenshot of rule syntax where user type equals member.](media/use-dynamic-groups/all-member-user-rule-syntax.png)](media/use-dynamic-groups/all-member-user-rule-syntax.png#lightbox)

## Creating a group of guests only

You might also find it useful to create a new dynamic group that contains only guest users, so that you can apply policies (such as Microsoft Entra Conditional Access policies) to them. Create a dynamic group as described above, but in the **Rule syntax** box, enter the following expression:

```
(user.objectId -ne null) and (user.userType -eq "Guest")
```

The following image shows the rule syntax for a dynamic group modified to include guests only and exclude member users.

[![Screenshot of rule syntax where user type equals guest.](media/use-dynamic-groups/all-guest-user-rule-syntax.png)](media/use-dynamic-groups/all-guest-user-rule-syntax.png#lightbox)
