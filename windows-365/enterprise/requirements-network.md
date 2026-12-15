---
source: https://learn.microsoft.com/windows-365/enterprise/requirements-network
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "M2WSu26YkCgP2NdC3qez5JULrlM="
last_modified: Fri, 04 Dec 2026 02:48:25 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/requirements-network
sha256: b42177806e8bbf2d33c72c114fe3f4a23b061acf10b67cd60471971b2d484a8a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Network requirements for Windows 365

Windows 365 is a cloud-based service that lets users connect through the internet from any device, from any place, to a Windows Desktop running in Azure. To support these internet connections, you must follow the networking requirements listed in this article.

Each customer has its specific requirements based on the workload they use to calculate the network requirements of their Cloud PC environment.

## Deployment model considerations

The endpoints in this article are required for all Windows 365 deployment models.

#### Azure Network Connection (ANC)

Required endpoints must be accessible from both the Azure virtual network hosting the Cloud PCs and the Cloud PCs themselves. Network controls such as firewalls, Network Security Groups (NSGs), proxies, Secure Web Gateways (SWGs), and TLS inspection must not block or interfere with required Windows 365 connectivity.

#### Microsoft Hosted Network

Microsoft manages the underlying network connectivity for Microsoft Hosted Network deployments. However, any network configuration on the Cloud PC itself, such as VPN, proxy, or Secure Web Gateway (SWG) solutions, must allow access to the required endpoints and DS traffic to ensure successful provisioning, connectivity, and operation.

For more information, see the following articles:

- [Windows 365 network deployment options](/en-us/windows-365/enterprise/windows-365-network-deployment-options)
- [Understanding Windows 365 connectivity requirements (cloud-side connectivity)](/en-us/windows-365/enterprise/understanding-network-connectivity-flows-cloud-side)
- [Understanding network flows for Direct Stream (DS)](/en-us/windows-365/enterprise/understanding-remote-desktop-protocol-traffic)
- [Optimization of DS Traffic](/en-us/windows-365/enterprise/optimization-of-rdp)

## General network requirements

# [Windows 365 Enterprise](#tab/enterprise)
To use your own network and provision Microsoft Entra joined Cloud PCs, you must meet the following requirements:

- Azure virtual network: You must have a virtual network (vNET) in your Azure subscription in the same region as where the Windows 365 desktops are created.
- Network bandwidth: See [Azure’s Network guidelines](/en-us/windows-server/remote/remote-desktop-services/network-guidance).
- A subnet within the vNet and available IP address space.

To use your own network and provision Microsoft Entra hybrid joined Cloud PCs, you must meet the above requirements, and the following requirements:

- The Azure virtual network must be able to resolve DNS entries for your Active Directory Domain Services (AD DS) environment. To support this resolution, define your AD DS DNS servers as the DNS servers for the virtual network.
- The Azure vNet must have network access to an enterprise domain controller, either in Azure or on-premises.

# [Windows 365 Government](#tab/government)
All of the Windows 365 Enterprise **General network requirements** apply to [Windows 365 Government](introduction-windows-365-government) with the following additions:

#### Microsoft Entra joined Cloud PCs

To use your own network and provision Microsoft Entra joined Cloud PCs, you must meet the following requirements:

- The customer must have a subscription in the Azure Government environment.
- Azure virtual network: You must have a virtual network (vNET) in your Azure Government subscription in the same region as where the Windows 365 Cloud PCs are created. For Government Community Cloud (GCC) and Government Community Cloud High (GCCH), this network is a US Gov region.
- Network bandwidth: See [Azure’s Network guidelines](/en-us/windows-server/remote/remote-desktop-services/network-guidance).
- A subnet within the vNet and available IP address space.

#### Microsoft Entra hybrid joined Cloud PCs

To use your own network and provision Microsoft Entra hybrid joined Cloud PCs, you must meet the above requirements, and the following requirements:

- The customer must have a subscription in the Azure Government environment.
- The Azure virtual network must be able to resolve DNS entries for your Active Directory Domain Services (AD DS) environment. To support this resolution, define your AD DS DNS servers as the DNS servers for the virtual network.
- The Azure vNet must have network access to an enterprise domain controller, either in Azure or on-premises.

---

## Allow network connectivity

# [Windows 365 Enterprise](#tab/ent)
You must allow traffic in your network configuration to the following service URLs and ports to support provisioning and management of Cloud PCs and for remote connectivity with Cloud PCs. Although most of the configuration is for the Cloud PC network, end user connectivity occurs from a physical device. Therefore, you must also follow the connectivity guidelines on the physical device network.

| Device or service | Network connectivity required URLs and ports | Notes |
| --- | --- | --- |
| Physical device | [Link](/en-us/azure/virtual-desktop/required-fqdn-endpoint?tabs=azure#end-user-devices) | For Remote Desktop client connectivity and updates. |
| Microsoft Intune service | [Link](/en-us/intune/fundamentals/endpoints) | For Intune cloud services like device management, application delivery, and endpoint analytics. |
| Additional required endpoints | [Link](/en-us/azure/virtual-desktop/required-fqdn-endpoint?tabs=azure#session-host-virtual-machines) | Additional required endpoints (also applicable to Azure Virtual Desktop) |
| Windows 365 service | Link | For provisioning and health checks. |

#### Windows 365 service

The following URLs and ports are required for the provisioning of Cloud PCs and the Azure Network Connection (ANC) health checks:

- \*.infra.windows365.microsoft.com
- Registration endpoints
    - login.microsoftonline.com
    - login.live.com
    - enterpriseregistration.windows.net
    - global.azure-devices-provisioning.net (443 & 5671 outbound)
    - hm-iot-in-prod-prap01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-prod-prau01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-prod-preu01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-prod-prna01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-prod-prna02.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-2-prod-preu01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-2-prod-prna01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-3-prod-preu01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-3-prod-prna01.azure-devices.net (443 & 5671 outbound)
    - hm-iot-in-4-prod-prna01.azure-devices.net (443 & 5671 outbound)

All endpoints connect over port 443 unless otherwise specified.

##### Port 3389

Port 3389 is disabled by default for all newly provisioned Cloud PCs. Microsoft recommends that you keep port 3389 closed. However, if you need port 3389 to be open for any reprovisioned or newly provisioned Cloud PCs using the Azure Network Connection (ANC) deployment option, you can review the following options:

- [Windows 365 Security Baselines](deploy-security-baselines). Customers can use the Windows 365 Security Baselines to effectively manage port 3389 for Windows 365 Cloud PCs. These baselines provide comprehensive tools and configurations designed to enhance security measures while allowing necessary access. By adjusting Firewall Settings and setting the **Default Inbound Action for Public Profile** to *Allow*, organizations can make sure that port 3389 is appropriately configured to meet operational needs. Review and customize these settings according to your specific organizational requirements.
- [Create a custom Firewall rule in Microsoft Intune](/en-us/mem/intune/protect/endpoint-security-firewall-policy). Customers can use custom Firewall rules in Microsoft Intune to configure port 3389 for Windows 365 Cloud PCs. This option involves creating a custom rule within Intune's security policies tailored to allow inbound traffic on port 3389, which is used for access to Cloud PCs. By defining the rule parameters such as port number, protocol (TCP), and restricting specific IP addresses or networks, you can make sure that access to port 3389 is tightly controlled and limited to authorized entities only.

Note

To avoid conflicts, before creating allow rules, disable all existing block rules for port 3389.

These options aren't applicable for customers using a Microsoft-hosted network.

# [Windows 365 Government](#tab/gov)
You must allow traffic in your Azure network configuration to:

- The service URLs and ports listed in this section.
- The endpoints for Microsoft Intune and Azure Virtual Desktop.

All endpoints connect over port 443 unless specified otherwise.

- GCC: [Network endpoints for Microsoft Intune](/en-us/mem/intune/fundamentals/intune-endpoints).
- GCC: [Azure Virtual Desktop required URL list](/en-us/azure/virtual-desktop/safe-url-list).
- GCCH: [Microsoft Intune network endpoints for US government deployments](/en-us/mem/intune/fundamentals/intune-us-government-endpoints).
- GCCH: [Required URLs for Azure Virtual Desktop for US government deployments](/en-us/azure/virtual-desktop/safe-url-list?tabs=azure-for-us-government).

#### Cloud PC required URLs

| Address:Port | Required for |
| --- | --- |
| \*.infra.windows365.microsoft.us | GCC, GCCH |

#### Intune-dependent URLs

| Address:Port | Required for |
| --- | --- |
| portal.manage.microsoft.us:443 | GCCH |
| m.manage.microsoft.us:443 | GCCH |
| mam.manage.microsoft.us:443 | GCCH |
| wip.mam.manage.microsoft.us:443 | GCCH |
| Fef.FXPASU01.manage.microsoft.us:443 | GCCH |
| portal.manage.microsoft.com:443 | GCC |
| m.manage.microsoft.com:443 | GCC |
| fef.msuc03.manage.microsoft.com:443 | GCC |
| mam.manage.microsoft.com:443 | GCC |
| wip.mam.manage.microsoft.com:443 | GCC |

#### Microsoft Entra ID-dependent URLs

| Address:Port | Required for |
| --- | --- |
| login.microsoftonline.us | GCCH |
| login.live.com:443 | GCCH, GCC |
| login.microsoftonline.com:443 | GCC |
| global.azure-devices-provisioning.us (port 443 and 5671) | GCC, GCCH |
| hm-iot-in-ghp-ghp01.azure-devices.us (port 443 and 5671) | GCCH |
| hm-iot-in-gcp-gcp01.azure-devices.us (port 443 and 5671) | GCC |
| hm-iot-in-gcb-gcb01.azure-devices.us (port 443 and 5671) | GCC |
| hm-iot-in-ghb-ghb01.azure-devices.us (port 443 and 5671) | GCCH |
| enterpriseregistration.windows.net | GCCH |
| enterpriseregistration.microsoftonline.us | GCCH |

#### Azure Virtual Device-dependent URLs

| Address:Port | Required for |
| --- | --- |
| rdweb.wvd.azure.us:443 | GCCH |
| rdbroker.wvd.azure.us:443 | GCCH |
| rdweb.wvd.microsoft.com:443 | GCC |
| rdbroker.wvd.microsoft.com:443 | GCC |

#### Localization package

| Address:Port | Required for |
| --- | --- |
| download.microsoft.com:443 | GCCH, GCC |
| software-download.microsoft.com:443 | GCCH, GCC |

---

### Use FQDN tags for endpoints through Azure Firewall

Windows 365 fully qualified domain name (FQDN) tags make it easier to grant access to Windows 365 required service endpoints through an Azure firewall. For more information, see [Use Azure Firewall to manage and secure Windows 365 environments](azure-firewall-windows-365).

### Direct Stream (DS) broker service endpoints

Direct connectivity to Azure Virtual Desktop DS broker service endpoints is critical for remoting performance to a Cloud PC. These endpoints affect both connectivity and latency. To align with the [Microsoft 365 network connectivity principles](/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles#new-office-365-endpoint-categories), you should categorize these endpoints as **Optimize** endpoints. We recommend that you use a direct path from your Azure virtual network to those endpoints.

To make it easier to configure network security controls, use Azure Virtual Desktop service tags to identity those endpoints for direct routing using an [Azure Networking User Defined Route (UDR)](/en-us/azure/virtual-network/virtual-networks-udr-overview). A UDR results in direct routing between your virtual network and the DS broker for lowest latency. For more information about Azure Service Tags, see [Azure service tags overview](/en-us/azure/virtual-desktop/network-connectivity).

Changing the network routes of a Cloud PC (at the network layer or at the Cloud PC layer like VPN) might break the connection between the Cloud PC and the Azure Virtual Desktop DS broker. If so, the end user is disconnected from their Cloud PC until a connection be re-established.

## DNS requirements

As part of the Microsoft Entra hybrid join requirements, your Cloud PCs must be able to join on-premises Active Directory. That requires that the Cloud PCs be able to resolve DNS records for your on-premises AD environment.

Configure your Azure Virtual Network where the Cloud PCs are provisioned as follows:

1. Make sure that your Azure Virtual Network has network connectivity to DNS servers that can resolve your Active Directory domain.
2. From the Azure Virtual Network's Settings, select DNS Servers and then choose Custom.
3. Enter the IP address of DNS servers that environment that can resolve your AD DS domain.

Tip

Adding at least two DNS servers, as you would with a physical PC, helps mitigate the risk of a single point of failure in name resolution.

For more information, see [configuring Azure Virtual Networks settings](/en-us/azure/virtual-network/manage-virtual-network#change-dns-servers).

## Direct Stream requirements

Windows 365 uses the Direct Stream (DS).

| Scenario | Default mode | H.264/AVC 444 mode | Description |
| --- | --- | --- | --- |
| Idle | 0.3 Kbps | 0.3 Kbps | User paused their work and there are no active screen updates. |
| Microsoft Word | 100-150 Kbps | 200-300 Kbps | User is actively working with Microsoft Word: typing, pasting graphics, and switching between documents. |
| Microsoft Excel | 150-200 Kbps | 400-500 Kbps | User is actively working with Microsoft Excel: multiple cells with formulas and charts are updated simultaneously |
| Microsoft PowerPoint | 4-4.5 Mbps | 1.6-1.8 Mbps | User is actively working with Microsoft PowerPoint: typing, pasting, modifying rich graphics, and using slide transition effects. |
| Web Browsing | 6-6.5 Mbps | 0.9-1 Mbps | User is actively working with a graphically rich website that contains multiple static and animated images. User scrolls the pages both horizontally and vertically |
| Image Gallery | 3.3-3.6 Mbps | 0.7-0.8 Mbps | User is actively working with the image gallery application: browsing, zooming, resizing, and rotating images |
| Video playback | 8.5-9.5 Mbps | 2.5-2.8 Mbps | User is watching a 30 FPS video that consumes 1/2 of the screen. |
| Fullscreen Video playback | 7.5-8.5 Mbps | 2.5-3.1 Mbps | User is watching a 30 FPS video maximized to a full screen. |

## Microsoft Teams requirements

Microsoft Teams is one of the core Microsoft 365 services within Cloud PC. Windows 365 offloads the audio and video traffic to your endpoint to make the video experience like Teams on a physical PC.

The network quality is important per scenario. Make sure that you have the proper bandwidth available for the quality that you want to offer.

Full HD (1920x1080p) isn’t a supported resolution for Microsoft Teams on Cloud PCs.

| Bandwidth (up/down) | Scenarios |
| --- | --- |
| 30 kbps | Peer-to-peer audio calling. |
| 130 kbps | Peer-to-peer audio calling and screen sharing. |
| 500 kbps | Peer-to-peer quality video calling 360p at 30 fps. |
| 1.2 Mbps | Peer-to-peer HD quality video calling with resolution of HD 720p at 30 fps. |
| 500kbps/1Mbps | Group Video calling. |

For more information on Microsoft Teams networking requirements, see [Networking considerations](/en-us/MicrosoftTeams/vdi-2#networking-considerations).

## Traffic interception technologies

Some enterprise customers use traffic interception, SSL decryption, deep packet inspection, and other similar technologies for security teams to monitor network traffic. Cloud PC provisioning may need direct access to the virtual machine. These traffic interception technologies can cause issues with running Azure network connection checks or Cloud PC provisioning. Make sure no network interception is enforced for Cloud PCs provisioned within the Windows 365 service. Entra Authentication traffic may however need TLS inspection however to implement tenant restrictions. For more information, see [Tenant restrictions documentation](https://m365.cloud.microsoft/entra/identity/enterprise-apps/tenant-restrictions).

## Bandwidth

Windows 365 uses the Azure network infrastructure. An Azure subscription is required when a virtual network is selected while deploying Windows 365 Enterprise. Bandwidth charges for Cloud PC usage include:

- Network traffic into a Cloud PC is free.
- Outbound (egress) traffic incurs charges against the Azure subscription for the virtual network.
- Office data (like email and OneDrive for Business file sync) incurs egress charges if the Cloud PC and a user’s data reside in different regions.
- DS networking traffic always incurs egress charges.

If you bring your own network, see [Bandwidth pricing](https://azure.microsoft.com/pricing/details/bandwidth/).

If you use a Microsoft-hosted network: Outbound data/month is based on the RAM of the Cloud PC:- 2-GB RAM = 12-GB outbound data- 4-GB or 8-GB RAM = 20-GB outbound data- 16-GB RAM = 40-GB outbound data- 32-GB RAM = 70-GB outbound data Data bandwidth may be restricted when these levels are exceeded.
