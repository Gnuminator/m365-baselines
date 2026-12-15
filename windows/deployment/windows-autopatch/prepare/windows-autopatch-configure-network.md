---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/prepare/windows-autopatch-configure-network
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QsduYmuiOm2EQg/Rl4vyADVAwK8="
last_modified: Fri, 04 Dec 2026 03:10:46 GMT
learn_updated_at: 2026-11-17T15:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/prepare/windows-autopatch-configure-network
sha256: 469257620887584835a73baa8d464a3815f9dc499f1b69c3ad5df992b9926c1e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure your network

## Proxy configuration

### Proxy requirements

The proxy or firewall must support TLS 1.2. Otherwise, you might have to disable protocol detection.

### Required Microsoft product endpoints

There are URLs from several Microsoft products that must be in the allowed list so that Windows Autopatch devices can communicate with those Microsoft services. Use the links to see the complete list for each product.

| Microsoft service | URLs required on Allowlist |
| --- | --- |
| Microsoft Entra ID | [Hybrid identity required ports and protocols](/en-us/azure/active-directory/hybrid/reference-connect-ports)<br>[Active Directory and Active Directory Domain Services Port Requirements](/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd772723%28v=ws.10%29) |
| Microsoft Intune | [Intune network configuration requirements](/en-us/mem/intune/fundamentals/network-bandwidth-use)<br>[Network endpoints for Microsoft Intune](/en-us/mem/intune/fundamentals/intune-endpoints) |
| Windows Update client policies | [Windows Update client policies firewall and proxy requirements](https://support.microsoft.com/help/3084568/can-t-download-updates-from-windows-update-from-behind-a-firewall-or-p) |
| Windows 10/11 Enterprise including Windows Update client policies | [Manage connection endpoints for Windows 10 Enterprise, version 1909](/en-us/windows/privacy/manage-windows-1909-endpoints)<br>[Manage connection endpoints for Windows 10 Enterprise, version 2004](/en-us/windows/privacy/manage-windows-2004-endpoints)<br><br>[Connection endpoints for Windows 10 Enterprise, version 20H2](/en-us/windows/privacy/manage-windows-20h2-endpoints)<br><br>[Manage connection endpoints for Windows 10 Enterprise, version 21H1](/en-us/windows/privacy/manage-windows-21h1-endpoints)<br><br>[Manage connection endpoints for Windows 10 Enterprise, version 21H2](/en-us/windows/privacy/manage-windows-21h2-endpoints)<br><br>[Manage connection endpoints for Windows 11 Enterprise](/en-us/windows/privacy/manage-windows-11-endpoints) |
| Microsoft 365 | [Microsoft 365 URL and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide&amp;preserve-view=true) |
| Microsoft Edge | [Allowlist for Microsoft Edge Endpoints](/en-us/deployedge/microsoft-edge-security-endpoints) |
| Microsoft Teams | [Office 365 URLs and IP address ranges](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges) |

### Required Windows Autopatch endpoints for proxy and firewall rules

Windows Autopatch is a cloud service. There's a set of endpoints that Windows Autopatch services must be able to reach for the various aspects of the Windows Autopatch service.

You can optimize your network by sending all trusted Microsoft 365 network requests directly through your firewall or proxy to bypass authentication, and all additional packet-level inspection or processing. This process reduces latency and your perimeter capacity requirements.

The URLs specfied in the table that follows must be on the allowed list of your proxy and firewall so that Windows Autopatch devices can communicate with Microsoft services. The Windows Autopatch URL is used for anything our service runs on the customer API. You must ensure this URL is always accessible on your corporate network.

| Microsoft service | URLs required on allowlist |
| --- | --- |
| Windows Autopatch | - mmdcustomer.microsoft.com<br>- mmdls.microsoft.com<br>- devicelistenerprod.microsoft.com (devicelistenprod.eudb.microsoft.com for tenants with billing addresses in the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn#eu-data-boundary-countries-and-datacenter-locations))<br>- login.windows.net<br>- device.autopatch.microsoft.com<br>- services.autopatch.microsoft.com<br>- payloadprod\*.blob.core.windows.net<br>- \*.webpubsub.azure.com |

## Delivery Optimization

Delivery Optimization is a peer-to-peer distribution technology available in Windows 10 and Windows 11 that allows devices to share content, such as updates, that the devices downloaded from Microsoft over the internet. Delivery Optimization can help reduce network bandwidth because the device can get portions of the update from another device on the same local network instead of having to download the update completely from Microsoft.

For more information, see [What is Delivery Optimization?](/en-us/windows/deployment/do/waas-delivery-optimization)
