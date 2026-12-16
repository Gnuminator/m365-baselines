---
source: https://learn.microsoft.com/security/benchmark/azure/overview-v3
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4fOUQLirR7YBNKRqUMGCKQuvSVg="
last_modified: Sat, 05 Dec 2026 08:21:36 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/overview-v3
sha256: 64a281d32382854c6649ab9ac99eb85fe6ecc6e7cf817a91aca59cf097e12aca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of the Azure Security Benchmark v3

The Azure Security Benchmark (ASB) provides prescriptive best practices and recommendations to help improve the security of workloads, data, and services on Azure. This benchmark is part of a set of holistic security guidance that also includes:

- **Cloud Adoption Framework**: Guidance on security, including [strategy, roles and responsibilities](/en-us/azure/cloud-adoption-framework/organize/cloud-security), [Azure Top 10 Security Best Practices](/en-us/azure/cloud-adoption-framework/get-started/security#step-1-establish-essential-security-practices), and [reference implementation](/en-us/azure/cloud-adoption-framework/ready/enterprise-scale).
- **Azure Well-Architected Framework**: Guidance on [securing your workloads on Azure](/en-us/assessments/?mode=pre-assessment&amp;session=local).
- **Microsoft Security Best Practices**: [Recommendations with examples](/en-us/security/compass/microsoft-security-compass-introduction) on Azure.
- **Microsoft Cybersecurity Reference Architectures (MCRA)**: [Visual diagrams and guidance](https://aka.ms/mcra) for security components and relationships

The Azure Security Benchmark focuses on cloud-centric control areas. These controls are consistent with well-known security benchmarks, such as those described by the Center for Internet Security (CIS) Controls, National Institute of Standards and Technology (NIST), and Payment Card Industry Data Security Standard (PCI-DSS).

## What's new in ASB v3

Here's what's new in the Azure Security Benchmark v3:

- Mappings to the industry frameworks [PCI-DSS v3.2.1](https://www.pcisecuritystandards.org/documents/PCI_DSS_v3-2-1.pdf) and [CIS Controls v8](https://www.cisecurity.org/controls/v8/) are added in addition to the existing mappings to [CIS Controls v7.1](https://www.cisecurity.org/insights/blog/cis-controls-version-7-whats-old-whats-new) and [NIST SP800-53 Rev4](https://csrc.nist.gov/Projects/risk-management/sp800-53-controls/release-search#!/controls?version=4.0).
- Refining the control guidance to be more granular and actionable, e.g., security guidance is now divided into two separate parts, **Security Principle** and **Azure Guidance**. Security Principle is the "what", explaining the control at the technology-agnostic level; Azure Guidance is focused on the "how", elaborating on the relevant technical features and ways to implement the controls in Azure.
- The addition of new control(s), e.g., DevOps Security as a new control family which also includes topics such as threat modeling and software supply chain security. Key and certificate management was introduced to recommend key and certificate management best practices in Azure.

## Controls

The following controls are included in the Azure Security Benchmark v3:

| ASB Control Domains | Description |
| --- | --- |
| [Network security (NS)](security-controls-v3-network-security) | Network Security covers controls to secure and protect Azure networks, including securing virtual networks, establishing private connections, preventing, and mitigating external attacks, and securing DNS. |
| [Identity Management (IM)](security-controls-v3-identity-management) | Identity Management covers controls to establish a secure identity and access controls using Azure Active Directory, including the use of single sign-on, strong authentications, managed identities (and service principals) for applications, conditional access, and account anomalies monitoring. |
| [Privileged Access (PA)](security-controls-v3-privileged-access) | Privileged Access covers controls to protect privileged access to your Azure tenant and resources, including a range of controls to protect your administrative model, administrative accounts, and privileged access workstations against deliberate and inadvertent risk. |
| [Data Protection (DP)](security-controls-v3-data-protection) | Data Protection covers control of data protection at rest, in transit, and via authorized access mechanisms, including discover, classify, protect, and monitor sensitive data assets using access control, encryption, key and certificate management in Azure. |
| [Asset Management (AM)](security-controls-v3-asset-management) | Asset Asset Management covers controls to ensure security visibility and governance over Azure resources, including recommendations on permissions for security personnel, security access to asset inventory, and managing approvals for services and resources (inventory, track, and correct). |
| [Logging and Threat Detection (LT)](security-controls-v2-logging-threat-detection) | Logging and Threat Detection covers controls for detecting threats on Azure and enabling, collecting, and storing audit logs for Azure services, including enabling detection, investigation, and remediation processes with controls to generate high-quality alerts with native threat detection in Azure services; it also includes collecting logs with Azure Monitor, centralizing security analysis with Azure Sentinel, time synchronization, and log retention. |
| [Incident Response (IR)](security-controls-v3-incident-response) | Incident Response covers controls in incident response life cycle - preparation, detection and analysis, containment, and post-incident activities, including using Azure services such as Microsoft Defender for Cloud and Sentinel to automate the incident response process. |
| [Posture and Vulnerability Management (PV)](security-controls-v3-posture-vulnerability-management) | Posture and Vulnerability Management focuses on controls for assessing and improving Azure security posture, including vulnerability scanning, penetration testing and remediation, as well as security configuration tracking, reporting, and correction in Azure resources. |
| [Endpoint Security (ES)](security-controls-v3-endpoint-security) | Endpoint Security covers controls in endpoint detection and response, including use of endpoint detection and response (EDR) and anti-malware service for endpoints in Azure environments. |
| [Backup and Recovery (BR)](security-controls-v3-backup-recovery) | Backup and Recovery covers controls to ensure that data and configuration backups at the different service tiers are performed, validated, and protected. |
| [DevOps Security (DS)](security-controls-v3-devops-security) | DevOps Security covers the controls related to the security engineering and operations in the DevOps processes, including deployment of critical security checks (such as static application security testing, vulnerability management) prior to the deployment phase to ensure the security throughout the DevOps process; it also includes common topics such as threat modeling and software supply security. |
| [Governance and Strategy (GS)](security-controls-v3-governance-strategy) | Governance and Strategy provides guidance for ensuring a coherent security strategy and documented governance approach to guide and sustain security assurance, including establishing roles and responsibilities for the different cloud security functions, unified technical strategy, and supporting policies and standards. |

## Azure Security Benchmark Recommendations

Each recommendation includes the following information:

- **ASB ID**: The Azure Security Benchmark ID that corresponds to the recommendation.
- **CIS Controls v8 ID(s)**: The CIS Controls v8 control(s) that correspond to the recommendation.
- **CIS Controls v7.1 ID(s)**: The CIS Controls v7.1 control(s) that correspond to the recommendation (not available in the web due to the formatting reason).
- **PCI-DSS v3.2.1 ID(s)**: The PCI-DSS v3.2.1 control(s) that correspond to the recommendation.
- **NIST SP 800-53 r4 ID(s)**: The NIST SP 800-53 r4 (Moderate and High) control(s) that correspond to this recommendation.
- **Security Principle**: The recommendation focused on the "what", explaining the control at the technology-agnostic level.
- **Azure Guidance**: The recommendation focused on the "how", explaining the Azure technical features and implementation basics.
- **Implementation and addition context**: The implementation details and other relevant context which links to the Azure service offering documentation articles.
- **Customer Security Stakeholders**: The [security functions](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions) at the customer organization who may be accountable, responsible, or consulted for the respective control. It may be different from organization to organization depending on your company’s security organization structure, and the roles and responsibilities you set up related to Azure security.

Note

The control mappings between ASB and industry benchmarks (such as CIS, NIST, and PCI) only indicate that a specific Azure feature(s) can be used to fully or partially address a control requirement defined in these industry benchmarks. You should be aware that such implementation does not necessarily translate to the full compliance of the corresponding control(s) in these industry benchmarks.

We welcome your detailed feedback and active participation in the Azure Security Benchmark effort. If you would like to provide the Azure Security Benchmark team direct input, fill out the form at https://aka.ms/AzSecBenchmark

## Download

You can download the Azure Security Benchmark in [spreadsheet format](https://github.com/MicrosoftDocs/SecurityBenchmarks/blob/master/Azure%20Security%20Benchmark/3.0/azure-security-benchmark-v3.0.xlsx).
