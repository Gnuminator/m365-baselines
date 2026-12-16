---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v3-logging-threat-detection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "d+RyhrqPg0jug4BKe8V4hVeu3S4="
last_modified: Fri, 04 Dec 2026 06:03:34 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v3-logging-threat-detection
sha256: a0460d8b302903b73f4a2c2714024a247d6e4dff6c8622872f91170307f6b56e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark v3 - Logging and threat detection

Logging and Threat Detection covers controls for detecting threats on Azure and enabling, collecting, and storing audit logs for Azure services, including enabling detection, investigation, and remediation processes with controls to generate high-quality alerts with native threat detection in Azure services; it also includes collecting logs with Azure Monitor, centralizing security analysis with Azure Sentinel, time synchronization, and log retention.

## LT-1: Enable threat detection capabilities

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.11 | AU-3, AU-6, AU-12, SI-4 | 10.6, 10.8, A3.5 |

**Security Principle:** To support threat detection scenarios, monitor all known resource types for known and expected threats and anomalies. Configure your alert filtering and analytics rules to extract high-quality alerts from log data, agents, or other data sources to reduce false positives.

**Azure Guidance:** Use the threat detection capability of Azure Defender services in Microsoft Defender for Cloud for the respective Azure services.

For threat detection not included in Azure Defender services, refer to the Azure Security Benchmark service baselines for the respective services to enable the threat detection or security alert capabilities within the service. Extract the alerts to your Azure Monitor or Azure Sentinel to build analytics rules, which hunt threats that match specific criteria across your environment.

For Operational Technology (OT) environments that include computers that control or monitor Industrial Control System (ICS) or Supervisory Control and Data Acquisition (SCADA) resources, use Defender for IoT to inventory assets and detect threats and vulnerabilities.

For services that do not have a native threat detection capability, consider collecting the data plane logs and analyze the threats through Azure Sentinel.

**Implementation and additional context:**

- [Introduction to Azure Defender](/en-us/azure/security-center/azure-defender)
- [Microsoft Defender for Cloud security alerts reference guide](/en-us/azure/security-center/alerts-reference)
- [Create custom analytics rules to detect threats](/en-us/azure/sentinel/tutorial-detect-threats-custom)
- [Cyber threat intelligence with Azure Sentinel](/en-us/azure/architecture/example-scenario/data/sentinel-threat-intelligence)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Security operations](/en-us/azure/cloud-adoption-framework/organize/cloud-security-operations-center)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)

## LT-2: Enable threat detection for identity and access management

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.11 | AU-3, AU-6, AU-12, SI-4 | 10.6, 10.8, A3.5 |

**Security Principle:** Detect threats for identities and access management by monitoring the user and application sign-in and access anomalies. Behavioral patterns such as excessive number of failed login attempts, and deprecated accounts in the subscription, should be alerted.

**Azure Guidance:** Azure AD provides the following logs that can be viewed in Azure AD reporting or integrated with Azure Monitor, Azure Sentinel or other SIEM/monitoring tools for more sophisticated monitoring and analytics use cases:

- Sign-ins: The sign-ins report provides information about the usage of managed applications and user sign-in activities.
- Audit logs: Provides traceability through logs for all changes done by various features within Azure AD. Examples of audit logs include changes made to any resources within Azure AD like adding or removing users, apps, groups, roles and policies.
- Risky sign-ins: A risky sign-in is an indicator for a sign-in attempt that might have been performed by someone who is not the legitimate owner of a user account.
- Users flagged for risk: A risky user is an indicator for a user account that might have been compromised.

Azure AD also provides an Identity Protection module to detect, and remediate risks related to user accounts and sign-in behaviors. Examples risks include leaked credentials, sign-in from anonymous or malware linked IP addresses, password spray. The policies in the Azure AD Identity Protection allow you to enforce risk-based MFA authentication in conjunction with Azure Conditional Access on user accounts.

In addition, Microsoft Defender for Cloud can be configured to alert on deprecated accounts in the subscription and suspicious activities such as an excessive number of failed authentication attempts. In addition to the basic security hygiene monitoring, Microsoft Defender for Cloud's Threat Protection module can also collect more in-depth security alerts from individual Azure compute resources (such as virtual machines, containers, app service), data resources (such as SQL DB and storage), and Azure service layers. This capability allows you to see account anomalies inside the individual resources.

Note: If you are connecting your on-premises Active Directory for synchronization, use the Microsoft Defender for Identity solution to consume your on-premises Active Directory signals to identify, detect, and investigate advanced threats, compromised identities, and malicious insider actions directed at your organization.

**Implementation and additional context:**

- [Audit activity reports in Azure AD](/en-us/azure/active-directory/reports-monitoring/concept-audit-logs)
- [Enable Azure Identity Protection](/en-us/azure/active-directory/identity-protection/overview-identity-protection)
- [Threat protection in Microsoft Defender for Cloud](/en-us/azure/security-center/threat-protection)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Security operations](/en-us/azure/cloud-adoption-framework/organize/cloud-security-operations-center)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)

## LT-3: Enable logging for security investigation

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.2, 8.5, 8.12 | AU-3, AU-6, AU-12, SI-4 | 10.1, 10.2, 10.3 |

**Security Principle:** Enable logging for your cloud resources to meet the requirements for security incident investigations and security response and compliance purposes.

**Azure Guidance:** Enable logging capability for resources at the different tiers, such as logs for Azure resources, operating systems and applications inside in your VMs and other log types.

Be mindful about different type of logs for security, audit, and other operation logs at the management/control plane and data plane tiers. There are three types of the logs available at the Azure platform:

- Azure resource log: Logging of operations that are performed within an Azure resource (the data plane). For example, getting a secret from a key vault or making a request to a database. The content of resource logs varies by the Azure service and resource type.
- Azure activity log: Logging of operations on each Azure resource at the subscription layer, from the outside (the management plane). You can use the Activity Log to determine the what, who, and when for any write operations (PUT, POST, DELETE) taken on the resources in your subscription. There is a single Activity log for each Azure subscription.
- Azure Active Directory logs: Logs of the history of sign-in activity and audit trail of changes made in the Azure Active Directory for a particular tenant.

You can also use Microsoft Defender for Cloud and Azure Policy to enable resource logs and log data collecting on Azure resources.

**Implementation and additional context:**

- [Understand logging and different log types in Azure](/en-us/azure/azure-monitor/platform/platform-logs-overview)
- [Understand Microsoft Defender for Cloud data collection](/en-us/azure/security-center/security-center-enable-data-collection)
- [Enable and configure antimalware monitoring](/en-us/azure/security/fundamentals/antimalware#enable-and-configure-antimalware-monitoring-using-powershell-cmdlets)
- [Operating systems and application logs inside in your compute resources](/en-us/azure/azure-monitor/data-sources#operating-system-guest)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Security operations](/en-us/azure/cloud-adoption-framework/organize/cloud-security-operations-center)
- [Posture management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-posture-management)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)

## LT-4: Enable network logging for security investigation

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.2, 8.5, 8.6, 8.7, 13.6 | AU-3, AU-6, AU-12, SI-4 | 10.8 |

**Security Principle:** Enable logging for your network services to support network-related incident investigations, threat hunting, and security alert generation. The network logs may include logs from network services such as IP filtering, network and application firewall, DNS, flow monitoring and so on.

**Azure Guidance:** Enable and collect network security group (NSG) resource logs, NSG flow logs, Azure Firewall logs, and Web Application Firewall (WAF) logs for security analysis to support incident investigations, and security alert generation. You can send the flow logs to an Azure Monitor Log Analytics workspace and then use Traffic Analytics to provide insights.

Collect DNS query logs to assist in correlating other network data.

**Implementation and additional context:**

- [How to enable network security group flow logs](/en-us/azure/network-watcher/network-watcher-nsg-flow-logging-portal)
- [Azure Firewall logs and metrics](/en-us/azure/firewall/logs-and-metrics)
- [Azure networking monitoring solutions in Azure Monitor](/en-us/azure/azure-monitor/insights/azure-networking-analytics)
- [Gather insights about your DNS infrastructure with the DNS Analytics solution](/en-us/azure/azure-monitor/insights/dns-analytics)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security operations](/en-us/azure/cloud-adoption-framework/organize/cloud-security-operations-center)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Application security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Threat intelligence](/en-us/azure/cloud-adoption-framework/organize/cloud-security-threat-intelligence)

## LT-5: Centralize security log management and analysis

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.9, 8.11, 13.1 | AU-3, AU-6, AU-12, SI-4 | N/A |

**Security Principle:** Centralize logging storage and analysis to enable correlation across log data. For each log source, ensure that you have assigned a data owner, access guidance, storage location, what tools are used to process and access the data, and data retention requirements.

**Azure Guidance:** Ensure that you are integrating Azure activity logs into a centralized Log Analytics workspace. Use Azure Monitor to query and perform analytics and create alert rules using the logs aggregated from Azure services, endpoint devices, network resources, and other security systems.

In addition, enable and onboard data to Azure Sentinel which provides the security information event management (SIEM) and security orchestration automated response (SOAR) capability.

**Implementation and additional context:**

- [How to collect platform logs and metrics with Azure Monitor](/en-us/azure/azure-monitor/platform/diagnostic-settings)
- [How to onboard Azure Sentinel](/en-us/azure/sentinel/quickstart-onboard)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)

## LT-6: Configure log storage retention

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.3, 8.10 | AU-11 | 10.5, 10.7 |

**Security Principle:** Plan your log retention strategy according to your compliance, regulation, and business requirements. Configure the log retention policy at the individual logging services to ensure the logs are archived appropriately.

**Azure Guidance:** Logs such as Azure Activity Logs events are retained for 90 days then deleted. You should create a diagnostic setting and route the log entries to another location (such as Azure Monitor Log Analytics workspace, Event Hubs or Azure Storage) based on your needs. This strategy also applies to the other resource logs and resources managed by yourself such as logs in the operating systems and applications inside the VMs.

You have the log retention option as below:

- Use Azure Monitor Log Analytics workspace for a log retention period of up to 1 year or per your response team requirements.
- Use Azure Storage, Data Explorer or Data Lake for long-term and archival storage for greater than 1 year and to meet your security compliance requirements.
- Use Azure Event Hubs to forward logs to outside of Azure.

Note: Azure Sentinel uses Log Analytics workspace as its backend for log storage. You should consider a long-term storage strategy if you plan to retain SIEM logs for longer time.

**Implementation and additional context:**

- [Change the data retention period in Log Analytics](/en-us/azure/azure-monitor/platform/manage-cost-storage#change-the-data-retention-period)
- [How to configure retention policy for Azure Storage account logs](/en-us/azure/storage/common/storage-monitor-storage-account#configure-logging)
- [Microsoft Defender for Cloud alerts and recommendations export](/en-us/azure/security-center/continuous-export)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Security operations](/en-us/azure/cloud-adoption-framework/organize/cloud-security-operations-center)
- [Security compliance management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## LT-7: Use approved time synchronization sources

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 8.4 | AU-8 | 10.4 |

**Security Principle:** Use approved time synchronization sources for your logging time stamp which include date, time and time zone information.

**Azure Guidance:** Microsoft maintains time sources for most Azure PaaS and SaaS services. For your compute resources operating systems, use a Microsoft default NTP server for time synchronization unless you have a specific requirement. If you need to stand up your own network time protocol (NTP) server, ensure you secure the UDP service port 123.

All logs generated by resources within Azure provide time stamps with the time zone specified by default.

**Implementation and additional context:**

- [How to configure time synchronization for Azure Windows compute resources](/en-us/azure/virtual-machines/windows/time-sync)
- [How to configure time synchronization for Azure Linux compute resources](/en-us/azure/virtual-machines/linux/time-sync)
- [How to disable inbound UDP for Azure services](https://support.microsoft.com/help/4558520/how-to-disable-inbound-udp-for-azure-services)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Policy and standards](/en-us/azure/cloud-adoption-framework/organize/cloud-security-policy-standards)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
