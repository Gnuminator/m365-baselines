---
source: https://learn.microsoft.com/sharepoint/limit-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "JTMyDsLieEaWGptNVOZw9O51Hg0="
last_modified: Fri, 04 Dec 2026 15:04:04 GMT
learn_updated_at: 2026-07-01T21:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/limit-access
sha256: a0f76d9aa8e7be537ab46caffb47c04dc891f43054a3f507bbb0403cc5ec5104
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restrict OneDrive access by security group - SharePoint in Microsoft 365

You can restrict access and sharing of OneDrive content to users in specified Microsoft Entra ID security groups. Even if other users outside of these security groups are licensed for OneDrive, they won't have access to their own OneDrive or any shared OneDrive content when this policy is in effect. OneDrive access restriction at tenant level is applied when a user attempts to open a OneDrive or a file.

You can use this to prevent new users from accessing any OneDrive content. For example, you can restrict OneDrive access and sharing to your new users, guest or frontline users.

Users who aren't members of the specified security group can still see files in organization-wide search and Copilot experiences if they have existing permissions to the file prior to the policy configuration. However they won't be able to open the file or OneDrive if they aren't part of the specified security group.

[![Screenshot of restricted access control for OneDrive.](sharepointonline/media/sam-overview/4-restricted-access-control-onedrive.png)](sharepointonline/media/sam-overview/4-restricted-access-control-onedrive.png#lightbox)

Note

If you want to prevent oversharing of OneDrive content also for users with existing permissions, we recommend you to enforce OneDrive site access restriction to an individual user's OneDrive. For more information, see [Restrict access to a user's OneDrive content to people in a security group](onedrive-site-access-restriction).

## What you need to restrict OneDrive access?

See [Prerequisites for SharePoint Advanced Management](sharepoint-advanced-management-prerequisites).

## Specify security groups for OneDrive access

To enable this feature:

1. Go to [Access control in the SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185071), and sign in with an account that has [admin permissions](sharepoint-admin-role) for your organization.
2. Select **Restrict OneDrive access**.
3. Select **Restrict OneDrive access to only users in specified security groups**.

    [![Restrict OneDrive access on the Access control page in the SharePoint admin center](sharepointonline/media/restrictonedriveaccess.png)](sharepointonline/media/restrictonedriveaccess.png#lightbox)
4. Add the security groups (maximum of 10) you want to be able to use OneDrive.
5. Select **Save**.

Important

Users who aren't members of the specified security groups lose access to their own OneDrive and any shared OneDrive content. Sharing of content is allowed only for the specified security group or members of the specified security group.

## Configure learn more link for access denial error page

Configure your learn more link to inform users who were denied access to a OneDrive site due to the OneDrive access restriction policy. With this customizable error link, you can provide more information and guidance to your users.

Note

The learn more link is a tenant-level setting that applies to all OneDrive sites.

To configure the link, run the following command in SharePoint PowerShell:

```powershell
Set-SPOTenant -RestrictedAccessControlForOneDriveErrorHelpLink "<Learn more URL>"
```

To fetch the value of the link, run the following command:

```powershell
Get-SPOTenant | select RestrictedAccessControlForOneDriveErrorHelpLink
```

The configured learn more link is launched when the user selects the **Know more about your organization's policies here** link.

## Audit events

[Audit events](/en-us/microsoft-365/compliance/audit-log-activities) are available in Microsoft Purview portal to help you monitor restricted access control activities. Audit events are logged for the following activities:

- Enabled Restricted OneDrive access and sharing
- Disabled Restricted OneDrive access and sharing
