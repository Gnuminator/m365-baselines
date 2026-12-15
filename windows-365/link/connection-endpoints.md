---
source: https://learn.microsoft.com/windows-365/link/connection-endpoints
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TTPaZSDvcLU+LCBksR1DOdKikNY="
last_modified: Sat, 05 Dec 2026 08:16:31 GMT
learn_updated_at: 2026-09-14T20:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/connection-endpoints
sha256: 3588be904f269b02f09e46400358edeafea33905cd799121a601d336f2ee149c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connection endpoints for Windows 365 Link

Some Windows 365 Link components, apps, and related services transfer data to Microsoft network endpoints. This article lists different endpoints and URLs that must be allowed in your network configuration (proxy or firewall) for those components to function.

These endpoints are required to be accessed by the Windows 365 Link device. If a proxy server is used in between the Link device and the internet, these endpoints must have authentication bypassed. The Windows 365 Link device won't support proxy authentication because many of these endpoints are needed without a user context (like during the logon process or before a user authenticates).

This list is designed as a starting point for your network connectivity. Windows 365, Intune, and Microsoft Entra ID are evolving services and changes can occur regularly. Check the service pages linked to from this page frequently in case updates are made. Your own configurations might require adding more URLs. When troubleshooting make sure that your network engineers:

- Can validate connections made from the Link device.
- Identify if other URLs or connectivity must be allowed.

The following methodology was used to derive these network endpoints:

1. Unbox and plug in Windows 365 Link with an ethernet cable.
2. Begin a Windows Update cycle to ensure the latest version of the OS (tested in May 2025).
3. Join a representative Microsoft Entra and Intune tenant, and connect to a Windows 365 Cloud PC.
4. Use the device at various times for one week, including various Intune commands (like Reset, Collect Diagnostics, Sync, and so on).
5. All HTTP/(S) requests were captured at the internet egress.
6. Other endpoints are added from the relevant Intune / Windows documentation to support global regions.

| Purpose | Endpoints required |
| --- | --- |
| Authentication. These endpoints must authenticate with Microsoft Entra ID to perform Microsoft Entra join and enable user authentication. | login.microsoftonline.com login.live.com www.microsoft.com \*.microsoftaik.azure.net aadcdn.msauth.net aadcdn.msauthimages.net login.microsoft.com aadcdn.msftauth.net graph.windows.net |
| Connectivity. Network Connection Status Indicator (NCSI) detects internet connectivity and corporate network connectivity status. NCSI sends a DNS request and HTTP query to this endpoint to determine if the device can communicate with the Internet. If you turn off traffic for this endpoint, NCSI can't determine if the device is connected to the internet, and the network status tray icon shows a warning. | https://www.msftconnecttest.com ipv6.msftconnecttest.com |
| Security. These endpoints are used for certificate updates, and Microsoft Defender Protections. | ocsp.digicert.com \*.endpoint.security.microsoft.com ctldl.windowsupdate.com mscrl.microsoft.com wdcp.microsoft.com fpt.dfp.microsoft.com |
| Windows Update | \*.windowsupdate.com \*.mp.microsoft.com \*.update.microsoft.com |
| Windows Push Notification Services. WNS enables third-party developers to send toast, tile, badge, and raw updates from their own cloud service. This service provides a mechanism to deliver new updates to your users in a power-efficient and dependable way. If you turn off traffic for this endpoint, push notifications don't work, including MDM device management, mail synchronization, settings synchronization. | \*.wns.windows.com \*.notify.windows.com |
| Location. The following endpoint is used for location data. If you turn off traffic for this endpoint, Windows 365 Link can't detect its current location (or time zone) | inference.location.live.net |
| [Intune](/en-us/intune/intune-service/fundamentals/intune-endpoints) | Manage.microsoft.com \*.manage.microsoft.com \*.mp.microsoft.com Ecs.office.com \*.spserv.microsoft.com enterpriseregistration.windows.net certauth.enterpriseregistration.windows.net lgmsapeweu.blob.core.windows.net lgmsapewus2.blob.core.windows.net lgmsapesea.blob.core.windows.net lgmsapeaus.blob.core.windows.net lgmsapeind.blob.core.windows.net \*.attest.azure.net checkin.dm.microsoft.com \*.azureedge.net |
| [Diagnostic data](windows-cpc-os-privacy-data#windows-cpc-diagnostic-data) | \*.data.microsoft.com |
| Browser. These endpoints are used by the WebView components within the Link Device. | edge.microsoft.com static.edge.microsoftapp.net edge-cloud-resource-static.azureedge.net edge-mobile-static.azureedge.net |

## Additional service endpoints

### Windows 365

Windows 365 Link connects to the Windows 365 Service. Therefore, the device must connect to the endpoints listed under [End user devices](/en-us/azure/virtual-desktop/required-fqdn-endpoint?tabs=azure#end-user-devices).

### Microsoft Teams

The Windows 365 Link device optimizes traffic to Microsoft Teams by offloading media connections directly from the device to the Microsoft Teams service. Therefore, connections must be allowed to the Microsoft Teams services as described in [Microsoft 365 URLs and IP address ranges under Microsoft Teams](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide#microsoft-teams).

## Additional endpoints

Depending on your configurations, you might need to enable other endpoints not listed here. This could be for many reasons, but may include:

- MMR Call Redirection to third party call center providers.
- Additional authentication services (like ADFS, third party IdPs, or MFA providers).

## Additional ports and network requirements

The Windows 365 Link device might need:

- UDP 53 – DNS
- UDP 67 – DHCP
- UDP 123 – SNTP (Connection to Time.Windows.Com)
