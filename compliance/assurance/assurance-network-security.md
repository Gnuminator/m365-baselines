---
source: https://learn.microsoft.com/compliance/assurance/assurance-network-security
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Cpi3L/pOkPJYA7HISQHHTX8Z9gU="
last_modified: Fri, 04 Dec 2026 21:31:14 GMT
learn_updated_at: 2026-09-01T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-network-security
sha256: f9f182aaeb60284975b403275bb9d6b29efe5dafeb6ebf06004eb594aa4e7c1f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Network security - Microsoft Service Assurance

## How do Microsoft online services secure the network boundary?

Microsoft online services use multiple strategies to secure the network boundary. These strategies include automated detection and prevention of network-based attacks, specialized firewall devices, and Exchange Online Protection (EOP) for anti-spam and anti-malware protection. In addition, Microsoft online services separate their production environments into logically isolated network segments, with only necessary communication permitted between segments. They secure network traffic by using additional network firewalls at boundary points to help detect, prevent, and mitigate network attacks.

## How do Microsoft online services defend against DDoS attacks?

Microsoft's large internet presence insulates it from the negative effects of many distributed denial-of-service (DDoS) attacks. Distributed instances of each Microsoft online service and multiple routes to each service limit the impact of DDoS attacks against the system. This redundancy improves Microsoft online services' ability to absorb DDoS attacks and increases the amount of time available to detect and mitigate DDoS attacks before they impact service availability.

In addition to Microsoft's redundant system architecture, Microsoft uses sophisticated detection and mitigation tools to respond to DDoS attacks. Special-purpose firewalls monitor and drop unwanted traffic before it crosses the boundary into the network, reducing stress on systems located inside the network boundary. To further protect cloud services, Microsoft utilizes a DDoS defense system deployed as part of Microsoft Azure. The Azure DDoS defense system is designed to withstand attacks from the outside and from other Azure tenants.

## Related external regulations and certifications

Microsoft's online services are regularly audited for compliance with external regulations and certifications. Refer to the following table for validation of controls related to network security.

### Azure and Dynamics 365

| **External audits** | **Section** | **Latest report date** |
| --- | --- | --- |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/799e1a61-0780-417a-b08c-f261a4e8740e)[SOC 2](https://servicetrust.microsoft.com/DocumentPage/a91dccdc-eab0-42d4-8965-3d0d706d5b7c)[SOC 3](https://servicetrust.microsoft.com/DocumentPage/419a89ce-cf45-4550-814d-450d9195c82d) | VM-1: Security event logging  VM-3: Intrusion detection and monitoring  VM-4: Malicious events investigation  VM-6: Vulnerability scanning  VM-7: Network device configuration  VM-8: Penetration testing  VM-9: Network device security event logging  VM-13: Network device vulnerability mitigation | May 26, 2026 |

### Microsoft 365

| External audits | Section | Latest report date |
| --- | --- | --- |
| [FedRAMP](https://servicetrust.microsoft.com/DocumentPage/34734523-5afd-4ca2-b536-8a642c9da231) | SC-5: Denial of service protection  SC-7: Boundary protection  SI-2: Flaw remediation  SI-3: Malicious code protection  SI-8: Spam protection | June 26, 2026 |
| [SOC 1](https://servicetrust.microsoft.com/DocumentPage/3d548eee-9227-40c0-8464-3a6ec3980657) | CA-27: Vulnerability Scanning | January 30, 2026 |
| [SOC 2](https://servicetrust.microsoft.com/DocumentPage/4e65cc45-86be-46d6-b0c5-0db631708295) | CA-27: Vulnerability Scanning  CA-45: Anti-malware | January 30, 2026 |
