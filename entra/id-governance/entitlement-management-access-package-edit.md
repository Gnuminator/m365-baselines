---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-access-package-edit
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SSRPYH5L2GRJxkk8W/WFalfdj4k="
last_modified: Sat, 05 Dec 2026 09:04:17 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-edit
sha256: e9de8cd8e3936bdf14a8ceda80c0af795ef2384d7b1d4b9178f7a1611d45be23
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hide or delete access package in entitlement management - Microsoft Entra ID Governance

When you create access packages, they're discoverable by default. This means that if a policy allows a user to request the access package, they'll automatically see the access package listed in their My Access portal. However, you can change the **Hidden** setting so that the access package isn't listed in the user's My Access portal. A user will only see the access packages from a given tenant in their My Access portal. Users can either use the organization/tenant switcher which is located on the top right of the My Access portal or a My Access portal link which includes a tenant hint. For more information, see [Share link to request an access package](entitlement-management-access-package-settings).

This article describes how to hide or delete an access package.

## Change the Hidden setting

Follow these steps to change the **Hidden** setting for an access package.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).

    Tip

    Other least privilege roles that can complete this task include the Catalog owner and Access Package manager.
2. Browse to **ID Governance** &gt; **Entitlement management** &gt; **Access package**.
3. On the Access packages page, open an access package.
4. On the Overview page, select **Edit**.
5. Set the **Hidden** setting.

    If set to **No**, the access package is listed in the user's My Access portal.

    If set to **Yes**, the access package won't be listed in the user's My Access portal. The only way a user can view the access package is if they have the direct **My Access portal link** to the access package. For more information, see [Share link to request an access package](entitlement-management-access-package-settings).

## Delete an access package

An access package can only be deleted if it has no active user assignments. Follow these steps to delete an access package.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).

    Tip

    Other least privilege roles that can complete this task include the Catalog owner and Access Package manager.
2. Browse to **ID Governance** &gt; **Entitlement management** &gt; **Access package**.
3. On the Access packages page, open the access package.
4. In the left menu, select **Assignments** and remove access for all users.
5. In the left menu, select **Overview** and then select **Delete**.
6. In the delete message that appears, select **Yes**.
