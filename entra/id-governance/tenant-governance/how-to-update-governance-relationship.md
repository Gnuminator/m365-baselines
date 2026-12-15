---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/how-to-update-governance-relationship
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/o9LHNhXXFfgMll2fCeH+aQBrs0="
last_modified: Sat, 05 Dec 2026 09:51:31 GMT
learn_updated_at: 2026-11-17T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-update-governance-relationship
sha256: f781543c398f03284c8c42ff05c208d7e13dbc4366b8c63c67f9988564ffddd5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update a governance relationship - Microsoft Entra ID Governance

This article describes how to update an existing governance relationship between a governing tenant and a governed tenant. You might need to update a governance relationship to add or modify delegated administration roles or multitenant application configurations.

## Prerequisites

- You must have an active governance relationship between a governing tenant and a governed tenant.
- You must have access to the governance policy template you used to create the existing relationship. If you deleted the policy template, you need to create a new relationship.
- You need the **Tenant Governance Administrator** role.
- Review license requirements for sending governance requests in [Microsoft Entra licensing](../../fundamentals/licensing#microsoft-entra-tenant-governance).

## Update the governance policy template

Before you can update a governance relationship, you must first modify the governance policy template you used to establish the existing relationship. When you update the template, its version number automatically increments by one.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a **Tenant Governance Administrator** in the governing tenant.
2. Browse to **Tenant Governance** &gt; **Templates**, and select the policy template you used to set up the relationship.
3. Modify the template as needed. Update one or more of these configurations:

    - **Delegated administration roles**: Add or change the Microsoft Entra built-in roles assigned to security groups in the governing tenant. These roles determine the access level that users in those groups have when they sign in to the governed tenant.
    - **Multitenant application management**: Add or update custom, multitenant applications. When you update the relationship, Tenant Governance creates or updates a service principal with the corresponding permissions in the governed tenant.
    - **Relationship lifetime (Preview)**: Add or change the lifetime for an active relationship. Use the same template ID in the new **Initial** request to update that relationship rather than create a separate one.
4. Save the updated governance policy template. The version number of the template increments by one.

Note

Updating the governance policy template doesn't automatically update the governance relationship. The tenant admins must complete the governance request and approval process described in the sections that follow for the policy template changes to take effect.

Renewing a time-bound relationship is different from updating its terms. **Request renewal** preserves the existing policy snapshot and lifetime; it doesn't apply template edits. See [Manage relationship expiration and renewal](how-to-manage-relationship-expiration).

## Send a new governance request with the updated template

After updating the governance policy template, send a new governance request from the governing tenant to the governed tenant using the updated template.

1. In the governing tenant, create a new governance request.
2. Select the governed tenant that has the existing relationship you want to update.
3. Select the updated governance policy template.
4. Submit the governance request. The governed tenant receives an email notification about the new governance request.

## Accept the governance request

An admin in the governed tenant must accept the governance request to complete the update.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a **Tenant Governance Administrator** in the governed tenant.
2. Browse to **Tenant Governance** &gt; **Received requests**.
3. Review the updated governance request, including the changes in the policy template.
4. Accept the governance request. The system updates the existing governance relationship with the new policy template configuration. The governing tenant receives an email confirming the accepted request and the updated governance relationship.

When the governed tenant accepts the governance request, these changes take effect:

- Tenant Governance updates the policy snapshot of the existing governance relationship to reflect the latest version of the policy template.
- If you updated delegated administration roles, Tenant Governance updates the GDAP role assignments in the governed tenant accordingly.
- If you updated multitenant application management, Tenant Governance updates the corresponding service principal and its permissions in the governed tenant.
- If you updated the relationship lifetime, Tenant Governance updates the existing relationship's policy snapshot and expiration after acceptance.
