---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v2-network-security
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fFMGYgtG6OqSIBVISwBs7X4RyYA="
last_modified: Sat, 05 Dec 2026 08:21:39 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v2-network-security
sha256: d066d1e8887bf59dad5bfb009b5bd23c19f0d5b6584e773b7fbb2670a16ab551
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark V2 - Network Security

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Network Security covers controls to secure and protect Azure networks. This includes securing virtual networks, establishing private connections, preventing and mitigating external attacks, and securing DNS.

To see the applicable built-in Azure Policy, see [Details of the Azure Security Benchmark Regulatory Compliance built-in initiative: Network Security](/en-us/azure/governance/policy/samples/azure-security-benchmark#network-security)

## NS-1: Implement security for internal traffic

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-1 | 9.2, 9.4, 14.1, 14.2, 14.3 | AC-4, CA-3, SC-7 |

Ensure that all Azure virtual networks follow an enterprise segmentation principle that aligns to the business risks. Any system that could incur higher risk for the organization should be isolated within its own virtual network and sufficiently secured with either a network security group (NSG) and/or Azure Firewall.

Based on your applications and enterprise segmentation strategy, restrict or allow traffic between internal resources based on network security group rules. For specific well-defined applications (such as a 3-tier app), this can be a highly secure "deny by default, permit by exception" approach. This might not scale well if you have many applications and endpoints interacting with each other. You can also use Azure Firewall in circumstances where central management is required over a large number of enterprise segments or spokes (in a hub/spoke topology).

Use Azure Security Center Adaptive Network Hardening to recommend network security group configurations that limit ports and source IPs based on external network traffic rules.

Use Azure Sentinel to discover the use of legacy insecure protocols such as SSL/TLSv1, SMBv1, LM/NTLMv1, wDigest, Unsigned LDAP Binds, and weak ciphers in Kerberos.

- [How to create a network security group with security rules](/en-us/azure/virtual-network/tutorial-filter-network-traffic)
- [How to deploy and configure Azure Firewall](/en-us/azure/firewall/tutorial-firewall-deploy-portal)
- [Adaptive Network Hardening in Azure Security Center](/en-us/azure/security-center/security-center-adaptive-network-hardening)
- [Azure Sentinel insecure protocols workbook](/en-us/azure/sentinel/quickstart-get-visibility#use-built-in-workbooks)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## NS-2: Connect private networks together

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-2 | N/A | CA-3, AC-17, MA-4 |

Use Azure ExpressRoute or Azure virtual private network (VPN) to create private connections between Azure datacenters and on-premises infrastructure in a colocation environment. ExpressRoute connections don't go over the public internet , and they offer more reliability, faster speeds, and lower latencies than typical internet connections. For point-to-site VPN and site-to-site VPN, you can connect on-premises devices or networks to a virtual network using any combination of these VPN options and Azure ExpressRoute.

To connect two or more virtual networks in Azure together, use virtual network peering or Private Link. Network traffic between peered virtual networks is private and is kept on the Azure backbone network.

- [What are the ExpressRoute connectivity models](/en-us/azure/expressroute/expressroute-connectivity-models)
- [Azure VPN overview](/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways)
- [Virtual network peering](/en-us/azure/virtual-network/virtual-network-peering-overview)
- [Azure Private Link](/en-us/azure/private-link/private-link-service-overview)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## NS-3: Establish private network access to Azure services

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-3 | 14.1 | AC-4, CA-3, SC-7 |

Use Azure Private Link to enable private access to Azure services from your virtual networks, without crossing the internet. In situations where Azure Private Link is not yet available, use Azure Virtual Network service endpoints. Azure Virtual Network service endpoints provide secure access to services via an optimized route over the Azure backbone network.

Private access is an additional defense in-depth measure in addition to authentication and traffic security offered by Azure services.

- [Understand Azure Private Link](/en-us/azure/private-link/private-link-overview)
- [Understand Virtual Network service endpoints](/en-us/azure/virtual-network/virtual-network-service-endpoints-overview)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## NS-4: Protect applications and services from external network attacks

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-4 | 9.5, 12.3, 12.9 | SC-5, SC-7 |

Protect Azure resources against attacks from external networks, including distributed denial of service (DDoS) Attacks, application-specific attacks, and unsolicited and potentially malicious internet traffic. Azure includes native capabilities for this:

- Use Azure Firewall to protect applications and services against potentially malicious traffic from the internet and other external locations.
- Use Web Application Firewall (WAF) capabilities in Azure Application Gateway, Azure Front Door, and Azure Content Delivery Network (CDN) to protect your applications, services, and APIs against application layer attacks.
- Protect your assets against DDoS attacks by enabling DDoS standard protection on your Azure virtual networks.
- Use Azure Security Center to detect misconfiguration risks related to the above.
- [Azure Firewall Documentation](/en-us/azure/firewall/index)
- [How to deploy Azure WAF](/en-us/azure/web-application-firewall/overview)
- [Manage Azure DDoS Protection Standard using the Azure portal](/en-us/azure/ddos-protection/manage-ddos-protection)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## NS-5: Deploy intrusion detection/intrusion prevention systems (IDS/IPS)

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-5 | 12.6, 12.7 | SI-4 |

Use Azure Firewall threat intelligence-based filtering to alert on and/or block traffic to and from known malicious IP addresses and domains. The IP addresses and domains are sourced from the Microsoft Threat Intelligence feed. When payload inspection is required, you can use Azure Firewall Premium [IDPS](/en-us/azure/firewall/premium-features#idps) feature or deploy a third-party intrusion detection/intrusion prevention system (IDS/IPS) from Azure Marketplace with payload inspection capabilities. Alternately, you can use host-based IDS/IPS or a host-based endpoint detection and response (EDR) solution in conjunction with or instead of network-based IDS/IPS.

Note: If you have a regulatory or other requirement for IDS/IPS use, ensure that it is always tuned to provide high quality alerts to your SIEM solution.

- [How to deploy Azure Firewall](/en-us/azure/firewall/tutorial-firewall-deploy-portal)
- [Azure Marketplace includes third-party IDS capabilities](https://azuremarketplace.microsoft.com/marketplace?search=IDS)
- [Microsoft Defender for Endpoint capability](/en-us/windows/security/threat-protection/microsoft-defender-atp/overview-endpoint-detection-response)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## NS-6: Simplify network security rules

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-6 | 1.5 | IA-4 |

Simplify network security rules by leveraging service tags and application security groups (ASGs).

Use Virtual Network service tags to define network access controls on network security groups or Azure Firewall. You can use service tags in place of specific IP addresses when creating security rules. By specifying the service tag name in the source or destination field of a rule, you can allow or deny the traffic for the corresponding service. Microsoft manages the address prefixes encompassed by the service tag and automatically updates the service tag as addresses change.

You can also use application security groups to help simplify complex security configuration. Instead of defining policy based on explicit IP addresses in network security groups, application security groups enable you to configure network security as a natural extension of an application's structure, allowing you to group virtual machines and define network security policies based on those groups.

- [Understand and use service tags](/en-us/azure/virtual-network/service-tags-overview)
- [Understand and use application security groups](/en-us/azure/virtual-network/network-security-groups-overview#application-security-groups)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)

## NS-7: Secure Domain Name Service (DNS)

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| NS-7 | N/A | SC-20, SC-21 |

Follow the best practices for DNS security to mitigate against common attacks like dangling DNS, DNS amplifications attacks, DNS poisoning and spoofing, etc.

When Azure DNS is used as your authoritative DNS service, ensure DNS zones and records are protected from accidental or malicious modification using Azure RBAC and resource locks.

- [Azure DNS overview](/en-us/azure/dns/dns-overview)
- [Secure Domain Name System (DNS) Deployment Guide](https://csrc.nist.gov/publications/detail/sp/800-81/2/final)
- [Prevent dangling DNS entries and avoid subdomain takeover](/en-us/azure/security/fundamentals/subdomain-takeover)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
