---
source: https://learn.microsoft.com/windows-365/enterprise/connectivity-principles
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YYGC1Btra6fDLrqj2Dymfxlf0aY="
last_modified: Sat, 05 Dec 2026 02:36:31 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/connectivity-principles
sha256: b1c88238efe149f6aad7aefb9c00cbeb2809d00238bb77d86e174a2c7f0e4953
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connectivity Principles

Before planning your network for Windows 365, it's essential to understand the connectivity principles that ensure your users have secure, reliable, and high-performance access to their Cloud PC. This article helps you understand the most recent guidance for securely optimizing this critical traffic.

Traditional enterprise networks are primarily designed to provide access to applications and data hosted in company operated datacenter. These networks rely on perimeter security, which includes firewalls, intrusion detection systems and traffic inspection tools to protect from the untrusted outside world. This traditional model assumes that users access applications and data from within the corporate network, either directly from corporate sites, or remotely via Virtual Private Network (VPN) connections. This architecture is optimized for centralized controls and protection but can introduce latency and complexity when accessing Cloud based services.

Windows 365 can deliver a fully SaaS-based experience for a Cloud PC, enabling organizations to provide secure, reliable, and high-performance desktop environments to users across the globe. Connectivity to the infrastructure provided to enable this globally seamless connectivity therefore needs special optimization to ensure the highest possible performance and quality to end users.

## Windows 365 architecture

Windows 365 is a geographically distributed Software-as-a-Service (SaaS) service. Cloud PCs can be deployed in [multiple global regions](/en-us/windows-365/enterprise/requirements?tabs=enterprise%2Cent) to meet user and organizational needs.

Connectivity between the user and their Cloud PC should be designed according to the guidance provided. This approach helps optimize performance by using Microsoft’s global network and service edge infrastructure closest to both the user and the Cloud PC, rather than basing the design on the location of the target.

- Microsoft operates one of the [largest global networks](/en-us/azure/networking/microsoft-global-network), offering highly available, high-bandwidth, and low-latency connections between datacenters and the internet edge. With 185 global network points of presence (PoPs) and growing, this infrastructure brings connectivity close to your users.
- Windows 365 uses globally distributed service entry points, including a Gateway service for Transmission Control Protocol (TCP) based Direct Stream (DS) connections and TURN relays for User Datagram Protocol (UDP) connections. These entry points are positioned close to users, wherever they're located, to ensure optimal connectivity.
- Cloud PCs are able to directly access Microsoft’s backbone network to reach these service front doors once a user connects to them. If correctly routed, traffic to Microsoft hosted endpoints never touches the internet from the Cloud PC.

Using all three elements correctly helps ensure fast and reliable connectivity between users and their Cloud PCs, no matter where users are located.

## Connectivity elements to understand

Windows 365 connectivity requirements can be grouped into three categories:

**a. DS Connectivity**

DS traffic forms the core connection between the end user and their Cloud PC. It uses the same outbound endpoints on both the physical device and the Cloud PC. Optimizing this traffic is essential to ensure reliable and high-performance connectivity

b. **Cloud Side service connectivity**

This traffic is essential for provisioning Cloud PCs and operating the service. Most of the endpoints are hosted on Microsoft’s backbone, so routing traffic directly to them enhances performance and reliability. It also provides the highest levels of security, as the traffic doesn't traverse the public internet.

**c. Physical client connectivity**

Apart from the DS connections described here, all other physical client-side endpoint requirements can be treated as normal web traffic and managed according to your organization’s standard practices.

## Windows 365 connectivity principles

Microsoft recommends the following principles to achieve optimal connectivity and performance. The primary goal in the network design for Windows 365 is to minimize latency by reducing the round-trip time (RTT) between your network into the Microsoft Global Network. This network backbone interconnects all of Microsoft's datacenters and provides low latency both between datacenter locations and the network edge, close to your users. For the best performance and reliability when connecting from the Cloud PC, apply the following optimizations:

### 1. Deploy the Cloud PC as close as possible to the user

Placing the Cloud PC as close as possible to the end user’s location helps minimize latency. Microsoft offers deployment options in [many Azure regions worldwide](/en-us/windows-365/enterprise/requirements?tabs=enterprise%2Cent). Choosing the region nearest to the user reduces latency between the user and their Cloud PC, delivering the best performance.

In some cases, local Cloud PC deployment may not be possible because of compliance requirements or application data latency constraints. When local deployment isn't possible, network-level optimization becomes more critical to maintain performance over longer distances.

Regardless of where the Cloud PC is deployed, follow these network principles to ensure maximum performance and reliability.

### 2. Identify and differentiate Windows 365 traffic

Identifying Windows 365 network traffic is the first step in being able to differentiate that traffic from generic Internet-bound network traffic where appropriate. Windows 365 connectivity can be optimized by implementing a combination of approaches such as:

Network route optimization

- VPN/Secure Web Gateway (SWG) bypass
- Firewall rules
- Browser proxy settings.
- Bypass of network inspection devices for certain endpoints.

Details of the endpoints required for the service can be summarized into one of the following three categories

a. DS – Identical requirements on both Cloud and physical device side

b. Cloud Side service connectivity

c. Physical client connectivity requirements

Traffic under areas (a) and (b) need special optimization whereas traffic under (c) doesn't. The breakdown of endpoints within these categories can be found within the links provided. Details of these endpoints can be found in the [Network Requirements documentation](/en-us/windows-365/enterprise/requirements-network?tabs=enterprise%2Cent).

### 3. Egress Network connections locally

For the advised endpoints, traffic should be egressed locally and direct,

- For the Cloud PC side, traffic should be routed directly out of the VNet into Azure’s network avoiding any VPN tunnels, Secure Web Gateways, proxies or on-premises egress.
- For physical client devices, let key service traffic exit as close to the user as possible (for example. through a local SD-WAN egress or home Internet Service Provider (ISP) rather than sending it back to a central site first.

![Remote Desktop Optimization](media/connectivity-principles/remote-desktop-optimization-2.jpg)

*Diagram 1: DS Optimization with local breakout*

This image demonstrates the following:

- Local egress of DS traffic in Chennai ensures the traffic enters Microsoft’s global network at the Chennai peering location.
- Local service front doors (Remote Desktop Gateways and TURN Relays) minimize latency by keeping connections close to the user.
- The long distance backhaul element from the service front door to the Cloud PC in Central US runs entirely on Microsoft’s network, providing an optimised, high-bandwidth, low-latency path with redundant links.
- This design delivers the lowest possible latency, high performance, reduced risk of disconnects, and an excellent user experience, avoiding the public internet for the majority of the path.
- When configured correctly, DS traffic from the Cloud PC to the service front door stays entirely on Microsoft’s network and never traverses the public internet.

Use a local internet breakout near the user so traffic enters Microsoft’s global network quickly. This approach lets nearby Microsoft entry points optimise the connection and helps ensure reliable access to the Cloud PC, regardless of its hosting location.

This infrastructure includes:

- Over 185 points of presence at the internet edge
- Over 165,000 miles of fiber optic and undersea cabling connecting users to the Microsoft Cloud
- DS Gateways for TCP based DS in over 40 Azure regions
- TURN Relays for UDP based DS in over 40 Azure regions

Local internet breakouts connect users to Windows 365 infrastructure near their location. From there, all traffic to the Cloud PC travels across Microsoft’s secure, high‑speed, low‑latency [global network](https://azure.microsoft.com/explore/global-infrastructure/global-network).

### 4. Assess bypassing proxies, VPNs, Secure Web Gateways, and traffic inspection devices.

Enterprise customers should review their security controls for Windows 365 traffic and allow a direct path for key service traffic. Doing so reduces dependence on costly, intrusive security tools that can hurt performance and reliability. Most enterprise networks enforce network security for Internet traffic using technologies like proxies, Transport Layer Security (TLS) inspection, packet inspection, and data loss prevention systems. These technologies provide important risk mitigation for generic Internet requests but can dramatically reduce performance, scalability, and the quality of end user experience when applied to certain Windows 365 endpoints. The following network optimizations are recommended for all highlighted Windows 365 endpoints:

#### For DS Traffic:

- Bypass traffic from TLS decryption, interception, deep packet inspection, and network packet & content filtering on both the Cloud PC side *and* Physical device side. Inspection of this traffic isn't supported and delivers no benefit.
- Within Azure use a [User Defined Route](/en-us/azure/virtual-network/virtual-networks-udr-overview) (UDR) to send DS traffic direct to the internet avoiding any inspection device such as a Firewall. For example, send straight to a NAT Gateway, avoiding the Firewall path. See Windows 365 [Azure Firewall documentation](/en-us/windows-365/enterprise/azure-firewall-windows-365) for a detailed example.
- Exclude DS traffic from VPN, Secure Web Gateway (SWG), and proxy tunnels configured on both Cloud PCs and physical devices.
- Provide a direct path for the traffic to reach the internet on the physical client side in the same way as is done for Teams media traffic.
- Provide local internet breakout for physical client DS traffic instead of backhauling to a central or remote egress, so it can use Microsoft’s nearby service infrastructure and global network.

#### For Cloud Side Service Connectivity requirements:

- Ensure the default route sends traffic to an Azure egress point (for example, an Azure Firewall) rather than backhauling it on-premises.
- Exclude Windows 365 traffic from TLS decryption, interception, deep packet inspection, and content filtering to avoid performance and reliability issues. Where filtering is required, allow it directly through Azure Firewall.
- Bypass VPN, Secure Web Gateway (SWG), and proxy configurations for Windows 365 traffic.

#### For Physical Client connectivity

- Exclude DS traffic from VPN, Secure Web Gateway (SWG), and proxy tunnels configured on the device.
- Provide a direct, local internet breakout for all DS traffic to minimize latency and improve reliability.
- Disable TLS inspection on the egress path for DS traffic to prevent session disruption.
- Handle all other endpoints as standard web traffic according to your organization’s normal external connectivity model.

#### Windows 365 security considerations

When implementing optimizations for Windows 365 connectivity, keep these points in mind:

- Most required endpoints are service only. They exist to operate the Windows 365 service and don't carry user generated data.
- Direct Stream (DS) Traffic is the exception, data such as clipboard redirection is carried within this traffic but its path is isolated to the connection between the physical device and Cloud PC.
- Inspection or nonoptimized routing can harm performance. Techniques such as deep packet inspection, TLS interception, or backhauling often introduce latency and reduce reliability.
- TLS inspection provides no benefit for these endpoints. The endpoints already use TLS for secure communication, and the data is service-related.
- DS traffic is double encrypted. Traditional inline inspection tools can't decrypt it.
- High‑volume traffic can overload security appliances. When this scenario occurs, other critical services that share the same infrastructure may be disrupted.
- Most endpoints are hosted within Microsoft’s infrastructure.
- Direct local egress into Azure’s backbone is the most efficient and secure path. From the Cloud PC, traffic remains on Microsoft’s global network without traversing the public internet.
- Most traffic is already TLS encrypted, which protects confidentiality in transit.
- Traffic on TCP port 80 doesn’t carry private data. It is required for specific functions, such as Azure fabric communication and certificate revocation list (CRL) checks.

Any exceptions are clearly documented. Traffic that doesn't meet these criteria is identified in the Windows 365 endpoint requirements and can follow standard internet paths.

#### Simplify Deployment

Windows 365 offers two options for network connectivity. Choosing the right one can significantly reduce complexity, cost, and risk.

- **Azure Network Connection (ANC):** With ANC, you manage the underlying connectivity. Implementing these requirements often involves weeks or months of work to configure networking, firewall rules, UDRs, ExpressRoute, and Network Security Groups (NSGs), plus ongoing maintenance. It mirrors a traditional corporate network extension, which many organizations are moving away from.
- **Microsoft Hosted Network:** The Microsoft Hosted Network option enables rapid deployment with minimal networking overhead. Microsoft designs, maintains, and secures the environment to ensure optimal connectivity. Your main task is to ensure key traffic bypasses VPN or SWG tunnels, which is usually quick to configure. This model aligns with Zero Trust principles and works well with modern SWG and Private Access solutions.

Many organizations already use a similar approach for remote employees, providing laptops managed through modern endpoint management and Zero Trust. Microsoft Hosted Network applies the same concept to Cloud PCs, treating them like secure home devices that only make outbound connections. This design shortens project timelines, increases flexibility, and simplifies ongoing management.

Read more about this design choice in Windows 365 [Deployment options documentation](/en-us/windows-365/enterprise/deployment-options).
