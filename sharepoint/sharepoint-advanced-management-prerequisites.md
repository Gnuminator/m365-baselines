---
source: https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-prerequisites
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "0to3e02FFvH0In4qKfydSMCClx4="
last_modified: Fri, 04 Dec 2026 02:32:42 GMT
learn_updated_at: 2026-08-18T21:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-prerequisites
sha256: a49f564af6026207b070ba9c1f82b6a7c39bcf0fc53cbec4595aece29ba0b67b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites for SharePoint Advanced Management - SharePoint in Microsoft 365

To use SharePoint Advanced Management capabilities, make sure your organization meets specific licensing, role, and setup requirements. SharePoint Advanced Management helps your organization strengthen how you observe content and permissions, govern access and lifecycle policies, and secure your environment against risks like oversharing, especially in environments using Microsoft Copilot.

For a full list of features, see [SharePoint Advanced Management service description](/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description#sharepoint-advanced-management).

This article outlines the foundational requirements, including supported base subscriptions, add-on licensing, required administrative roles, and PowerShell setup. These prerequisites ensure that your team has the appropriate access, tools, and permissions needed to manage governance features effectively and support these scenarios.

## Microsoft 365 base subscription

Your organization must have one of the following base licenses:

- Office 365 E3, E5, or A5
- Microsoft 365 E1, E3, E5, or A5
- Microsoft 365 GCC, GCC-High, or DoD

## Microsoft Copilot or the SharePoint Advanced Management Plan 1 add-on

You get SharePoint Advanced Management capabilities to support your Microsoft Copilot deployment when at least one of the following conditions is met:

- **At least one user in your organization is assigned a Microsoft Copilot license**. (The user doesn't need to be a SharePoint administrator.)

    --- or ---
- **Your subscription includes SharePoint K, P1, or P2, and your organization purchases the *SharePoint Advanced Management Plan 1* add-on**. (This add-on is sometimes referred to as *SharePoint Advanced Management standalone*.)

    --- or ---
- **Your organization has Microsoft 365 E7**, also known as The Frontier Suite. It includes:

    - Microsoft 365 E5
    - Microsoft Copilot
    - Microsoft Entra Suite
    - Microsoft Agent 365

If your organization has at least one Microsoft Copilot license assigned to a user, your SharePoint administrators automatically receive access to [SharePoint Advanced Management capabilities to support your Copilot deployment](sharepoint-advanced-management-features-copilot-license).

**Some features, such as [restricted site creation](/en-us/sharepoint/restricted-site-creation-by-apps), require the SharePoint Advanced Management Plan 1 add-on**. You can purchase this add-on through:

- The Microsoft 365 admin center
- A Cloud Solution Provider (CSP)
- Volume licensing enrollment

External users don't require a license.

For more information about Microsoft licensing, see [Understand, choose, and manage your Microsoft licenses](https://www.microsoft.com/en-us/Licensing/).

## Role-based access control (RBAC) role assignments

To access the SharePoint admin center and use SharePoint Advanced Management capabilities, you must have an appropriate role assigned in Microsoft Entra ID. Assign these roles in either the Microsoft Entra admin center or the Microsoft 365 admin center.

- **[SharePoint Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#sharepoint-administrator)**: Provides full administrative control over the SharePoint Online service, including sites, policies, groups, and operational tasks, such as service health and support.
- **[SharePoint Advanced Management Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#sharepoint-advanced-management-administrator)**: Includes all SharePoint Administrator capabilities, plus advanced governance capabilities such as:

    - Viewing metadata (names, paths, URLs) across SharePoint content
    - Removing permissions from content at scale
    - Managing SharePoint Advanced Management features

## SharePoint Online PowerShell module

The SharePoint Online Management Shell is a Windows PowerShell module that you can use to manage SharePoint settings at the organization and site level. To use SharePoint Online PowerShell commands, you need to install the SharePoint Online Management Shell module and connect it to the SharePoint Online service.

1. Always [download the latest SharePoint Online Management Shell](https://go.microsoft.com/fwlink/p/?LinkId=255251) before running any of the commands.
2. In your PowerShell console, connect to SharePoint. To learn how, see [Getting started with SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).

Note

If you installed a previous version of the SharePoint Online Management Shell, see [SharePoint Online PowerShell command doesn't work correctly](/en-us/troubleshoot/sharepoint/administration/sharepoint-online-powershell-command-does-not-work-correctly) for instructions on removing older versions.
