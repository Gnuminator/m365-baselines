---
source: https://learn.microsoft.com/entra/id-governance/entitlement-management-delegate-managers
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+exsSKS+lweUYarr+007qXamSvk="
last_modified: Tue, 08 Dec 2026 09:19:42 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-delegate-managers
sha256: b7d4066d52b33a4fa6a755c2ce7934fb80f6b7a0c414d8af72b7b169c2406f44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delegate access governance to access package managers in entitlement management - Microsoft Entra ID Governance

To delegate the creation and management of access packages in a catalog, you add users to the access package manager role. Access package managers must be familiar with the need for users to request access to resources in a catalog. For example, if a catalog is used for a project, then a project lead might be an access package manager for that catalog. Access package managers can't add resources to a catalog, but they can manage the access packages and policies in a catalog. When delegating to an access package manager, that person can then be responsible for:

- What roles a user has to the resources in a catalog
- Who will need access
- Who needs to approve the access requests
- How long the project lasts

They can create access packages and policies, including policies referencing existing [connected organizations](entitlement-management-organization). Once their access packages are created, then they can have other users request or be assigned to those access packages.

This video provides an overview of how to delegate access governance from catalog owner to access package manager.

In addition to the catalog owner and access package manager roles, you can also add users to the catalog reader role, which provides view-only access to the catalog, or to the access package assignment manager role, which enables the users to change assignments but not access packages or policies.

## As a catalog owner, delegate to an access package manager

Follow these steps to assign a user to the access package manager role:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).

    Tip

    Other least privilege roles that can complete this task include the Catalog owner.
2. Browse to **ID Governance** &gt; **Catalogs**.
3. On the Catalogs page, open the catalog you want to add administrators to.
4. In the left menu, select **Roles and administrators**.

    ![Catalogs roles and administrators](media/entitlement-management-shared/catalog-roles-administrators.png)
5. Select **Add access package managers** to select the members for these roles.
6. Select **Select** to add these members.

## Remove an access package manager

Follow these steps to remove a user from the access package manager role:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an [Identity Governance Administrator](../identity/role-based-access-control/permissions-reference#identity-governance-administrator).

    Tip

    Other least privilege roles that can complete this task include the Catalog owner.
2. Browse to **ID Governance** &gt; **Catalogs**.
3. On the Catalogs page, open the catalog you want to add administrators to.
4. In the left menu, select **Roles and administrators**.
5. Add a checkmark next to an access package manager you want to remove.
6. Select **Remove**.
