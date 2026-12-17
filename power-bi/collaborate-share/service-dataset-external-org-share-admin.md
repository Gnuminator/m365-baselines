---
source: https://learn.microsoft.com/power-bi/collaborate-share/service-dataset-external-org-share-admin
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "qQlTO5xSeVLQLvBAzLV83OX4adI="
last_modified: Sat, 05 Dec 2026 06:04:38 GMT
learn_updated_at: 2026-11-20T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-dataset-external-org-share-admin
sha256: 4c1640744e90e14966f191c6ec32b8b5fbbccb588dd9adcd2967225f33960595
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Share B2B semantic models with external guest users (preview) - Power BI

Power BI in-place semantic model sharing allows data providers to share semantic models with external users that they can access in their organizations tenants. This article provides instructions for the Power BI administrator on how to enable tenant settings to allow in-place semantic model sharing.

## Requirements

For a full list of requirements necessary to use in-place datset sharing, see the requirements section of [About Power BI in-place semantic model sharing with guest users in external organizations](service-dataset-external-org-share-about#requirements).

## Licensing

Users must have an active Power BI account and a Power BI Pro or Premium license. For detailed information on licensing requirements, see the licensing requirements section of [Distribute Power BI content to external guest users with Microsoft Entra B2B](/en-us/fabric/enterprise/powerbi/service-admin-entra-b2b#licensing).

## Guest users can work with shared semantic models in their own tenants

Microsoft Entra B2B guest users can access semantic models shared with them in their own tenants. Use the following steps to enable access by external users of semantic models shared with them by users within your organization:

1. In the admin portal, go to **Tenant settings**.
2. Click on **Guest users can work with shared semantic models in their own tenants**.
3. Set the toggle to **Enable**.

Note

This setting is off by default for customers. If this setting is disabled, a guest user will still be able to access the semantic model in the provider tenant but not in their own tenant.

## Allow specific users to turn on external data sharing

As a Power BI admin, you can specify which users or user groups can share semantic models externally with guests from a different tenant through the in-place mechanism. Disabling this setting prevents any user from sharing semantic models externally by restricting the ability of users to turn on external sharing for semantic models they own or manage.

Note

The **Allow specific users** setting is on by default for customers. However, external users will not be able access any semantic models shared in-place if the setting **Allow specific users to turn on external data sharing** is off.

1. In the admin portal, go to **Tenant settings**.
2. Click on **Allow specific users to turn on external data sharing**.
3. Make sure the toggle is set to **Enable**.
4. Specify if you want this setting to apply to **The entire organization**, **Specific security groups**, or to exclude specific security groups. Click the checkbox next to **Except specific security groups** to add any groups you want to exclude.
5. Click **Apply**.
