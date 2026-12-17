---
source: https://learn.microsoft.com/deployedge/edge-learnmore-copilot-page-summary-results
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "5BTXrxJLjnHpWUBdxYwvQd3LKhk="
last_modified: Fri, 04 Dec 2026 02:31:14 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/edge-learnmore-copilot-page-summary-results
sha256: d9cd2a3a3906f0ae93093593fb786e53560aee26ebe5551f214e7a03eb4f5c35
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Copilot in Edge webpage summarization behavior

The charts below illustrate scenarios in which Copilot in Edge for Business may access page content across different document types. This information will be updated when support for summarization increases. This chart covers the behavior of Microsoft 365 Copilot Chat in Edge for Business which is accessible in the sidepane.

Note

Contextual grounding in Copilot in Edge: This is the ability to ground a chat conversation in the current webpage context. It applies to prompts such as "Summarize this document" or "What does this page say about…" in reference to the tab currently being viewed by the user in the main Edge window. Contextual grounding only applies to instances of chat when using Copilot in the Edge sidebar, because desktop/full-screen instances do not allow for simultaneous web context.

| Document type | Copilot access to page content |
| --- | --- |
| Microsoft 365 Copilot Chat | Copilot access to page content is supported |
| Intranet Sites such as SharePoint | Copilot access to page content is supported *Embedded Office docs in SharePoint aren't supported* |
| Public Sites such as Wikipedia | Copilot access to page content is supported |
| Outlook Web App | Copilot access to page content is supported |
| PDFs | Copilot access to page content is supported |
| Office Documents | Copilot access to page content isn't supported |

## Blocking Copilot Chat in Edge for Business Access to Page Content through DLP

Edge for Business is integrated with Microsoft Purview and Intune MAM to provide Copilot blocking mechanisms through DLP. The table below outlines all the policies and their setting value for which Copilot will be **BLOCKED** from accessing page content.

| DLP Provider | Policy | Policy Value |
| --- | --- | --- |
| **Microsoft Purview Endpoint DLP** [*Sensitive service domain groups*](/en-us/purview/dlp-configure-endpoint-settings#sensitive-service-domain-groups) | Copy | Block or override |
|  | Print | Block or override |
|  | Save Webpage As | Block or override |
| **Intune MAM** | Clipboard | Block |
|  | Print | Block |
|  | Upload | Block |
|  | Download | Block |
| **Microsoft Purview DLP** [*Policies for Managed App interactions*](/en-us/purview/dlp-browser-dlp-learn#policies-for-managed-app-interactions) | Download | Block |
|  | Copy | Block |
|  | Print | Block |
|  | Dev tools | Block |
| **Microsoft Purview Information Protection (MIP)** *For Office documents* | Extract | Block |

## Blocking Copilot Chat in Edge Access to Page Content through Group Policy

Please use our [EdgeEntraCopilotPageContext](/en-us/deployedge/microsoft-edge-browser-policies/edgeentracopilotpagecontext) group policy to block Copilot’s access to page content in your tenant.
