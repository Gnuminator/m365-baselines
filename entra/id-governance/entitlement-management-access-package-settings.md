---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-access-package-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "BCRdEHOsIeIaTx2nlkH2ZxCH/DA="
last_modified: Sat, 05 Dec 2026 09:51:07 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-settings
sha256: 146e1fe5acf53173f8304b2122999c4885d0f2a113c9789af31f28a0ed050cc5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Share link to request an access package in entitlement management - Microsoft Entra ID Governance

This article explains how to share a link for a specific access package that will direct a user straight into the access package request flow in the My Access portal, skipping the need for the user to locate and select the access package within the My Access portal.

When you create access packages, they're discoverable by default. This means that if a policy allows a user to request the access package, they'll automatically see the access package listed in their My Access portal. However, You can also change the Hidden setting so that the access package isn't listed in the user's My Access portal. Users can only view hidden access packages if they have the direct My Access portal link mentioned in this article. For more details please refer to, [hide or delete access package in entitlement management](entitlement-management-access-package-edit).

A user will only see the access packages from a given tenant in their My Access portal. The link outlined in this article includes a tenant hint which ensures the My Access portal loads for the correct tenant. If users are accessing the My Access portal without a tenant hint in their URL, they can also use the organization/tenant switcher which is located on the top right of the My Access portal.

For the external user from another tenant to use the My Access portal link to request the access package, the catalog for the access package must be [enabled for external users](entitlement-management-catalog-create) and there must be a [policy for the external user's directory](entitlement-management-access-package-request-policy) in the access package.

## Share link to request an access package

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).

    Tip

    Other least privilege roles that can complete this task include the Catalog owner and the Access package manager.
2. Browse to **ID Governance** &gt; **Entitlement management** &gt; **Access package**.
3. On the **Access packages** page, open the access package you want to share a link to request an access package for.
4. On the Overview page, check the **Hidden** setting. If the **Hidden** setting is **Yes**, then even users who don't have the My Access portal link can browse and request the access package. If you don't wish to have them browse for the access package, then change the setting to **No**.
5. On the Overview page, copy the **My Access portal link**.

    ![Access package overview - My Access portal link](media/entitlement-management-shared/my-access-portal-link.png)

    It's important that you copy the entire My Access portal link when sending it to an internal business partner. This ensures that the partner gets access to your directory's portal to make their request. The link starts with `myaccess`, includes a directory hint, and ends with an access package ID. For US Government, the domain in the My Access portal link will be `myaccess.microsoft.us`.

    `https://myaccess.microsoft.com/@<directory_hint>#/access-packages/<access_package_id>`
6. Email or send the link to your external business partner. They can share the link with their users in their organization to request the access package.
