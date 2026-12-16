---
source: https://learn.microsoft.com/defender-xdr/api-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "2BdZzTPE27tEh2L6XRTPgy6VlCA="
last_modified: Sat, 05 Dec 2026 09:23:38 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/api-overview
sha256: a3f02455506e40436cf2f10cef4a44e412a2919498bbe3a0cfe296ae8a5ced4f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of Microsoft Defender XDR APIs - Microsoft Defender XDR

Note

The **Microsoft Graph security API** is a unified schema and interface that integrates with various Microsoft security solutions and Microsoft security partners. To get started, see [Use the Microsoft Graph security API](/en-us/graph/api/resources/security-api-overview).

Important

Some information relates to prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Microsoft Defender is built on top of an integration-ready platform.

Use the Microsoft Defender APIs to automate workflows based on the shared incident and advanced hunting tables.

- **[Combined incidents queue](api-incident)** - Focus on what's critical by grouping the full attack scope and all impacted assets together under the incident API.
- **[Cross-product threat hunting](api-advanced-hunting)** - Leverage your security team's organizational knowledge to hunt for signs of compromise, by creating your own custom queries to sift over raw data collected from multiple protection products.
- **[Event streaming API](streaming-api)** - Ship real-time events and alerts in a single data stream as they occur.

Along with these Microsoft Defender-specific APIs, each of our other security products expose [additional APIs](api-articles) to help you take advantage of their unique capabilities.

Note

The transition to the unified portal should not affect the PowerBi dashboards based on Microsoft Defender for Endpoint APIs. You can continue to work with the existing APIs regardless of the interactive portal transition.

Watch this short video to learn how you can use Microsoft Defender XDR to automate workflows and integrate apps.

## Learn more

| **Understand how to access the APIs** |
| --- |
| [Use the Microsoft Graph security API - Microsoft Graph | Microsoft Learn](/en-us/graph/api/resources/security-api-overview) |
| [Learn about API quotas and licensing](/en-us/legal/microsoft-365/api-terms) |
| [Access the Microsoft Defender XDR APIs](api-access) |
| **Build apps** |
| [Create a 'Hello world' app](api-hello-world) |
| [Create an app to access Microsoft Defender APIs on behalf of a user](api-create-app-user-context) |
| [Create an app to access Microsoft Defender without a user](api-create-app-web) |
| [Create an app with multi-tenant partner access to Microsoft Defender APIs](api-partner-access) |
| **Troubleshoot and maintain your apps** |
| [Understand API error codes](api-error-codes) |
| [Manage secrets in your apps with Azure Key Vault](/en-us/training/modules/manage-secrets-with-azure-key-vault/) |
| [Implement OAuth 2.0 authorization for user sign in](/en-us/azure/active-directory/develop/active-directory-v2-protocols-oauth-code) |

Tip

Do you want to learn more? Engage with the Microsoft Security community in our Tech Community: [Microsoft Defender XDR Tech Community](https://techcommunity.microsoft.com/t5/microsoft-365-defender/bd-p/MicrosoftThreatProtection).
