---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-network-deployment-options
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ttriXPRk+3Mz7d7eiDWtLgCJcxY="
last_modified: Fri, 04 Dec 2026 07:09:34 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-network-deployment-options
sha256: 698ff03b59c5d4bd6916c2e6412a58046eaf6d13e711032acc568043b257a18b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deployment options for Windows 365

Windows 365 provides two deployment options for network connectivity used by the Cloud PC.

- Microsoft Hosted Network - (Recommended)
- Azure Network Connection (ANC) - (For legacy or specialized requirements)

Microsoft Hosted Network is the recommended deployment option for most scenarios. It’s simple, modern, and aligns with Zero Trust principles. This approach is preferred because it reduces complexity and management overhead. Azure Network Connection (ANC) is an alternative when legacy requirements, such as Hybrid Azure AD Join or direct line-of-sight to the corporate network, can't be avoided.

## Microsoft Hosted Network – Recommended Deployment Option

You should choose the Microsoft Hosted Network option when deploying Cloud PCs. Only revert to ANC deployments as a last resort.

Microsoft Hosted Network is a fully managed option where Microsoft configures and manages the underlying network for your Cloud PCs. This approach delivers a complete SaaS deployment of Windows 365, simplifying network management, enhancing security, and reducing costs. It’s an ideal choice for organizations that want a modern, simple, secure, and scalable Windows 365 deployment.

When you choose Microsoft Hosted Network, the only infrastructure setup required is the choice of region for deployment, Microsoft takes care of the rest, including any future management and maintenance requirements.

### Benefits of the Microsoft Hosted Network option

Choosing **Microsoft Hosted Network** reduces complexity, accelerates time to value, and improves reliability for Windows 365.

#### Security

- **Secure by default.** Only outbound connections are allowed, with no inbound or lateral connectivity possible. Apply your standard VPN or SWG on the device, just as you would on a managed laptop.
- **Aligned with Zero Trust.** Access is based on identity, device, workload, and data signals rather than network location. Modern Secure Web Gateway (SWG) and Private Access tools on the device integrate well with this model.

#### Simplicity & operations

- **Simple by design.** No customer-managed Azure Virtual Network, firewalls, routes or UDRs, NAT gateways, or rules to build and maintain. All you need to do is choose a region to deploy to; for best provisioning success, select Automatic.
- **Lower operational overhead.** No dedicated Azure networking team is needed to configure or maintain the environment. Troubleshooting is more straightforward and aligns with modern endpoint management through Intune policies, security controls, and built-in reporting.

#### Cost efficiency

- **Lower infrastructure cost.** You don't pay to run Virtual Networks, network virtual appliances, bandwidth, or NAT gateways for your Cloud PCs. Microsoft operates the underlying network on your behalf.
- **No Azure subscription required.** Microsoft supplies and manages all the Azure infrastructure that Cloud PCs need to operate, removing a common procurement and billing dependency.

#### Reliability

- **Higher reliability.** A managed, standardized network reduces the risk of misconfiguration and improves overall Cloud PC reliability.
- **High-throughput connectivity.** Cloud PCs have high-speed internet connectivity and direct entry onto Microsoft's global network for services like Microsoft 365.

#### Scale

- **Rapid deployment.** Minimal dependencies on customer network elements mean Cloud PCs can be deployed quickly.
- **Elastic capacity.** Microsoft manages scale, so you can add large numbers of Cloud PCs on demand without first expanding network infrastructure. Cross-region disaster recovery, for example, doesn't require pre-provisioned networking when Microsoft-hosted network is chosen.

### Considerations for Microsoft Hosted Network

Before you choose **Microsoft Hosted Network**, review these points to confirm it fits your deployment goals.

- **Not compatible with Microsoft Entra hybrid join -** This model supports only cloud-joined Cloud PCs and has no direct connectivity to on-premises Active Directory Domain Services (AD DS). If you depend on Group Policy, migrate those policies to Microsoft Intune by using the Settings Catalog, ADMX ingestion, or security baselines.
- **No customer control of the VNet -** The virtual network is fully managed by Microsoft. Apply outbound controls on the **Cloud PC** (for example, device‑based VPN/SWG client rules, Windows Firewall, Microsoft Defender for Endpoint web controls) or at your organization’s internet egress, not inside the VNet.
- **VPN or Private Access solution required to access on-premises resources -** Use a VPN or Private Access/ZTNA solution to reach on‑prem apps. Split tunneling is required so DS and other service traffic to Windows 365 doesn't traverse the VPN. This pattern aligns with a Zero Trust approach.
- **Cloud‑native management required -** Plan for modern endpoint management with Intune rather than GPO‑centric operations.
- **Microsoft managed public IP -** Microsoft manages the public IP address your traffic originates from. If you have a requirement for certain traffic to reach it's destination from a known IP address, you will need to route this traffic through an egress you control, such as a Proxy, VPN or Secure Web Gateway.

**Default network restrictions.**

- **Port 25 (SMTP) is blocked.**
- **ICMP/ping is blocked.**
- **No lateral (Cloud PC to Cloud PC) communication.**
- **No direct inbound connectivity to Cloud PCs.**
- **IP addressing is service‑managed.** You can’t choose private IP ranges or outbound NAT address space. Windows 365 assigns and manages IP addressing automatically.

### Diagram: Microsoft Hosted Network option

![Microsoft Hosted Network example](media/windows-365-network-deployment-options/microsoft-hosted-network-1.jpg)

*Diagram 1: Example Microsoft Hosted Network Deployment*

This diagram shows three key elements of Microsoft Hosted Network:

1. Both the Cloud PC and its underlying network connectivity are deployed into an environment fully managed by Microsoft
2. Outbound connectivity can be managed with a modern Secure Web Gateway and Private Access solution deployed to the Cloud PC.
3. Alternatively, a traditional VPN can be used.

Both 2 & 3 can be provided in identical ways to how you may already be doing so for roaming users devices.

## Azure Network Connection Deployment Option

### When to choose Azure Network Connection (ANC)

Use **ANC** when you have specific legacy or network requirements that can't be solved and thus prevent using Microsoft Hosted Network, for example:

- **Microsoft Entra hybrid join** is required.
- **Apps/services require direct line‑of‑sight to on‑premises resources** (for example, AD DS, Kerberos/NTLM, SMB shares, legacy protocols).
- **You’re not ready to move fully to a Zero Trust model** and need more time for the transition.
- **You require privately managed connectivity** from on‑premises networks to Cloud PCs (for example, site‑to‑site VPN, ExpressRoute, fixed egress IPs, private DNS).

**Recommendation:** Operate Microsoft Hosted Network as your default. Use ANC only for personas and scenarios that strictly require it. Both models can run side by side.

### What ANC provides

- **Full Virtual Network (VNet) control.** The Cloud PC's virtual network card (vNIC) lives in your Azure subscription and VNet. You control Network Security Groups (NSGs), User Defined Routes (UDRs), route tables, Azure Firewall, NAT Gateway, and logging.
- **Direct connectivity to on‑premises.** Use site‑to‑site VPN or ExpressRoute for access to AD DS, file shares, print servers, and on‑premises apps.
- **“On‑network” behavior.** Extending the corporate network to the VNet lets Cloud PCs operate as if they’re inside your network boundary.
- **Peering to other VNets.** [Peer](/en-us/azure/virtual-network/virtual-network-peering-overview) the Cloud PC VNet with other Azure VNets and reach Azure‑hosted resources directly.

### Trade‑offs and responsibilities

Choosing ANC shifts network ownership to your team and increases complexity:

- **Azure subscription required.** All networking lives in (and bills to) your subscription.
- **You own design and operations.** Addressing, routing, DNS, security controls, logging, high availability and disaster recovery for Network Virtual Appliances (NVAs), patching, capacity, and change management are your responsibility.
- **Higher cost profile.** Your organization is responsible for the costs of network bandwidth, network virtual appliances (NVAs), Azure Firewall, NAT Gateway, and log storage in addition to staffing costs to oversee the connectivity infrastructure.
- **Longer timelines.** More prerequisites and approvals typically extend deployment considerably compared to Microsoft Hosted Network.
- **Higher risk of misconfiguration.** More moving parts can lead to higher risk of connectivity or performance issues if not carefully managed.

### Diagram: Azure Network Connection option

![Azure Network Connection Example](media/windows-365-network-deployment-options/azure-network-connection-diagram-1.jpg)

*Diagram 2: Example ANC Deployment*

Key elements shown in this diagram:

1. The **Cloud PC** is deployed in a Microsoft-managed Azure environment.
2. In **Azure Network Connection (ANC)** deployments, the Cloud PC network interface is placed in a customer-owned and managed **virtual network (VNet)** within the customer’s subscription. The customer is responsible for providing all required network connectivity to that VNet.
3. **Service connectivity** must route directly into Microsoft’s network. Do not route this traffic through on-premises egress points.
4. High-speed Internet connectivity can be provided directly from Azure. This approach delivers significantly better performance than routing through on-premises egress locations.
5. Use [ExpressRoute](/en-us/azure/expressroute/expressroute-introduction) or [site-to-site VPN](/en-us/azure/vpn-gateway/tutorial-site-to-site-portal) to connect the VNet to the corporate network.

## Simultaneous deployment options

You can run Microsoft Hosted Network and Azure Network Connection (ANC) side by side. Use ANC only for the subset of users or workloads that have strict legacy needs, such as a Finance team that requires direct line of sight to on‑premises data. For all other users without those requirements, use Microsoft Hosted Network to minimize complexity, cost, and time to value.

## Deployment Option comparison

| Category | Microsoft Hosted Network | Azure Network Connection (ANC) |
| --- | --- | --- |
| Recommended Use case | Default and preferred option for most users | Only for legacy or specific use cases requiring on-premises access |
| Infrastructure Management | Fully managed by Microsoft | Managed by customer |
| Azure Subscription Required | No | Yes |
| Deployment Complexity | Low – minimal setup required | High – requires configuration of Virtual Networks, firewalls, routing, etc. |
| Scalability | High – automatic and flexible | Limited – depends on customer-managed infrastructure |
| Security Model | Zero Trust aligned | Traditional network trust model |
| Connectivity to on-premises | Requires VPN or SWG | Direct line-of-sight via Site-to-Site VPN or ExpressRoute. Or point-to-site VPN/SWG |
| Cost Implications | No network infrastructure or management costs | Costs incurred for infrastructure, egress, and network management |
| Troubleshooting & Reliability | Easier and more reliable due to managed setup | More complex and prone to misconfiguration |
| Use Case Examples | Cloud-native users, remote workforce, modern identity management | Hybrid join users, legacy apps needing direct access to on-premises resources |
| Limitations | No control over IP ranges or underlying network. | Requires Azure networking expertise, longer deployment timelines |
