---
source: https://learn.microsoft.com/microsoft-365/tenant/multi-geo-capabilities-in-onedrive-and-sharepoint-online-in-microsoft-365
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "WskHLd1AAnQvM8+wWVBwt/bCiGQ="
last_modified: Tue, 15 Dec 2026 18:55:05 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/tenant/multi-geo-capabilities-in-onedrive-and-sharepoint-online-in-microsoft-365?view=o365-worldwide
sha256: b330e32307eff8b3771eab0a0d6b814b3b0d758ac2196c4d1c2cb8c8cbcb9ab6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Multi-Geo Capabilities in OneDrive and SharePoint

Multi-Geo capabilities in OneDrive and SharePoint enable control of shared resources like SharePoint team sites and Microsoft 365 Group mailboxes stored at rest in a specified geo location.

Each user, Group mailbox, and SharePoint site have a Preferred Data Location (PDL) which denotes the geo location where related data is to be stored. Users' personal data (Exchange mailbox and OneDrive) along with any Microsoft 365 Groups or SharePoint sites that they create can be stored in the specified geo location to meet data residency requirements. You can [specify different administrators for each geo location](../data-residency/add-a-sharepoint-geo-admin).

Users get a seamless experience when using Microsoft 365 services, including Office applications, OneDrive, and Search. See [User experience in a multi-geo environment](../data-residency/multi-geo-user-experience) for details.

## OneDrive

Each user's OneDrive can be provisioned in or [moved by an administrator](../data-residency/m365-dr-service-spo#move-a-onedrive-site) to a satellite location in accordance with the user's PDL. Personal files are then kept in that geo location, though they can be shared with users in other geo locations. Administrative options found under the OneDrive tab of an active user within the Microsoft 365 admin center are currently not supported for multi-geo tenants.

## SharePoint Sites and Groups

Management of the Multi-Geo feature is available through the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219). For configuration requirements and current steps, see [Microsoft 365 Multi-Geo Tenant configuration](../data-residency/multi-geo-tenant-configuration).

When a user creates a SharePoint group-connected site in a multi-geo environment, their PDL is used to determine the geo location where the site and its associated Group mailbox are created. (If the user's PDL hasn't been set, or if it specifies a Geography that hasn't been configured as a Satellite Geography for SharePoint and OneDrive, the site and associated group mailbox are provisioned in the Primary Provisioned Geography.)

Microsoft 365 Multi-Geo supports Exchange Online, SharePoint, OneDrive, Microsoft Teams, Microsoft 365 Copilot, and Microsoft 365 Copilot Chat. It can also be used with supported shared resources, including SharePoint sites, Microsoft 365 Groups, shared mailboxes, Microsoft Teams teams, and eDiscovery scenarios. However, Microsoft 365 Groups that are created by these services will be configured with the PDL of the creator and their Exchange Group mailbox, and SharePoint sites are provisioned in the corresponding geo.

## Managing the multi-geo environment

Setting up and managing your multi-geo environment is done through the [SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185219).

![Screenshot of geo locations page in the SharePoint admin center.](media/multi-geo-capabilities-in-onedrive-and-sharepoint-online-in-microsoft-365/sharepoint-multi-geo-admin-center.png)

Some actions, such as moving a SharePoint site or a OneDrive site require Microsoft PowerShell.
