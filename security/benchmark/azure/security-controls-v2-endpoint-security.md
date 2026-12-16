---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v2-endpoint-security
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Po81NQDA5jb5q0bj9QWjTBgXeuA="
last_modified: Sat, 05 Dec 2026 08:21:38 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v2-endpoint-security
sha256: b2d9966705ccc44a6275fac796d6e9d636f4b80aa57fa532db3d08bf1b7ba10d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark V2 - Endpoint Security

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Endpoint Security covers controls in endpoint detection and response. This includes use of endpoint detection and response (EDR) and anti-malware service for endpoints in Azure environments.

To see the applicable built-in Azure Policy, see [Details of the Azure Security Benchmark Regulatory Compliance built-in initiative: Endpoint Security](/en-us/azure/governance/policy/samples/azure-security-benchmark#endpoint-security)

## ES-1: Use Endpoint Detection and Response (EDR)

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| ES-1 | 8.1 | SI-2, SI-3, SC-3 |

Enable Endpoint Detection and Response (EDR) capabilities for servers and clients and integrate with SIEM and Security Operations processes.

Microsoft Defender for Endpoint provides EDR capability as part of an enterprise endpoint security platform to prevent, detect, investigate, and respond to advanced threats.

- [Microsoft Defender for Endpoint Overview](/en-us/windows/security/threat-protection/microsoft-defender-atp/microsoft-defender-advanced-threat-protection)
- [Microsoft Defender for Endpoint for Windows servers](/en-us/windows/security/threat-protection/microsoft-defender-atp/configure-server-endpoints)
- [Microsoft Defender for Endpoint for non-Windows servers](/en-us/windows/security/threat-protection/microsoft-defender-atp/configure-endpoints-non-windows)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## ES-2: Use centrally managed modern anti-malware software

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| ES-2 | 8.1 | SI-2, SI-3, SC-3 |

Use a centrally managed endpoint anti-malware solution capable of real time and periodic scanning

Azure Security Center can automatically identify the use of a number of popular anti-malware solutions for your virtual machines and report the endpoint protection running status and make recommendations.

Microsoft Antimalware for Azure Cloud Services is the default anti-malware for Windows virtual machines (VMs). For Linux VMs, use third-party antimalware solution. Also, you can use Azure Defender for Storage to detect malware uploaded to Azure Storage accounts.

- [How to configure Microsoft Antimalware for Cloud Services and Virtual Machines](/en-us/azure/security/fundamentals/antimalware)
- [Supported endpoint protection solutions](/en-us/azure/security-center/security-center-services?tabs=features-windows#supported-endpoint-protection-solutions-)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## ES-3: Ensure anti-malware software and signatures are updated

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| ES-3 | 8.2 | SI-2, SI-3 |

Ensure anti-malware signatures are updated rapidly and consistently.

Follow recommendations in Azure Security Center to ensure all endpoints are up to date with the latest signatures. Microsoft Antimalware will automatically install the latest signatures and engine updates by default. For Linux, ensure the signatures are updated in the third-party antimalware solution.

- [How to deploy Microsoft Antimalware for Azure Cloud Services and Virtual Machines](/en-us/azure/security/fundamentals/antimalware)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Endpoint protection assessment and recommendations in Azure Security Center](/en-us/azure/security-center/security-center-endpoint-protection)
