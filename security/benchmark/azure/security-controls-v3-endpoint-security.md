---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v3-endpoint-security
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "RrylKIVPxzclQafoJCeFCGJHA+s="
last_modified: Sat, 05 Dec 2026 08:21:40 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v3-endpoint-security
sha256: a1772c3a884e473bcd45ef85f99f1f6724b31c7407d4e874c599bfa892d51c6e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark v3 - Endpoint security

Endpoint Security covers controls in endpoint detection and response, including use of endpoint detection and response (EDR) and anti-malware service for endpoints in Azure environments.

## ES-1: Use Endpoint Detection and Response (EDR)

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 13.7 | SC-3, SI-2, SI-3, SI-16 | 11.5 |

**Security Principle:** Enable Endpoint Detection and Response (EDR) capabilities for VMs and integrate with SIEM and security operations processes.

**Azure Guidance:** Azure Defender for servers (with Microsoft Defender for Endpoint integrated) provides EDR capability to prevent, detect, investigate, and respond to advanced threats.

Use Microsoft Defender for Cloud to deploy Azure Defender for servers for your endpoint and integrate the alerts to your SIEM solution such as Azure Sentinel.

**Implementation and additional context:**

- [Azure Defender for servers introduction](/en-us/azure/security-center/defender-for-servers-introduction)
- [Microsoft Defender for Endpoint overview](/en-us/defender-endpoint/microsoft-defender-endpoint)
- [Microsoft Defender for Cloud feature coverage for machines](/en-us/azure/security-center/security-center-services?tabs=features-windows)
- [Connector for Defender for servers integration into SIEM](/en-us/azure/security-center/security-center-wdatp?WT.mc_id=Portal-Microsoft_Azure_Security_CloudNativeCompute&amp;tabs=windows)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## ES-2: Use modern anti-malware software

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 10.1 | SC-3, SI-2, SI-3, SI-16 | 5.1 |

**Security Principle:** Use anti-malware solutions capable of real-time protection and periodic scanning.

**Azure Guidance:** Microsoft Defender for Cloud can automatically identify the use of a number of popular anti-malware solutions for your virtual machines and on-premises machines with Azure Arc configured, and report the endpoint protection running status and make recommendations.

Microsoft Defender Antivirus is the default anti-malware solution for Windows server 2016 and above. For Windows server 2012 R2, use Microsoft Antimalware extension to enable SCEP (System Center Endpoint Protection), and Microsoft Defender for Cloud to discover and assess the health status. For Linux VMs, use Microsoft Defender for Endpoint on Linux.

Note: You can also use Microsoft Defender for Cloud's Defender for Storage to detect malware uploaded to Azure Storage accounts.

**Implementation and additional context:**

- [Supported endpoint protection solutions](/en-us/azure/security-center/security-center-services?tabs=features-windows#supported-endpoint-protection-solutions-)
- [How to configure Microsoft Antimalware for Cloud Services and virtual machines](/en-us/azure/security/fundamentals/antimalware)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## ES-3: Ensure anti-malware software and signatures are updated

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 10.2 | SI-2, SI-3 | 5.2 |

**Security Principle:** Ensure anti-malware signatures are updated rapidly and consistently for the anti-malware solution.

**Azure Guidance:** Follow recommendations in Microsoft Defender for Cloud: "Compute & Apps" to keep all endpoints up to date with the latest signatures. Microsoft Antimalware will automatically install the latest signatures and engine updates by default. For Linux, ensure the signatures are updated in the third-party anti-malware solution.

**Implementation and additional context:**

- [How to deploy Microsoft Antimalware for Cloud Services and virtual machine](/en-us/azure/security/fundamentals/antimalware)
- [Endpoint protection assessment and recommendations in Microsoft Defender for Cloud](/en-us/azure/security-center/security-center-endpoint-protection)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
