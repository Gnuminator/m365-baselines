---
source: https://learn.microsoft.com/deployedge/microsoft-edge-security-endpoints
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "GbwoDJuFuoI7cz6rCE6o8R3tKw0="
last_modified: Fri, 04 Dec 2026 03:18:08 GMT
learn_updated_at: 2026-11-20T18:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-security-endpoints
sha256: 16d5a1f344351a6d6812c9f54b95b56797c1193d5083bd15dd4d5aea69addfe7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Allowlist for Microsoft Edge endpoints

Microsoft Edge requires connectivity to the Internet to support its features. This article identifies the domain URLs that you need to add to the Allow list to ensure communications through firewalls and other security mechanisms.

Note

Applies to Microsoft Edge version 77 or later.

## Domain URLs to allow

Allow the following domain URLs for Microsoft Edge.

### Update Service

The service that Microsoft Edge uses to check for new updates.

- `https://msedge.api.cdp.microsoft.com`

### Experimentation and Configuration service

- `https://config.edge.skype.com`

### Download locations for Microsoft Edge

Locations Microsoft Edge can be downloaded from during an initial install or when an update is available. The download location determined by the Update Service.

#### HTTP

- `http://msedge.f.tlu.dl.delivery.mp.microsoft.com`
- `http://msedge.f.dl.delivery.mp.microsoft.com`
- `http://msedge.b.tlu.dl.delivery.mp.microsoft.com`
- `http://msedge.b.dl.delivery.mp.microsoft.com`

#### HTTPS

- `https://msedge.sf.tlu.dl.delivery.mp.microsoft.com`
- `https://msedge.sf.dl.delivery.mp.microsoft.com`
- `https://msedge.sb.tlu.dl.delivery.mp.microsoft.com`
- `https://msedge.sb.dl.delivery.mp.microsoft.com`
    Tip

    To simplify the allow list for download locations a wild card can be used: `*.dl.delivery.mp.microsoft.com`

### Download locations for Microsoft Edge Extensions

Locations Microsoft Edge Extensions can be downloaded from during an initial install or when an update is available. The download location determined by the Update Service.

#### HTTP

- `http://msedgeextensions.f.tlu.dl.delivery.mp.microsoft.com`
- `http://msedgeextensions.f.dl.delivery.mp.microsoft.com`
- `http://msedgeextensions.b.tlu.dl.delivery.mp.microsoft.com`
- `http://msedgeextensions.b.dl.delivery.mp.microsoft.com`

#### HTTPS

- `https://msedgeextensions.sf.tlu.dl.delivery.mp.microsoft.com`
- `https://msedgeextensions.sf.dl.delivery.mp.microsoft.com`
- `https://msedgeextensions.sb.tlu.dl.delivery.mp.microsoft.com`
- `https://msedgeextensions.sb.dl.delivery.mp.microsoft.com`
    Tip

    To simplify the allowlist for download locations a wild card can be used: `*.dl.delivery.mp.microsoft.com`

### Tab groups & Workspaces

The service that supports AI-assisted tab group and Workspace features. These endpoints support auto-naming tab groups and Workspaces on creation, auto-assigning Workspace emojis upon creation, and auto-grouping tabs.

- `https://edge.microsoft.com/taggrouptitlegeneration/api/TitleGeneration/gen/`
- `https://edge.microsoft.com/taggrouptitlegeneration/api/AutoGrouping/groupingacstreaming`
- `https://edge.microsoft.com/taggrouptitlegeneration/api/AutoNaming/workspaceautonaming`

### Optionally for Download Delivery Optimization

For information about delivery optimization, see [Delivery Optimization for Windows 10 updates](/en-us/windows/deployment/update/waas-delivery-optimization).

- Client to Service communication: `*.do.dsp.mp.microsoft.com` (HTTP Port 80, HTTPS Port 443)
- Client to Client communication: TCP port 7680 should be open for inbound traffic

### Sign In

These endpoints are required to ensure proper profile sign-in for both Microsoft personal accounts and Entra ID (formerly Azure AD) enterprise accounts.

- `https://login.live.com`
- `https://login.microsoftonline.com`
- `https://login.microsoft.com`
- `https://login.windows.net`
- `https://odc.officeapps.live.com`
- `https://graph.microsoft.com`
- `https://substrate.office.com`
- `https://privacy.microsoft.com`
- `https://cdn.odc.officeapps.live.com`
- `https://logincdn.msauth.net`

**Note:** This list of endpoints isn't exhaustive and may be updated over time. Refer to official documentation for the latest required endpoints as changes may occur.

#### Apple

This endpoint is required to ensure profile sign-in with Apple.

- `https://appleid.apple.com`

#### Google

These endpoints are required to ensure profile sign-in with Google.

- `https://accounts.google.com`
- `https://oauth2.googleapis.com`

### Passkey authentication

The service that Microsoft Edge uses as a cloud authenticator.

- `wss://edgepasskeysenclave.microsoft.com`

### Sync

These endpoints manage the reading and writing of synced data, rights management for secure data, and notifying the browser when new sync data is available.

- Microsoft Edge sync service endpoints:

    - `https://edge.microsoft.com`
- Azure Information Protection endpoints:

    - `https://api.aadrm.com` (for most tenants)
    - `https://api.aadrm.de` (for tenants in Germany)
    - `https://api.aadrm.cn` (for tenants in China)
- Microsoft Edge cloud messaging service endpoints:

    - `https://*.cloudmessaging.edge.microsoft.com/`
    - `wss://*.cloudmessaging.edge.microsoft.com/`

### Cloud Site List Management

The service that Microsoft Edge uses to download the cloud-hosted site list for Internet Explorer (IE) mode. For more information, see [Cloud Site List Management](https://aka.ms/CloudSiteList)

- `https://edge.microsoft.com/`

### Microsoft Edge management service

The service that Microsoft Edge uses to download the configuration profiles. For more information, see [Microsoft Edge management service](/en-us/deployedge/microsoft-edge-management-service).

- `https://edge.microsoft.com/`
- `https://clients.config.office.net`

### Microsoft Defender SmartScreen services

[Microsoft Defender SmartScreen](/en-us/deployedge/microsoft-edge-security-smartscreen) helps protect users from malicious sites and downloads.

- `https://*.smartscreen.microsoft.com/`
- `https://*.smartscreen-prod.microsoft.com`
- `https://*.urs.microsoft.com/`

### Microsoft Edge Extensions – Malicious extension detection

The service that supports the detection and availability of malicious sideloaded extensions.

- `https://edge.microsoft.com/extensiondiagnostic/v1/clientreport/crx-telemetry`

### Microsoft 365 Copilot Chat

The Edge internal container page that hosts compliant M365 Copilot chat in the sidebar.

Blocking internal `edge://` or `chrome-untrusted://` URLs, or related service endpoints, isn't recommended as this may lead to unexpected errors or impact certain features.

This includes URLs such as:

- `http://edgeservices.bing.com/`
- `https://edgeservices.bing.com/`
- `edge://discover-chat`
- `edge://commercial-copilot-chat`
- `chrome-untrusted://commercial-copilot-chat`
- `https://cr.m365copilotapp.svc.cloud.microsoft/`
- `wss://substrate.svc.cloud.microsoft/m365Copilot/Chathub` (for Writing Assistance)

Note

Instead of blocking these internal URLs, it is recommended to use supported Microsoft Edge policies to control access, which will provide a reliable way to manage Copilot features without impacting browser functionality.

For example, the [EdgeCopilotEnabled](/en-us/deployedge/microsoft-edge-browser-policies/edgecopilotenabled) policy controls whether Copilot is available and the [EdgeEntraCopilotPageContext](/en-us/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext) policy controls Copilot's access to page content.

Copilot in Microsoft Edge also respects M365 admin center Copilot policies. Administrators can control Copilot features, such as Vision, using these policies.

Other endpoints that Copilot requires to function can be found in the [Copilot network requirements](/en-us/copilot/manage#network-requirements).

### Commercial Journeys (Get things done)

The service that supports the Commercial Journeys (Get things done) feature, available to users with a Microsoft 365 Copilot Premium license. For more information, see [Commercial Journeys (Get things done)](/en-us/deployedge/microsoft-edge-management-commercial-journeys).

- `https://m365.cloud.microsoft`

### Copilot new tab page

The service that supports the [Copilot new tab page](/en-us/deployedge/microsoft-edge-management-configure-the-copilot-new-tab-page).

- `https://substrate.office.com/search/api/v1/suggestions` (for SharePoint sites and Copilot prompt work cards)
- `https://graph.microsoft.com` (for Outlook Calendar and M365 files work cards)

### Address bar / Autosuggest

The service that supports Bing Autosuggest in the address bar.

- `https://www.bing.com/qbox`

### Feedback and Diagnostics

The service that supports feedback and diagnostics for desktop and mobile users.

- `https://api.msa.diagnostics.office.com`
- `https://api.diagnostics.office.com`

### Import browser data

The service that supports importing data from Google Chrome.

- `https://edge.microsoft.com/lightning/api/v1/PageConfig`
- `https://edge.microsoft.com/lightning/api/v1/ImportResult`
- `https://edge.microsoft.com/lightning/api/v1/PostLogs`

### Microsoft Graph API

The service that Microsoft Edge uses in the integration with Microsoft Purview for [Data Loss Prevention for Cloud Apps in Edge for Business](/en-us/purview/dlp-browser-dlp-learn). For more information, see [Microsoft Graph overview](/en-us/graph/overview).

- `https://graph.microsoft.com`

### Microsoft Rewards

The service that supports Microsoft Rewards.

- `https://prod.rewardsplatform.microsoft.com/`

### Password Monitor

The service that supports Password Monitor. For more information, see [Password Monitor](/en-us/deployedge/microsoft-edge-security-password-monitor).

- `https://edge.microsoft.com/passwordbreachservice/v1/passwords/breach/query`
- `https://edge.microsoft.com/passwordbreachservice/v1/passwords/breach/prequery`

### Passwords

The service that supports the password affiliation service feature.

- `https://edge.microsoft.com/autofillservice/affiliation/lookup`

### Translate

The service that supports full PDF document translation in the native PDF viewer.

- `https://edge.microsoft.com/edgepdffpt/api/v1/translatepdf`

### Web Content Filtering

The service that supports Web Content Filtering. For more information, see [Configure Web Content Filtering on Microsoft Edge](/en-us/deployedge/microsoft-edge-web-content-filtering).

- `https://edge.microsoft.com/webcontentfiltering/api/categories`
- `https://edge.microsoft.com/webcontentfiltering/api/guestmode-categories`
- `https://edge.microsoft.com/webcontentfiltering/settings/v1`

### Other browser support services

Provide metadata for browser features such as tracking protection, certificate revocation lists, and other browser component updates. Provide downloadable spellcheck dictionaries and ad-blocking blocklists. Provide services to support browser features such as autofill, and extension store.

#### HTTP

- `http://edge.microsoft.com/`
- `http://msedge.f.tlu.dl.delivery.mp.microsoft.com`
- `http://msedge.f.dl.delivery.mp.microsoft.com`
- `http://msedge.b.tlu.dl.delivery.mp.microsoft.com`
- `http://msedge.b.dl.delivery.mp.microsoft.com`

#### HTTPS

- `https://edge.microsoft.com/`
- `https://msedge.sf.tlu.dl.delivery.mp.microsoft.com`
- `https://msedge.sf.dl.delivery.mp.microsoft.com`
- `https://msedge.sb.tlu.dl.delivery.mp.microsoft.com`
- `https://msedge.sb.dl.delivery.mp.microsoft.com`
