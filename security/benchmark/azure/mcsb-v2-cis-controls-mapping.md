---
source: https://learn.microsoft.com/security/benchmark/azure/mcsb-v2-cis-controls-mapping
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "xiuic9tMFGhYyy4x1JEqfFnHQP0="
last_modified: Sat, 05 Dec 2026 08:21:33 GMT
learn_updated_at: 2026-05-01T15:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/mcsb-v2-cis-controls-mapping
sha256: 707eb582ac652209ce81050f5a087a5d3b02b833278db89e0805422500801d60
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Mapping of Microsoft cloud security benchmark v2 (preview) to CIS Controls

The following table provides the mapping between the [Microsoft cloud security benchmark (MCSB) v2 (preview)](overview) controls and [CIS Controls v8.1](https://www.cisecurity.org/controls). For the full security guidance, implementation details, and Azure-specific recommendations for each control, see the linked control domain articles.

For mappings to other frameworks (NIST SP 800-53 r5, PCI-DSS v4, NIST CSF v2.0, ISO 27001:2022, and SOC 2), see the individual control articles or the [controls to Azure Policy mapping](mcsb-v2-controls-policy-mapping).

## Network Security

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [NS-1](mcsb-v2-network-security#ns-1) | Establish network segmentation boundaries | 12.1, 12.2, 12.6 |
| [NS-2](mcsb-v2-network-security#ns-2) | Secure cloud native services with network controls | 12.4, 12.7 |
| [NS-3](mcsb-v2-network-security#ns-3) | Deploy firewall at the edge of enterprise network | 9.2, 9.3, 13.1 |
| [NS-4](mcsb-v2-network-security#ns-4) | Deploy intrusion detection/intrusion prevention systems (IDS/IPS) | 13.2, 13.6, 13.7 |
| [NS-5](mcsb-v2-network-security#ns-5) | Deploy DDoS protection | 13.3 |
| [NS-6](mcsb-v2-network-security#ns-6) | Deploy web application firewall | 13.2, 13.9 |
| [NS-7](mcsb-v2-network-security#ns-7) | Manage network security centrally and effectively | 4.1, 4.2, 12.4, 13.6 |
| [NS-8](mcsb-v2-network-security#ns-8) | Detect and disable insecure services and protocols | 4.8, 9.3, 13.4 |
| [NS-9](mcsb-v2-network-security#ns-9) | Connect on-premises or cloud network privately | 12.8, 13.8 |
| [NS-10](mcsb-v2-network-security#ns-10) | Ensure Domain Name System (DNS) security | 8.5, 13.6, 13.8 |

## Identity Management

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [IM-1](mcsb-v2-identity-management#im-1) | Centralize identity and authentication while ensuring isolation | 6.7, 12.5, 16.1 |
| [IM-2](mcsb-v2-identity-management#im-2) | Protect identity and authentication systems | 5.4, 6.3, 6.5, 8.2 |
| [IM-3](mcsb-v2-identity-management#im-3) | Manage application identities securely and automatically | 6.7, 12.5, 16.1, 16.9 |
| [IM-4](mcsb-v2-identity-management#im-4) | Authenticate server and services | 3.10, 9.2, 13.3 |
| [IM-5](mcsb-v2-identity-management#im-5) | Use single sign-on (SSO) for application access | 6.3, 6.5, 12.5 |
| [IM-6](mcsb-v2-identity-management#im-6) | Use strong authentication controls | 6.3, 6.4, 6.5 |
| [IM-7](mcsb-v2-identity-management#im-7) | Restrict resource access based on conditions | 3.3, 6.4, 6.8, 13.5 |
| [IM-8](mcsb-v2-identity-management#im-8) | Restrict the exposure of credentials and secrets | 16.9, 16.10, 16.12 |

## Privileged Access

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [PA-1](mcsb-v2-privileged-access#pa-1) | Separate and limit highly privileged/administrative users | 5.4, 6.7, 6.8 |
| [PA-2](mcsb-v2-privileged-access#pa-2) | Avoid standing access for user accounts and permissions | 5.4, 6.8 |
| [PA-3](mcsb-v2-privileged-access#pa-3) | Manage lifecycle of identities and entitlements | 5.1, 5.2, 5.3, 6.1 |
| [PA-4](mcsb-v2-privileged-access#pa-4) | Review and reconcile user access regularly | 5.3, 5.4, 6.2 |
| [PA-5](mcsb-v2-privileged-access#pa-5) | Set up emergency access | 5.4, 6.5, 17.9 |
| [PA-6](mcsb-v2-privileged-access#pa-6) | Use privileged access solution | 4.1, 5.4, 6.3, 6.4 |
| [PA-7](mcsb-v2-privileged-access#pa-7) | Follow just enough administration (least privilege) principle | 3.3, 5.4, 6.1, 6.8 |
| [PA-8](mcsb-v2-privileged-access#pa-8) | Determine access process for cloud provider support | 5.4, 6.8, 8.2, 8.11 |

## Data Protection

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [DP-1](mcsb-v2-data-protection#dp-1) | Discover, classify, and label sensitive data | 3.2, 3.7, 3.13 |
| [DP-2](mcsb-v2-data-protection#dp-2) | Monitor anomalies and threats targeting sensitive data | 3.13 |
| [DP-3](mcsb-v2-data-protection#dp-3) | Encrypt sensitive data in transit | 3.10 |
| [DP-4](mcsb-v2-data-protection#dp-4) | Enable data at rest encryption by default | 3.11 |
| [DP-5](mcsb-v2-data-protection#dp-5) | Use customer-managed key option in data at rest encryption when required | 3.11 |
| [DP-6](mcsb-v2-data-protection#dp-6) | Use a secure key management process | N/A |
| [DP-7](mcsb-v2-data-protection#dp-7) | Use a secure certificate management process | N/A |
| [DP-8](mcsb-v2-data-protection#dp-8) | Ensure security of key and certificate repository | N/A |

## Asset Management

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [AM-1](mcsb-v2-asset-management#am-1) | Track asset inventory and their risks | 1.1, 1.2, 1.3, 1.4, 2.1 |
| [AM-2](mcsb-v2-asset-management#am-2) | Use only approved services | 2.3, 2.7, 4.1 |
| [AM-3](mcsb-v2-asset-management#am-3) | Ensure security of asset lifecycle management | 4.1, 4.2, 15.1, 15.2 |
| [AM-4](mcsb-v2-asset-management#am-4) | Limit access to asset management | 5.4, 6.1, 6.7, 6.8 |
| [AM-5](mcsb-v2-asset-management#am-5) | Use only approved applications in virtual machine | 2.3, 2.5, 2.6, 10.5 |

## Logging and Threat Detection

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [LT-1](mcsb-v2-logging-threat-detection#lt-1) | Enable threat detection capabilities | 8.11, 13.1, 13.2 |
| [LT-2](mcsb-v2-logging-threat-detection#lt-2) | Enable threat detection for identity and access management | 6.2, 8.5, 8.11 |
| [LT-3](mcsb-v2-logging-threat-detection#lt-3) | Enable logging for security investigation | 8.2, 8.3, 8.5, 8.12 |
| [LT-4](mcsb-v2-logging-threat-detection#lt-4) | Enable network logging for security investigation | 8.2, 8.5, 8.6, 8.11, 13.6 |
| [LT-5](mcsb-v2-logging-threat-detection#lt-5) | Centralize security log management and analysis | 8.9, 8.11, 13.1, 13.3, 13.4, 17.1 |
| [LT-6](mcsb-v2-logging-threat-detection#lt-6) | Configure log storage retention | 8.3, 8.10 |
| [LT-7](mcsb-v2-logging-threat-detection#lt-7) | Use approved time synchronization sources | 8.4 |

## Incident Response

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [IR-1](mcsb-v2-incident-response#ir-1) | Preparation - update incident response plan and handling process | 17.1, 17.2, 17.3 |
| [IR-2](mcsb-v2-incident-response#ir-2) | Preparation - setup incident notification | 17.4, 17.5 |
| [IR-3](mcsb-v2-incident-response#ir-3) | Detection and analysis - create incidents based on high-quality alerts | 8.11, 13.1, 13.2, 17.4 |
| [IR-4](mcsb-v2-incident-response#ir-4) | Detection and analysis - investigate an incident | 8.2, 8.5, 8.11, 13.2, 17.4 |
| [IR-5](mcsb-v2-incident-response#ir-5) | Detection and analysis - prioritize incidents | 1.1, 1.2, 17.4, 17.5 |
| [IR-6](mcsb-v2-incident-response#ir-6) | Containment, eradication and recovery - automate the incident handling | 17.4, 17.6, 17.7 |
| [IR-7](mcsb-v2-incident-response#ir-7) | Post-incident activity - conduct lessons learned and retain evidence | 8.3, 17.8, 17.9 |

## Posture and Vulnerability Management

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [PV-1](mcsb-v2-posture-vulnerability-management#pv-1) | Define and establish secure configurations | 4.1, 4.2 |
| [PV-2](mcsb-v2-posture-vulnerability-management#pv-2) | Audit and enforce secure configurations | 4.1, 4.2, 4.7 |
| [PV-3](mcsb-v2-posture-vulnerability-management#pv-3) | Define and establish secure configurations for compute resources | 4.1, 4.8, 18.3 |
| [PV-4](mcsb-v2-posture-vulnerability-management#pv-4) | Audit and enforce secure configurations for compute resources | 4.1, 4.2, 4.7, 18.5 |
| [PV-5](mcsb-v2-posture-vulnerability-management#pv-5) | Perform vulnerability assessments | 7.1, 7.2, 7.5, 7.7 |
| [PV-6](mcsb-v2-posture-vulnerability-management#pv-6) | Rapidly and automatically remediate vulnerabilities | 7.2, 7.3, 7.4, 7.5, 7.7 |
| [PV-7](mcsb-v2-posture-vulnerability-management#pv-7) | Conduct regular red team operations | 15.1, 18.1, 18.2, 18.3, 18.5 |

## Endpoint Security

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [ES-1](mcsb-v2-endpoint-security#es-1) | Use Endpoint Detection and Response (EDR) | 8.5, 8.11, 13.2, 13.10 |
| [ES-2](mcsb-v2-endpoint-security#es-2) | Use modern anti-malware software | 10.1, 10.2, 10.5, 10.7 |
| [ES-3](mcsb-v2-endpoint-security#es-3) | Ensure anti-malware software and signatures are updated | 10.3, 7.2 |

## Backup and Recovery

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [BR-1](mcsb-v2-backup-recovery#br-1) | Ensure regular automated backups | 11.1, 11.2, 11.3 |
| [BR-2](mcsb-v2-backup-recovery#br-2) | Protect backup and recovery data | 11.3, 11.5, 3.11 |
| [BR-3](mcsb-v2-backup-recovery#br-3) | Monitor backups | 8.2, 8.11, 11.2 |
| [BR-4](mcsb-v2-backup-recovery#br-4) | Regularly test backup | 11.4, 11.5 |

## DevOps Security

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [DS-1](mcsb-v2-devops-security#ds-1) | Conduct threat modeling | 14.2, 14.3 |
| [DS-2](mcsb-v2-devops-security#ds-2) | Secure the software supply chain | 16.1, 16.2, 16.11 |
| [DS-3](mcsb-v2-devops-security#ds-3) | Secure the DevOps infrastructure | 4.1, 4.7, 6.1, 6.5 |
| [DS-4](mcsb-v2-devops-security#ds-4) | Integrate Static Application Security Testing (SAST) | 16.3, 16.6 |
| [DS-5](mcsb-v2-devops-security#ds-5) | Integrate Dynamic Application Security Testing (DAST) | 16.7, 16.8 |
| [DS-6](mcsb-v2-devops-security#ds-6) | Secure the workload lifecycle | 4.1, 7.3, 7.4 |
| [DS-7](mcsb-v2-devops-security#ds-7) | Implement DevOps logging and monitoring | 8.2, 8.5, 8.11 |

## Artificial Intelligence Security

| MCSB Control | Control Name | CIS Controls v8.1 |
| --- | --- | --- |
| [AI-1](mcsb-v2-artificial-intelligence-security#ai-1) | Ensure use of approved models | 16.7 |
| [AI-2](mcsb-v2-artificial-intelligence-security#ai-2) | Implement multi-layered content filtering | 8.3, 13.2 |
| [AI-3](mcsb-v2-artificial-intelligence-security#ai-3) | Adopt safety meta-prompts | 18.5 |
| [AI-4](mcsb-v2-artificial-intelligence-security#ai-4) | Apply least privilege for agent functions | 5.4, 6.8 |
| [AI-5](mcsb-v2-artificial-intelligence-security#ai-5) | Ensure human-in-the-loop | 6.7, 8.11 |
| [AI-6](mcsb-v2-artificial-intelligence-security#ai-6) | Establish monitoring and detection | 8.5, 13.1 |
| [AI-7](mcsb-v2-artificial-intelligence-security#ai-7) | Perform continuous AI Red Teaming | 15.1, 18.5 |
