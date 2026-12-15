---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/automatic-governance-relationships
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nW97m55vCPcyIAncQc+YgRdCfWA="
last_modified: Sat, 05 Dec 2026 09:51:28 GMT
learn_updated_at: 2026-07-31T22:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/automatic-governance-relationships
sha256: 2015c9c51672595d0c57c44a4940a69b8fa5a84bdbfb9f4ccfe3d5cb26728291
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automatic formation of governance relationships - Microsoft Entra ID Governance

When a permissioned user in your organization creates a new tenant using the secure add-on tenant creation feature, Microsoft Entra can automatically establish a governance relationship to the newly created tenant on your behalf.

If you defined a default [governance policy template](governance-policy-templates), a new governance relationship forms between the home (governing) tenant and the newly created add-on (governed) tenant, using the default policy template.

If roles and permissions haven't been defined in the default governance policy template, a governance relationship won't be established when a new add-on tenant is created. Changes to the template don't affect governance relationships that have already been established.

## Microsoft Entra ID Free billing asset

When you create a new Microsoft Entra tenant using the secure add-on tenant creation feature, you're prompted to select an existing subscription and resource group from your billing account. When you create your new tenant, Microsoft generates a new billing asset called **Entra ID Free** under that subscription and resource group, which links to the newly created tenant.

The subscription tracks new tenants created with the same billing account, allowing you to maintain an inventory of all new tenants. The subscription also helps prove tenant ownership and helps regain administrative access if you ever lose it. To learn more, see [Microsoft Entra ID Free](/en-us/azure/cost-management-billing/manage/microsoft-entra-id-free).
