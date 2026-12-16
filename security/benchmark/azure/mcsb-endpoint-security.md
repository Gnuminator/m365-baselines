---
source: https://learn.microsoft.com/security/benchmark/azure/mcsb-endpoint-security
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lFjfHxK+rODRsd+pw3kjexEJhxI="
last_modified: Sat, 05 Dec 2026 08:21:31 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/mcsb-endpoint-security
sha256: ebd5a0356aeb84fb70d214f36e5e481f1b7fdfd727412ca7aab69d06b298590f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft cloud security benchmark - Endpoint security

Endpoint Security covers controls in endpoint detection and response, including use of endpoint detection and response (EDR) and anti-malware service for endpoints in cloud environments.

## ES-1: Use Endpoint Detection and Response (EDR)

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 13.7 | SC-3, SI-2, SI-3, SI-16 | 11.5 |

**Security principle**: Enable Endpoint Detection and Response (EDR) capabilities for VMs and integrate with SIEM and security operations processes.

**Azure guidance**: Microsoft Defender for servers (with Microsoft Defender for Endpoint integrated) provides EDR capability to prevent, detect, investigate, and respond to advanced threats.

Use Microsoft Defender for Cloud to deploy Microsoft Defender for servers on your endpoints and integrate the alerts to your SIEM solution such as Microsoft Sentinel.

**Azure implementation and additional context:**

- [Azure Defender for Servers introduction](/en-us/azure/security-center/defender-for-servers-introduction)
- [Microsoft Defender for Endpoint overview](/en-us/microsoft-365/security/defender-endpoint/microsoft-defender-endpoint)
- [Microsoft Defender for Cloud feature coverage for machines](/en-us/azure/security-center/security-center-services?tabs=features-windows)
- [Connector for Defender for Servers integration into SIEM](/en-us/azure/security-center/security-center-wdatp?WT.mc_id=Portal-Microsoft_Azure_Security_CloudNativeCompute&amp;tabs=windows)

**AWS guidance**: Onboard your AWS account into Microsoft Defender for Cloud and deploy Microsoft Defender for servers (with Microsoft Defender for Endpoint integrated) on your EC2 instances to provide EDR capabilities to prevent, detect, investigate, and respond to advanced threats.

Alternatively, use Amazon GuardDuty integrated threat intelligence capability to monitor and protect your EC2 instances. Amazon GuardDuty can detect anomalous activities such as activity indicating an instance compromise, such as cryptocurrency mining, malware using domain generation algorithms (DGAs), outbound denial of service activity, unusually high volume of network traffic, unusual network protocols, outbound instance communication with a known malicious IP, temporary Amazon EC2 credentials use by an external IP address, and data exfiltration using DNS.

**AWS implementation and additional context**:

- [Protect your endpoints with Defender for Cloud's integrated EDR solution](/en-us/azure/defender-for-cloud/integration-defender-for-endpoint?tabs=windows)

**GCP guidance**: Onboard your GCP project into Microsoft Defender for Cloud and deploy Microsoft Defender for servers (with Microsoft Defender for Endpoint integrated) on your virtual machine instances to provide EDR capabilities to prevent, detect, investigate, and respond to advanced threats.

Alternatively, use Google's Security Command Center for integrated threat intelligence to monitor and protect your virtual machine instances. Security Command Center can detect anomalous activity such as potentially leaked credentials, cryptocurrency mining, potentially malicious applications, malicious network activity, and more.

**GCP implementation and additional context**:

- [Protect your endpoints with Defender for Cloud's integrated EDR solution:](/en-us/azure/defender-for-cloud/integration-defender-for-endpoint?tabs=windows)
- [Security Command Center overview:](https://cloud.google.com/security-command-center/docs/concepts-security-command-center-overview)

**Customer security stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## ES-2: Use modern anti-malware software

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 10.1 | SC-3, SI-2, SI-3, SI-16 | 5.1 |

**Security principle**: Use anti-malware solutions (also known as endpoint protection) capable of real-time protection and periodic scanning.

**Azure guidance**: Microsoft Defender for Cloud can automatically identify the use of a number of popular anti-malware solutions for your virtual machines and on-premises machines with Azure Arc configured and report the endpoint protection running status and make recommendations.

Microsoft Defender Antivirus is the default anti-malware solution for Windows server 2016 and above. For Windows server 2012 R2, use Microsoft Antimalware extension to enable SCEP (System Center Endpoint Protection). For Linux VMs, use Microsoft Defender for Endpoint on Linux for the endpoint protection feature.

For both Windows and Linux, you can use Microsoft Defender for Cloud to discover and assess the health status of the anti-malware solution.

Note: You can also use Microsoft Defender for Cloud's Defender for Storage to detect malware uploaded to Azure Storage accounts.

**Azure implementation and additional context:**

- [Supported endpoint protection solutions](/en-us/azure/security-center/security-center-services?tabs=features-windows#supported-endpoint-protection-solutions-)
- [How to configure Microsoft Antimalware for Cloud Services and virtual machines](/en-us/azure/security/fundamentals/antimalware)

**AWS guidance**: Onboard your AWS account into Microsoft Defender for Cloud to allow Microsoft Defender for Cloud to automatically identify the use some popular anti-malware solutions for EC2 instances with Azure Arc configured and report the endpoint protection running status and make recommendations.

Deploy Microsoft Defender Antivirus which is the default anti-malware solution for Windows server 2016 and above. For EC2 instances running Windows server 2012 R2, use Microsoft Antimalware extension to enable SCEP (System Center Endpoint Protection). For EC2 instances running Linux, use Microsoft Defender for Endpoint on Linux for the endpoint protection feature.

For both Windows and Linux, you can use Microsoft Defender for Cloud to discover and assess the health status of the anti-malware solution.

Note: Microsoft Defender Cloud also supports certain third-party endpoint protection products for the discovery and health status assessment.

**AWS implementation and additional context**:

- [GuardDuty EC2 finding](https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-ec2.html)
- [Microsoft Defender supported endpoint protection solutions](/en-us/azure/defender-for-cloud/supported-machines-endpoint-solutions-clouds-servers?tabs=features-windows#supported-endpoint-protection-solutions-)
- [Endpoint protection recommendations in Microsoft Defender for Clouds](/en-us/azure/defender-for-cloud/endpoint-protection-recommendations-technical)

**GCP guidance**: Onboard your GCP projects into Microsoft Defender for Cloud to allow Microsoft Defender for Cloud to automatically identify the use of popular anti-malware solutions for virtual machine instances with Azure Arc configured and report the endpoint protection status and make recommendations.

Deploy Microsoft Defender Antivirus which is the default anti-malware solution for Windows server 2016 and above. For virtual machine instances running Windows server 2012 R2, use Microsoft Antimalware extension to enable SCEP (System Center Endpoint Protection). For virtual machine instances running Linux, use Microsoft Defender for Endpoint on Linux for the endpoint protection feature.

For both Windows and Linux, you can use Microsoft Defender for Cloud to discover and assess the health status of the anti-malware solution.

Note: Microsoft Defender Cloud also supports certain third-party endpoint protection products for the discovery and health status assessment.

**GCP implementation and additional context**:

- [Microsoft Defender supported endpoint protection solutions:](/en-us/azure/defender-for-cloud/supported-machines-endpoint-solutions-clouds-servers?tabs=features-windows#supported-endpoint-protection-solutions-)
- [Endpoint protection recommendations in Microsoft Defender for Clouds:](/en-us/azure/defender-for-cloud/endpoint-protection-recommendations-technical)

**Customer security stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## ES-3: Ensure anti-malware software and signatures are updated

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 10.2 | SI-2, SI-3 | 5.2 |

**Security principle**: Ensure anti-malware signatures are updated rapidly and consistently for the anti-malware solution.

**Azure guidance**: Follow recommendations in Microsoft Defender for Cloud to keep all endpoints up to date with the latest signatures. Microsoft Antimalware (for Windows) and Microsoft Defender for Endpoint (for Linux) will automatically install the latest signatures and engine updates by default.

For third-party solutions, ensure the signatures are updated in the third-party anti-malware solution.

**Azure implementation and additional context:**

- [How to deploy Microsoft Antimalware for Cloud Services and virtual machine](/en-us/azure/security/fundamentals/antimalware)
- [Endpoint protection assessment and recommendations in Microsoft Defender for Cloud](/en-us/azure/security-center/security-center-endpoint-protection)

**AWS guidance**: With your AWS account onboarded into Microsoft Defender for Cloud, follow recommendations in Microsoft Defender for Cloud to keep all endpoints up to date with the latest signatures. Microsoft Antimalware (for Windows) and Microsoft Defender for Endpoint (for Linux) will automatically install the latest signatures and engine updates by default.

For third-party solutions, ensure the signatures are updated in the third-party anti-malware solution.

**AWS implementation and additional context**:

- [Connect your AWS accounts to Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/quickstart-onboard-aws?pivots=env-settings)

**GCP guidance**: With your GCP projects onboarded into Microsoft Defender for Cloud, follow recommendations in Microsoft Defender for Cloud to keep all EDR solutions up to date with the latest signatures. Microsoft Antimalware (for Windows) and Microsoft Defender for Endpoint (for Linux) will automatically install the latest signatures and engine updates by default.

For third-party solutions, ensure the signatures are updated in the third-party anti-malware solution.

**GCP implementation and additional context**:

- [Connect your GCP projects to Microsoft Defender for Cloud:](/en-us/azure/defender-for-cloud/quickstart-onboard-gcp?pivots=env-settings)

**Customer security stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)
