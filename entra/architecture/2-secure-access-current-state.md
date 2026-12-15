---
source: https://learn.microsoft.com/entra/architecture/2-secure-access-current-state
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "GRdYPUNa54TUkwQ7cBSN3bBpeX4="
last_modified: Tue, 08 Dec 2026 11:51:20 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/2-secure-access-current-state
sha256: 9d5d8af41f426f2c6afbaa0ccd402189c4b2a91956d28839db103cb78dbc8ffd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Discover the current state of external collaboration in your organization - Microsoft Entra

Before you learn about the current state of your external collaboration, determine a security posture. Consider centralized vs. delegated control, also governance, regulatory, and compliance targets.

Learn more: [Determine your security posture for external access with Microsoft Entra ID](1-secure-access-posture)

Users in your organization likely collaborate with users from other organizations. Collaboration occurs with productivity applications like Microsoft 365, by email, or sharing resources with external users. These scenarios include users:

- Initiating external collaboration
- Collaborating with external users and organizations
- Granting access to external users

## Before you begin

This article is number 2 in a series of 10 articles. We recommend you review the articles in order. Go to the **Next steps** section to see the entire series.

## Determine who initiates external collaboration

Generally, users seeking external collaboration know the applications to use, and when access ends. Therefore, determine users with delegated permissions to invite external users, create access packages, and complete access reviews.

To find collaborating users:

- Microsoft 365 [Audit log activities](/en-us/purview/audit-log-activities?view=o365-worldwide&amp;preserve-view=true) - search for events and discover activities audited in Microsoft 365
- [Auditing and reporting a B2B collaboration user](../external-id/auditing-and-reporting) - verify Guest User access, and see records of system and user activities

## Enumerate guest users and organizations

External users might be Microsoft Entra B2B users with partner-managed credentials, or external users with locally provisioned credentials. Typically, these users are the Guest UserType. To learn about inviting guests users and sharing resources, see [B2B collaboration overview](../external-id/what-is-b2b).

You can enumerate guest users with:

- [Microsoft Graph API](/en-us/graph/api/user-list?tabs=http)
- [PowerShell](/en-us/graph/api/user-list?tabs=http)
- [Azure portal](../identity/users/users-bulk-download)

Use the following tools to identify Microsoft Entra B2B collaboration, external Microsoft Entra tenants, and users accessing applications:

- PowerShell module, [Get MsIdCrossTenantAccessActivity](https://github.com/AzureAD/MSIdentityTools/wiki/Get-MSIDCrossTenantAccessActivity)
- [Cross-tenant access activity workbook](../identity/monitoring-health/workbook-cross-tenant-access-activity)

### Discover email domains and companyName property

You can determine external organizations with the domain names of external user email addresses. This discovery might not be possible with consumer identity providers. We recommend you write the companyName attribute to identify external organizations.

### Use allowlist, blocklist, and entitlement management

Use the allowlist or blocklist to enable your organization to collaborate with, or block, organizations at the tenant level. Control B2B invitations and redemptions regardless of source (such as Microsoft Teams, SharePoint, or the Azure portal).

See, [Allow or block invitations to B2B users from specific organizations](../external-id/allow-deny-list)

If you use entitlement management, you can confine access packages to a subset of partners with the **Specific connected organizations** option, under New access packages, in Identity Governance.

![Screenshot of settings and options under Identity Governance, New access package.](media/secure-external-access/2-new-access-package.png)

## Determine external user access

With an inventory of external users and organizations, determine the access to grant to the users. You can use the Microsoft Graph API to determine Microsoft Entra group membership or application assignment.

- [Working with groups in Microsoft Graph](/en-us/graph/api/resources/groups-overview?context=graph/context&amp;view=graph-rest-1.0&amp;preserve-view=true)
- [Applications API overview](/en-us/graph/applications-concept-overview?view=graph-rest-1.0&amp;preserve-view=true)

### Enumerate application permissions

Investigate access to your sensitive apps for awareness about external access. See, [Grant or revoke API permissions programmatically](/en-us/graph/permissions-grant-via-msgraph?view=graph-rest-1.0&amp;tabs=http&amp;pivots=grant-application-permissions&amp;preserve-view=true).

### Detect informal sharing

If your email and network plans are enabled, you can investigate content sharing through email or unauthorized software as a service (SaaS) apps.

- Identify, prevent, and monitor accidental sharing
    - Learn about [data loss prevention (DLP)](/en-us/purview/dlp-learn-about-dlp?view=o365-worldwide&amp;preserve-view=true)
- Identify unauthorized apps
    - [Microsoft Defender for Cloud Apps overview](/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
