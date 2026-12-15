---
source: https://learn.microsoft.com/sharepoint/find-your-office-365-tenant-id
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8H0RcEzbjyUIhravVCB67XSbdj0="
last_modified: Fri, 04 Dec 2026 19:27:15 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/find-your-office-365-tenant-id
sha256: 38c4e01e3765eda58494618c7e1e32e74d02c0b346d577d2c51a2e8a63a1d67f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Find your Microsoft 365 tenant ID - SharePoint in Microsoft 365

Your Microsoft 365 tenant ID is a globally unique identifier (GUID) that is different than your organization name or domain. You can use this identifier when configuring OneDrive policies.

## Find your Microsoft 365 tenant ID in the Microsoft Entra admin center

Your tenant ID can be found in the **Tenant ID** box on the [Overview page](https://entra.microsoft.com/#view/Microsoft_AAD_IAM/TenantOverview.ReactView).

[![Screenshot that shows the Directory Properties pane in the Entra Admin Center dashboard.](sharepointonline/media/find-m365-tenant-id-dashboard.png)](sharepointonline/media/find-m365-tenant-id-dashboard.png#lightbox)

Note

For info about finding your tenant ID by using PowerShell instead, first read [Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/installation?view=graph-powershell-1.0&amp;preserve-view=true) and then use [Get-MgOrganization](/en-us/powershell/module/microsoft.graph.identity.directorymanagement/get-mgorganization?view=graph-powershell-1.0&amp;preserve-view=true).
