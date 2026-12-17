---
source: https://learn.microsoft.com/microsoft-365/tenant/set-up-multi-tenant-org
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "DjhBaQEV7EUc8qEDF5gzdFN2p0M="
last_modified: Tue, 15 Dec 2026 18:55:10 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/tenant/set-up-multi-tenant-org?view=o365-worldwide
sha256: 4df0cd366165f508f589d5136fc58f72d0567efbd31a87e4fba0e56c81e3216e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up a multitenant org in Microsoft 365

You can set up a multitenant organization or add tenants to an existing one in the Microsoft 365 admin center.

When each external tenant accepts the invitation to join the multitenant organization, the following settings are configured in Microsoft Entra ID:

- A cross-tenant synchronization configuration is added with the name `MTO_Sync_<TenantID>`, but no sync jobs are created yet. (If you already have a cross-tenant synchronization configuration, it remains unchanged.)
- An organization relationship is added to the [cross-tenant access settings](/en-us/azure/active-directory/external-identities/cross-tenant-access-overview) based on the [multitenant organization templates](/en-us/entra/identity/multi-tenant-organizations/multi-tenant-organization-templates) for cross-tenant access and identity synchronization. (If an organizational relationship already exists, the existing one is used.)
- The multitenant organization template for identity synchronization is set to allow users to sync into this tenant.
- The multitenant org template for cross-tenant access will be set to automatically redeem user invitations, inbound as well as outbound.

## Set up a new multitenant organization

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

To set up a new multitenant org in Microsoft 365:

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) as a global administrator.
2. Expand **Settings** and select **Org settings**.
3. On the **Organization profile** tab, select **Multitenant collaboration**.
4. Select **Get started**.
5. Select **Create a new multitenant organization**, and then select **Next**.
6. Type a name and description for the multitenant org.
7. Enter the tenant IDs of any tenants that you want to invite to this org.
8. Select **Next**.
9. Select the **Allow users to sync into this tenant from the other tenants in this multitenant organization** and **Suppress consent prompts for users from the other tenant when they access apps and resources in my tenant** check boxes.
10. Select **Next**.
11. Select **Create multitenant organization**.
12. Copy the instructions for joining the multitenant org and email them to a global administrator in each of the orgs you invited.
13. Select **Done**.

The next step after each external tenant accepts the invitation to join the multitenant organization is to synchronize your users with the other tenants. For details, see [Synchronize users in multitenant orgs in Microsoft 365](sync-users-multi-tenant-orgs).

## Add a tenant to your multitenant organization

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

To add a tenant to your multitenant organization:

1. Sign in to the [Microsoft 365 admin center](https://admin.microsoft.com) as a global administrator.
2. Expand **Settings** and select **Org settings**.
3. On the **Organization profile** tab, select **Multitenant collaboration**.
4. Select **Add new tenants**.
5. Enter the tenant IDs of the tenants you want to add, and then select **Add tenant**.
6. Copy the instructions for joining the multitenant org and email them to a global administrator in each of the orgs you invited.
7. Select **Done**.

The next step after each external tenant accepts the invitation to join the multitenant organization is to synchronize your users with the other tenants. For details, see [Synchronize users in multitenant orgs in Microsoft 365](sync-users-multi-tenant-orgs).
