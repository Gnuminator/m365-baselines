---
source: https://learn.microsoft.com/windows-365/enterprise/partner-integration-scenarios
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pvT98XWNETsQ9tfW//h7hTyCETM="
last_modified: Sat, 05 Dec 2026 08:16:13 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/partner-integration-scenarios
sha256: fefb1b15bc061cf48af3c93ed6262db25001178a327c4a7dd28defc526d6cabe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Partner integration scenarios for Windows 365.

The following partner integration scenarios support partner protocols on top of Windows 365, without compromising the simplicity and predictability that Windows 365 delivers.

| Partner | Supported clients | Gateway service | Connection protocol | Supported service plans |
| --- | --- | --- | --- | --- |
| Citrix | Citrix Workspace web client Citrix Workspace desktop clients for supported platforms | Citrix Cloud Gateway Service | Citrix HDX | Windows 365 Enterprise, Windows 365 Flex |
| HP | HP Anyware web client HP Anyware desktop clients for supported platforms | HP Anyware Cloud Gateway Service | HP Anyware | Enterprise, GPU-enabled Enterprise |
| Omnissa | Omnissa Workspace ONE web client Omnissa ONE desktop clients for supported platforms | Omnissa Cloud Gateway Service | Omnissa Blast | Enterprise |

While scenarios not listed here might still work in customers’ production environment, they aren't supported by Microsoft.

Note

On-premises gateway services aren't supported.

Important

For the partner agent to be in a supported state, it must be installed through the standard provisioning process by assigning users a partner license in the partner portal. Manual installation of the partner agent isn't a supported method.

## User connection process with partner integration

![Diagram of Windows 365 partner supported connection process.](media/partner-integration-scenarios/partner-integration-connection-process.png)

1. A user authenticates using Microsoft Entra ID, on-premises Active Directory, or a third-party identity provider.
2. Windows 365 establishes a connection to the partner cloud gateway using partner protocols.
3. A Cloud PC is assigned to the user and is accessible from the web/workspace portals.
4. Windows 365 establishes a connection to the Cloud PC using partner protocols.
