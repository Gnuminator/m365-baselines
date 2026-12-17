---
source: https://learn.microsoft.com/fabric/admin/about-tenant-settings
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "woFLacfzyTH7xiToC+tpS9KgKsY="
last_modified: Fri, 04 Dec 2026 04:10:29 GMT
learn_updated_at: 2026-11-30T23:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/fabric/admin/about-tenant-settings
sha256: d71a5e8ae994e5814cf4ecf82769c44d53e1fcdb3509eaf5a88463b7fe3a88d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# About tenant settings - Microsoft Fabric

**Tenant settings** enable fine-grained control over the features that are made available to your organization. If you have concerns around sensitive data, some of our features might not be right for your organization, or you might only want a particular feature to be available to a specific group.

Tenant settings that control the availability of features in the Power BI user interface can help to establish governance policies, but they're not a security measure. For example, the **Export data** setting doesn't restrict the permissions of a Power BI user on a semantic model. Power BI users with read access to a semantic model have the permission to query this semantic model and might be able to persist the results without using the **Export data** feature in the Power BI user interface.

For a list and brief description of all the tenant settings, see the [tenant settings index](tenant-settings-index).

Note

It can take up to 15 minutes for a setting change to take effect for everyone in your organization.

## New tenant settings

To help you quickly identify changes and respond, a message at the top of the tenant settings page appears when there's a change. The message lists new tenant settings and changes to existing ones.

You can identify new settings according to their *new* icon.

## How to get to the tenant settings

To access the tenant settings:

1. Sign in to [Fabric](https://app.fabric.microsoft.com) using your admin account credentials.
2. Select **OneLake catalog**, and then select the **Govern** tab.
3. Select **Configurations** &gt; **Tenant settings**.

Note

OneLake catalog and Govern are rolling out by region. If they're not available in your region, select the **Settings** (gear) icon &gt; **Admin portal** &gt; **Tenant settings** during the regional rollout.

## How to use the tenant settings

Many of the settings can have one of three states:

- **Disabled for the entire organization**: No one in your organization can use this feature.

    ![Screenshot of disabled all state tenant setting.](media/tenant-settings-index/fabric-admin-tenant-settings-disabled-all.png)
- **Enabled for the entire organization**: Everyone in your organization can use this feature.

    ![Screenshot of enabled all state tenant setting.](media/tenant-settings-index/fabric-admin-tenant-settings-enabled-all.png)
- **Enabled for the entire organization except for certain groups**: Everyone in your organization can use this feature except for users who belong to the specified groups.

    ![Screenshot of enabled all except state tenant setting.](media/tenant-settings-index/fabric-admin-tenant-settings-enabled-all-except.png)
- **Enabled for a subset of the organization**: Specific security groups in your organization are allowed to use this feature.

    ![Screenshot of enabled subset state tenant setting.](media/tenant-settings-index/fabric-admin-tenant-settings-enabled-specific.png)
- **Enabled for specific groups except for certain groups**: Members of the specified security groups are allowed to use this feature, unless they also belong to an excluded group. This approach ensures that certain users don't have access to the feature even if they're in the allowed group. The most restrictive setting for a user applies.

    ![Screenshot of enabled except state tenant setting.](media/tenant-settings-index/fabric-admin-tenant-settings-enabled-specific-except.png)
