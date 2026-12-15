---
source: https://learn.microsoft.com/entra/identity/conditional-access/service-dependencies
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "xGklTcHs2Mbd+gS6Dd5V1xJXnq8="
last_modified: Sat, 05 Dec 2026 09:53:19 GMT
learn_updated_at: 2026-05-13T17:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/conditional-access/service-dependencies
sha256: 6df79a46a1c38a2d98b7e08d3b748441bf3586ed74fbe34e853e0ddcc834e567
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Conditional Access service dependencies - Microsoft Entra ID

## Overview

With Conditional Access policies, you specify requirements to use websites and services. For example, your requirements can include requiring multifactor authentication (MFA) or [managed devices](concept-conditional-access-grant).

When you use a site or service directly, it's usually easy to see how a related policy affects you. For example, if you set a policy that requires multifactor authentication (MFA) for SharePoint Online, MFA is required for each sign-in to the SharePoint web portal. But sometimes it's hard to know how a policy affects you because some cloud apps depend on other cloud apps. For example, Microsoft Teams lets you use resources in SharePoint Online. So, when you use Microsoft Teams in this scenario, you're also subject to the SharePoint MFA policy.

Tip

Use the [Office 365](concept-conditional-access-cloud-apps#office-365) app to target all Office apps and avoid issues with service dependencies in the Office stack.

## Policy enforcement

If you have a service dependency configured, the policy can apply using early-bound or late-bound enforcement.

- **Early-bound policy enforcement** means a user must meet the dependent service policy before using the calling app. For example, a user must meet the SharePoint policy before signing in to Microsoft Teams.
- **Late-bound policy enforcement** happens after the user signs in to the calling app. Enforcement is deferred until the calling app requests a token for the downstream service. Examples include Microsoft Teams accessing Planner, and Office.com accessing SharePoint.

The following diagram shows Microsoft Teams service dependencies. Solid arrows indicate early-bound enforcement, and the dashed arrow for Planner indicates late-bound enforcement.

![A diagram showing Microsoft Teams service dependencies.](media/service-dependencies/01.png)

Set common policies across related apps and services whenever possible. A consistent security posture gives you the best user experience. For example, setting a common policy across Exchange Online, SharePoint Online, and Microsoft Teams reduces prompts that can come from different policies applied to downstream services.

To set a common policy for Microsoft 365 apps, use the [Office 365 app](concept-conditional-access-cloud-apps#office-365) instead of targeting individual applications.

The following table lists some more service dependencies, where the client apps must satisfy. This list isn't exhaustive.

| Client apps | Downstream service | Enforcement |
| --- | --- | --- |
| Azure Data Lake | Windows Azure Service Management API (portal and API) | Early-bound |
| Azure portal | Exchange | Early-bound |
|  | SharePoint | Early-bound |
|  | Microsoft 365 Reporting Service | Early-bound |
|  | Windows 365 | Early-bound |
| Microsoft Classroom | Exchange | Early-bound |
|  | SharePoint | Early-bound |
| Microsoft Intune Portal Extension | Microsoft Intune | Early-bound |
|  | Windows 365 | Early-bound |
| Microsoft Teams | Exchange | Early-bound |
|  | MS Planner | Late-bound |
|  | Microsoft Stream | Late-bound |
|  | SharePoint | Early-bound |
|  | Microsoft Whiteboard | Late-bound |
| Microsoft 365 portal | Exchange | Early-bound |
|  | SharePoint | Early-bound |
|  | Microsoft Teams Services | Early-bound |
|  | Microsoft 365 Reporting Service | Early-bound |
|  | Windows 365 | Early-bound |
| Outlook groups | Exchange | Early-bound |
|  | SharePoint | Early-bound |
| Power Apps | Windows Azure Service Management API (portal and API) | Early-bound |
|  | Windows Azure Active Directory | Early-bound |
|  | SharePoint | Early-bound |
|  | Exchange | Early-bound |
| Power Automate | Power Apps | Early-bound |
| Project | Dynamics CRM | Early-bound |
| Visual Studio | Windows Azure Service Management API (portal and API) | Early-bound |
| Microsoft Forms | Exchange | Early-bound |
|  | SharePoint | Early-bound |
| Microsoft To Do | Exchange | Early-bound |
| SharePoint | SharePoint Online Web Client Extensibility | Early-bound |
|  | SharePoint Online Web Client Extensibility Isolated | Early-bound |
|  | SharePoint Client Extensibility web application principal (where present) | Early-bound |

## Troubleshooting service dependencies

The Microsoft Entra sign-in log is a valuable source of information when you troubleshoot why and how a Conditional Access policy applies in your environment. The sign-in logs include helpful information like applications, resources, and audiences. For more information about troubleshooting unexpected sign-in outcomes related to Conditional Access, see the article [Troubleshooting sign-in problems with Conditional Access](troubleshoot-conditional-access#service-dependencies).
