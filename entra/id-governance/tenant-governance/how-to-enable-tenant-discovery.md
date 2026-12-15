---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/how-to-enable-tenant-discovery
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KjHMsn+nR0kv355AhQBWIzFU+zY="
last_modified: Sat, 05 Dec 2026 09:51:29 GMT
learn_updated_at: 2026-07-28T07:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-enable-tenant-discovery
sha256: 94ba8e64da5e0faae6b87696abd1f05ca13af7005ab67680d3eb380ef4c3fc69
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable tenant discovery - Microsoft Entra ID Governance

Related tenants help administrators discover other Microsoft Entra tenants that have observable relationships with their tenant. Microsoft Entra infers these relationships from activity signals such as B2B collaboration, multitenant application consent, and shared billing accounts. A related tenant doesn't imply ownership or administrative control. It indicates an observed association across Microsoft services.

After you enable related tenant discovery, it remains enabled for your tenant if your tenant meets the licensing requirements.

## Prerequisites

Before you enable related tenants, make sure:

- You have the necessary permissions to enable related tenants. You must hold either the Tenant Governance Administrator or Global Administrator Microsoft Entra role.
- Your tenant is eligible for related tenants with the correct license.
- You understand that this setting isn't a toggle and remains enabled after you turn it on.

## Enable related tenants through the Microsoft Entra admin center

Use this option to enable discovery through the admin center rather than APIs.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a **Tenant Governance Administrator**.
2. Browse to **Tenant Governance** &gt; **Related tenants**.
3. Review the description of enabling related tenants.
4. Select **Discover related tenants**.

After you enable the setting, Microsoft Entra begins aggregating discovery signals and surfaces related tenants in the admin center. The discovery data is synthesized from existing activity and might take time to populate.

## Enable related tenants through Microsoft Graph API

Use this option to enable discovery through scripts or automation.

**Endpoint**

```http
POST /directory/tenantGovernance/settings/enableRelatedTenants
```

This action enables related tenant discovery for the calling tenant.

**Important notes**

- The setting defaults to `false` for new tenants.
- After you enable the setting, `isRelatedTenantsEnabled` changes to `true` and can't be reverted.
