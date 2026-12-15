---
source: https://learn.microsoft.com/copilot/plan/microsoft-copilot-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jURW9z2NnXrYoDdgMxCGKYfjQGw="
last_modified: Fri, 04 Dec 2026 19:34:56 GMT
learn_updated_at: 2026-12-04T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/plan/microsoft-copilot-requirements
sha256: 24f9da4888c4ca5e302c01106f236c0c99f452a7e0d2ee697bac85a82cc8eb71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Copilot requirements

Before you deploy Microsoft Copilot or make Microsoft Copilot Chat available in your organization, review the requirements in this article. Requirements vary based on the Copilot experience and Microsoft 365 app that your users access.

Note

Microsoft 365 Copilot is now named Microsoft Copilot, and Microsoft 365 Copilot Chat is now named Microsoft Copilot Chat. The primary URL for accessing the updated Copilot app is changing to `copilot.cloud.microsoft`. To help ensure users' connections aren't blocked, see Network requirements (in this article).

## Requirements at a glance

The following table summarizes requirements for Microsoft Copilot and Microsoft Copilot Chat. For more information about the differences between these experiences, see [Compare Copilot Chat to Microsoft Copilot](copilot-overview#compare-microsoft-365-copilot-licenses).

| Category | [Microsoft Copilot](copilot-overview) (formerly Microsoft 365 Copilot) | [Microsoft Copilot Chat](copilot-overview) (formerly Microsoft 365 Copilot Chat) |
| --- | --- | --- |
| Microsoft Copilot license | Required for licensed Microsoft Copilot capabilities | Not required for eligible users |
| Microsoft Entra ID account | Required | Required |
| Exchange Online mailbox | Required for mailbox-grounded experiences | Required only for experiences that use mailbox data |
| Supported Microsoft 365 apps and services | Required for app-specific experiences | Required for app-specific experiences |
| Operating system requirements for the Microsoft Copilot app | Required | Required |
| Supported browser and cookies | Required for web-based experiences | Required for web-based experiences |
| Microsoft 365 and Copilot network requirements | Required | Required |
| Secure & governed foundation | Recommended | Recommended |
| Web search | Configurable | Configurable |

Note

Chat experiences in Word, Excel, and PowerPoint vary depending on the user's license and tenant configuration. For an overview of the available experiences, see [Microsoft Copilot overview](copilot-overview#copilot-features-in-microsoft-365-apps).

## Licensing requirements

| Experience | License requirement |
| --- | --- |
| Microsoft Copilot | Users need a Microsoft Copilot license. You can purchase Microsoft Copilot without a qualifying Microsoft 365 subscription. Users need licenses for the Microsoft 365 apps and services where they plan to use Copilot. For licensing options, see [License options for Microsoft Copilot](copilot-license-options) and the [Microsoft Copilot service description](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot). Microsoft Copilot isn't available with device-based licensing for Microsoft 365 Apps for enterprise. |
| Microsoft Copilot Chat | A Microsoft Copilot license isn't required for Copilot Chat. For guidance on managing user access, see [Ensure users can access Microsoft Copilot Chat](../manage/manage-copilot-chat#ensure-users-can-access-microsoft-copilot-chat). |

## Identity and sign-in requirements

Users must have a work or school account in Microsoft Entra ID. You can add or synchronize users by using the [onboarding wizard in the Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home?Q=m365setup#/modernonboarding/identitywizard).

For administrative access, assign roles based on the tasks an administrator needs to perform. The AI Administrator role provides access to Copilot and AI administration capabilities without requiring Global Administrator permissions. For more information, see [About admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

## Mailbox requirements

Microsoft Copilot supports primary mailboxes hosted in Exchange Online. Copilot can also use content that a user is permitted to access in archive, shared, and delegate mailboxes.

An Exchange Online mailbox is required for experiences that use email, calendar, meeting, or other mailbox data. The availability of a specific experience can also depend on the app, license, and tenant configuration.

Microsoft Copilot isn't available in group mailboxes.

## Microsoft 365 app and service requirements

Deploy and configure the Microsoft 365 apps and services that provide the Copilot experiences your organization plans to use.

| Apps | Description |
| --- | --- |
| [Microsoft 365 Apps](/en-us/microsoft-365-apps/deploy/about-microsoft-365-apps) | Deploy Microsoft 365 Apps to users who need Copilot in desktop apps. Use the [Microsoft 365 Apps setup guide in the Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home?Q=learndocs#/modernonboarding/microsoft365copilotsetupguide). Review the privacy controls for connected experiences. These controls can affect the availability of Copilot features. For more information, see [Microsoft Copilot and privacy controls for connected experiences](microsoft-365-copilot-privacy#microsoft-copilot-and-privacy-controls-for-connected-experiences).The Office Feature Updates task must run on its regular schedule and reach the required network resources for core Copilot experiences in apps such as Word, Excel, PowerPoint, and OneNote. For more information, see [Office Feature Updates task description and FAQ](/en-us/microsoft-365/troubleshoot/updates/office-feature-updates-task-faq). |
| [OneDrive](/en-us/sharepoint/onedrive-overview) | Some Copilot features require the user to have a OneDrive account. Use the [OneDrive setup guide in the Microsoft 365 admin center](https://admin.microsoft.com/Adminportal/Home?Q=m365setup#/modernonboarding/onedrivequickstartguide) to configure OneDrive for your users. |
| [Outlook](/en-us/microsoft-365-apps/outlook/overview-new-outlook-windows) | Microsoft Copilot works with supported versions of classic Outlook and new Outlook for Windows and Mac. The user must have an Exchange Online mailbox for mailbox-grounded experiences. |
| [Teams](/en-us/microsoftteams/) | Copilot in Teams is available on supported Windows, Mac, web, Android, and iOS clients. To allow Copilot to reference meeting content after a meeting ends, configure transcription or recording. For more information, see [Configure transcription and captions for Teams meetings](/en-us/microsoftteams/meeting-transcription-captions) and [Teams meeting recording](/en-us/microsoftteams/meeting-recording). |
| [Teams Phone](/en-us/microsoftteams/what-is-phone-system-in-office-365) | Copilot in Teams Phone supports voice over Internet Protocol (VoIP) and public switched telephone network (PSTN) calls. - A Microsoft Copilot license is required for Copilot support in VoIP calls. - A Teams Phone license, calling plan, and Microsoft Copilot license are required for Copilot in PSTN calls. - Transcription or recording must be enabled for Copilot to use call content. Participants receive the applicable transcription or recording notification. |
| [Loop](https://support.microsoft.com/loop/get-started-with-microsoft-loop) | To use Microsoft Copilot with Microsoft Loop, enable Loop for your tenant. For more information, see [Manage Loop workspaces in SharePoint Embedded](/en-us/microsoft-365/loop/loop-workspaces-configuration) and [Enable or disable Loop workspaces in your organization](/en-us/microsoft-365/loop/loop-workspaces-configuration). |
| [Whiteboard](https://www.microsoft.com/microsoft-365/microsoft-whiteboard/digital-whiteboard-app) | To use Microsoft Copilot with Microsoft Whiteboard, enable Whiteboard for your tenant. For more information, see [Manage access to Microsoft Whiteboard for your organization](/en-us/microsoft-365/whiteboard/manage-whiteboard-access-organizations). |

## Operating system requirements

The Microsoft Copilot app is supported on the following operating systems:

- **Windows**: Windows 11, version 22H2 or later
    - Ensure EdgeUpdate is on version `1.3.253.25` or later.
    - Installers are available for x64 and ARM64 devices and can be deployed using Microsoft Intune, Microsoft Configuration Manager, Group Policy, or another software deployment solution.
- **Mac**: macOS 13 (Ventura) and later
- **Mobile devices**:
    - iPhone: iOS 16.0 or later
    - iPad: iPadOS 16.0 or later
    - Android 10 or later

For more detailed information about deploying the Microsoft Copilot app to devices in an organization, see [Deploy the unified Microsoft Copilot application](/en-us/windows/client-management/deploy-unified-copilot-app).

## Browser and cookie requirements

Use a current, supported browser. Microsoft Edge, Google Chrome, Mozilla Firefox, and Apple Safari are supported for Microsoft 365 web experiences.

For Copilot to work in Word for the web, Excel for the web, and PowerPoint for the web, third-party cookies must be enabled.

When users select a link in a Copilot Chat response, including responses from agents built in Copilot Studio, Copilot checks the link with [Safe Links in Microsoft Defender for Office 365](/en-us/defender-office-365/safe-links-about) before it opens. This check requires third-party cookies for `*.safelinks.protection.outlook.com`. If the browser blocks third-party cookies, for example through an organization-managed browser policy, users see an **Unable to verify link** message and the link doesn't open.

To avoid this issue, allow third-party cookies for `[*.]safelinks.protection.outlook.com`. For example:

- In Microsoft Edge or Google Chrome, add `[*.]safelinks.protection.outlook.com` to the `CookiesAllowedForUrls` policy.
- In the browser cookie settings, add `[*.]safelinks.protection.outlook.com` as a site that's allowed to use third-party cookies.

## Mobile requirements

Use a supported version of the Microsoft 365 or Copilot mobile app and a supported mobile operating system. For current operating system requirements, see the app listing in the Apple App Store or Google Play Store and the applicable Microsoft 365 mobile app documentation.

## Network requirements

Copilot experiences use Microsoft 365 network connections and endpoints. Configure your network so that required Microsoft 365 and Copilot traffic isn't blocked or altered in ways that prevent the service from working.

### Microsoft 365 and Copilot endpoints

- Allow the [worldwide Microsoft 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges).
- Add the [Microsoft Copilot endpoints to your allow list](add-copilot-endpoints-allowlist).
- Follow [Microsoft 365 network connectivity principles and best practices](/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles).

### The cloud.microsoft domain

Add `*.cloud.microsoft` to your organization's allow lists on devices and network infrastructure. Verify that URL filtering, proxy policies, firewall rules, tenant restrictions, Conditional Access policies, and app control policies don't block `copilot.cloud.microsoft` or the Copilot app.

Microsoft doesn't support allowing only selected Microsoft 365 application URLs within the `*.cloud.microsoft` domain. Allow the entire domain to help maintain service reliability.

If your organization blocks `copilot.cloud.microsoft` to prevent personal Microsoft account sign-in, consider using [tenant restrictions](/en-us/entra/external-id/tenant-restrictions-v2#step-2-block-consumer-account-or-microsoft-account-tenants) as a targeted control.

For more information, see [Unified cloud.microsoft domain for Microsoft 365 apps](/en-us/microsoft-365/enterprise/cloud-microsoft-domain).

### WebSockets requirements

Verify full WebSocket Secure (WSS) connectivity from user devices running Microsoft 365 applications to these domains:

- `*.office.com`
- `*.cloud.microsoft`
- `copilot.cloud.microsoft`

Copilot integrations can fail when a network perimeter blocks WSS, a network device performs Transport Layer Security inspection that interferes with the connection, or a proxy enforces aggressive connection timeouts.

Work with the teams that manage network security, proxies, firewalls, secure web gateways, or SSE/SASE services to allow the required traffic. You can test connectivity to the `*.cloud.microsoft` domain by using the [connectivity test for the Copilot app](https://connectivity.m365.cloud.microsoft/copilot). You can also use the [Microsoft 365 connectivity test tool](https://connectivity.m365.cloud.microsoft) for broader Microsoft products and service.

### Wildcards, FQDNs, and subdomains

Where Microsoft 365 network guidance specifies a wildcard, allow the wildcard and its required subdomains. Microsoft 365 services are dynamic and don't provide a fixed list of individual fully qualified domain names for every Copilot feature and scenario.

## Secure and governed foundation

Although not required, it's strongly recommended to configure a secure and governed foundation for Microsoft Copilot. When your organization's data is well governed, current, and appropriately shared, Copilot can deliver accurate, relevant, and secure responses. By using SharePoint Advanced Management and Microsoft Purview capabilities, you can:

- Remediate oversharing
- Set up guardrails to protect data by default
- Meet AI regulations and regulatory requirements

The following table summarizes capabilities you can configure. Also see [Secure and govern Microsoft Copilot: Foundational deployment guidance](secure-govern-copilot-foundational-deployment-guidance).

| Product | Description |
| --- | --- |
| [SharePoint Advanced Management](/en-us/sharepoint/advanced-management) | SharePoint Advanced Management is a set of configurable capabilities that provides administrative content governance controls for SharePoint and OneDrive. SharePoint Advanced Management is available as part of Microsoft 365 Copilot or as an add-on. See [What is SharePoint Advanced Management?](/en-us/sharepoint/advanced-management) |
| [Microsoft Purview](/en-us/purview/purview) | Microsoft Purview helps to mitigate and manage the risks associated with AI usage, and implement corresponding protection and governance controls. See the following articles: - [Use Microsoft Purview to manage data security & compliance for Microsoft Copilot & Microsoft Copilot Chat](/en-us/purview/ai-m365-copilot)- [Enable sensitivity labels for files in SharePoint and OneDrive](/en-us/purview/sensitivity-labels-sharepoint-onedrive-files) |

## Web search requirements

Web search is a configurable Copilot capability. When web search is allowed and information from the web can improve a response, Copilot can retrieve information from the Bing search service.

Admins can manage web search by using the applicable Copilot policy. For more information, see [Manage web search in Microsoft Copilot and Microsoft Copilot Chat](manage-public-web-access).

## Validate a user's configuration

Use the [Copilot License Details diagnostic](https://aka.ms/CopilotLicenseDetails) to check whether a user account meets applicable licensing requirements for Copilot features.
