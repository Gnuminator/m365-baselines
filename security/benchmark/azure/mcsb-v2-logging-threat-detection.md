---
source: https://learn.microsoft.com/security/benchmark/azure/mcsb-v2-logging-threat-detection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "09OB5feAQbDzAg2fnHIIeqGr66E="
last_modified: Fri, 04 Dec 2026 16:13:37 GMT
learn_updated_at: 2026-09-25T21:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/mcsb-v2-logging-threat-detection
sha256: 06db24f9ba0b1b678507c9c45d1a49bef2fff079cff0a198dc63305c0b8f15d9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft cloud security benchmark v2 - Logging and Threat Detection

Note

This article contains recommended guidance and is not intended to serve as a certification standard, compliance attestation, or statement of required controls. The content was last reviewed on December 1, 2025, and might not reflect the latest developments in logging, monitoring, and threat detection capabilities.

Logging and threat detection enable organizations to identify, investigate, and respond to security incidents before they escalate into full-scale breaches. Unlike traditional periodic log reviews, modern cloud environments require continuous monitoring, behavioral analytics, and centralized correlation across identity, network, data, and application layers to detect multi-stage attacks that exploit rapid provisioning, ephemeral resources, and distributed architectures. Organizations implementing comprehensive logging and threat detection capabilities achieve rapid incident response and forensic readiness, while those neglecting these controls face prolonged adversary dwell time, undetected privilege escalation, and inability to reconstruct breach timelines.

Without comprehensive logging and threat detection capabilities, organizations face undetected threats operating for extended periods, incomplete forensic evidence preventing incident reconstruction, and regulatory compliance gaps.

Here are the three core pillars of the Logging and Threat Detection security domain.

**Enable detection capabilities:** Before you can respond to threats, you must first deploy intelligent detection systems that continuously monitor for known attack patterns, anomalous behaviors, and indicators of compromise. Native threat detection services leverage behavioral analytics and threat intelligence to identify suspicious activities that traditional access controls cannot prevent—from SQL injection attempts and malware uploads to credential abuse and data exfiltration. Implement detection across all critical resource types (compute, data, identity, network) to ensure no attack surface remains unmonitored.

Related controls:

- LT-1: Enable threat detection capabilities
- LT-2: Enable threat detection for identity and access management

**Enable comprehensive logging:** Implement systematic audit logging across all cloud tiers—resource logs (data plane operations), activity logs (management plane changes), identity logs (authentication and authorization events), and network logs (traffic flows and firewall decisions). Comprehensive logging provides the forensic evidence required to reconstruct attack timelines, scope incident blast radius, and support compliance requirements. Without complete audit trails spanning identity, network, and data access, incident responders lack the visibility to determine what was accessed, by whom, when, and from where—prolonging breach dwell time and increasing regulatory exposure.

Related controls:

- LT-3: Enable logging for security investigation
- LT-4: Enable network logging for security investigation

**Centralize and analyze:** Aggregate logs from all sources into a centralized Security Information and Event Management (SIEM) platform to enable correlation, advanced analytics, and automated response. Centralization transforms isolated log streams into actionable threat intelligence by correlating events across identity, network, and data planes to reveal multi-stage attack chains that single-source monitoring cannot detect. Establish disciplined retention policies aligned with compliance requirements and business needs, and ensure accurate time synchronization across all systems to maintain forensic integrity and enable precise incident reconstruction.

Related controls:

- LT-5: Centralize security log management and analysis
- LT-6: Configure log storage retention
- LT-7: Use approved time synchronization sources

## LT-1: Enable threat detection capabilities

*Azure Policy:* See [Azure built-in policy definitions: LT-1](mcsb-v2-controls-policy-mapping#lt-1).

### Security principle

Enable threat detection capabilities across compute, storage, database, and identity services to identify known attack patterns, anomalous behaviors, and suspicious activities. Use behavioral analytics and threat intelligence to detect threats that traditional access controls cannot prevent.

### Risk to mitigate

Adversaries exploit environments lacking native threat detection to conduct attacks that remain invisible to traditional security controls. Without behavioral analytics and threat intelligence-driven monitoring:

- **Undetected malware & exploits:** Malicious files uploaded to storage or exploitation attempts against databases proceed undetected because signature-based or network-layer defenses miss sophisticated payloads.
- **Silent data exfiltration:** Large-scale data extraction, unusual query patterns, or anomalous access volumes evade detection due to absent behavioral baselines and volume anomaly detection.
- **Lateral movement blindness:** Attackers pivot across resources (storage to compute to database) without triggering alerts because cross-service correlation and threat intelligence feeds are not integrated.
- **SQL injection & application attacks:** Database exploitation attempts via malicious queries or application-layer attacks proceed unmonitored without real-time query analysis and threat pattern matching.
- **Prolonged dwell time:** Attackers maintain persistent access for extended periods (days to months) because reconnaissance, staging, and execution phases generate no alerts—delaying incident response and escalating breach impact.
- **Insider threat opacity:** Malicious or negligent insider activities blend with legitimate traffic patterns absent user behavior analytics (UBA) and anomaly detection specific to privileged access.

Failure to deploy comprehensive threat detection increases mean time to detect (MTTD) from hours to weeks, amplifies breach costs, and enables adversaries to establish deep persistence across your cloud infrastructure.

### MITRE ATT&CK

- **Initial Access (TA0001)**: exploit public-facing application (T1190) leveraging undetected vulnerabilities in web applications or APIs to gain initial foothold.
- **Execution (TA0002)**: command and scripting interpreter (T1059) executing malicious code within compute or serverless resources without triggering behavioral alerts.
- **Persistence (TA0003)**: account manipulation (T1098) modifying service principals or creating backdoor identities undetected due to absent anomaly monitoring.
- **Defense Evasion (TA0005)**: impair defenses (T1562) disabling logging, monitoring agents, or security services to operate in blind spots.
- **Collection (TA0009)**: data from cloud storage (T1530) silently harvesting blob containers or object storage without volume or pattern-based detection.
- **Exfiltration (TA0010)**: exfiltration over web service (T1567) streaming data through legitimate API endpoints at volumes or times that behavioral analytics would flag.
- **Impact (TA0040)**: resource hijacking (T1496) deploying cryptominers or computational abuse undetected by resource consumption anomaly detection.

### LT-1.1: Enable threat detection for cloud services

Deploy native threat detection capabilities across all critical cloud services to identify malicious activities, anomalous behaviors, and known attack patterns through behavioral analytics and threat intelligence. This foundational layer provides the first line of defense against threats targeting compute, storage, database, and key management services. Implement the following steps to establish comprehensive threat detection coverage:

- **Use cloud-native threat detection:** Deploy the threat detection capabilities of your cloud security posture management platform for compute, storage, database, and identity services, providing behavioral analytics and threat intelligence-driven monitoring.
- **Enable comprehensive service coverage:** Activate threat detection for all critical Azure services using [Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/defender-for-cloud-introduction), covering virtual machines, storage accounts, databases, containers, and Key Vault instances.
- **Review detection capabilities:** Familiarize security teams with available detection capabilities using the [Microsoft Defender for Cloud security alerts reference guide](/en-us/azure/defender-for-cloud/alerts-reference) to understand alert types, severity levels, and response requirements.
- **Address detection gaps:** For services without native threat detection capability, collect data plane logs and route to Microsoft Sentinel for custom analytics rules and behavioral detection.
- **Optimize alert quality:** Configure alert filtering and analytics rules to reduce false positives and extract high-quality alerts from log data, tuning detection sensitivity based on workload criticality and risk tolerance.

### LT-1.2: Enable advanced threat detection and analytics

Enhance basic threat detection by centralizing security telemetry, deploying unified extended detection and response (XDR) platforms, and enriching alerts with threat intelligence. This advanced layer enables correlation of threats across multiple domains, custom detection for organization-specific attack patterns, and context-rich alerts that accelerate investigation and response. Build this advanced detection capability through the following steps:

- **Centralize security telemetry:** Aggregate alerts and log data from cloud security platforms, endpoint protection, identity systems, and application services into [Azure Monitor](/en-us/azure/azure-monitor/) or [Microsoft Sentinel](/en-us/azure/sentinel/) for unified analysis and correlation.
- **Deploy unified XDR platform:** Enable [Microsoft Defender XDR](/en-us/microsoft-365/security/defender/microsoft-365-defender) to correlate threat detection across Microsoft 365 Defender (endpoints, email, collaboration), Microsoft Defender for Cloud (Azure infrastructure), and Microsoft Entra ID (identity) with cross-domain incident grouping and automated investigation workflows.
- **Build custom detection rules:** Create [custom analytics rules](/en-us/azure/sentinel/tutorial-detect-threats-custom) matching organization-specific threat patterns, attack indicators, and business logic violations that pre-built detections cannot address.
- **Enrich with threat intelligence:** Integrate [Microsoft Defender Threat Intelligence](/en-us/defender/threat-intelligence/what-is-microsoft-defender-threat-intelligence-defender-ti) to enrich alerts with threat actor attribution, infrastructure reputation, vulnerability exploitation intelligence, and compromised indicator correlation.
- **Leverage threat indicators:** Implement [threat intelligence indicators](/en-us/azure/architecture/example-scenario/data/sentinel-threat-intelligence) in Microsoft Sentinel for automated matching of observables (IP addresses, domains, file hashes, URLs) against known malicious infrastructure and threat actor campaigns.

### Implementation example

A global manufacturing organization enabled comprehensive threat detection across 300+ Azure resources spanning storage accounts, SQL databases, Cosmos DB instances, and IoT production systems to reduce mean time to detect (MTTD) sophisticated attacks.

**Challenge:** Traditional security monitoring relied on isolated service-specific alerts without correlation across storage, databases, identity, and email systems. Security team lacked unified visibility to detect multi-stage attacks spanning phishing campaigns, credential compromise, and data exfiltration. Mean time to detect sophisticated threats exceeded 30 days.

**Solution approach:**

- **Comprehensive cloud threat detection:** Enabled Microsoft Defender for Cloud services across 150+ storage accounts, 40 SQL Database instances, 12 Cosmos DB accounts, and PostgreSQL databases providing behavioral analytics and threat intelligence-driven detection for data plane operations.
- **Unified XDR platform:** Deployed Microsoft Defender XDR correlating threat detection across Microsoft 365 Defender (endpoints, email, collaboration), Microsoft Defender for Cloud (Azure infrastructure), and Microsoft Entra ID (identity) with automated cross-domain incident correlation.
- **Custom analytics rules:** Created Sentinel analytics rules detecting multi-stage attacks including storage access anomalies coinciding with SQL database schema enumeration, Cosmos DB bulk extraction patterns, and credential spray campaigns across services.
- **Threat intelligence enrichment:** Integrated Microsoft Defender Threat Intelligence to enrich alerts with threat actor attribution, known attack infrastructure, and vulnerability exploitation context.

**Outcome:** Defender XDR detected and contained a phishing-to-exfiltration attack chain shortly after deployment, with Threat Intelligence identifying infrastructure matching known APT targeting manufacturing intellectual property. Automated cross-domain incident correlation enabled security teams to rapidly investigate and respond to multi-stage attacks that previously remained undetected for extended periods.

### Criticality level

Must have.

### Control mapping

- **NIST SP 800-53 Rev.5:** SI-4(1), SI-4(2), SI-4(5), SI-4(12), SI-4(23), AU-6(1), AU-6(3)
- **PCI-DSS v4:** 10.6.1, 10.6.2, 10.6.3, 10.8.1, 11.5.1
- **CIS Controls v8.1:** 8.11, 13.1, 13.2
- **NIST CSF v2.0:** DE.CM-1, DE.CM-4, DE.CM-7
- **ISO 27001:2022:** A.8.16, A.5.24
- **SOC 2:** CC7.2, CC7.3

## LT-2: Enable threat detection for identity and access management

*Azure Policy:* See [Azure built-in policy definitions: LT-2](mcsb-v2-controls-policy-mapping#lt-2).

### Security principle

Monitor authentication and authorization events to detect compromised credentials, anomalous sign-in patterns, and account abuse. Identify behavioral anomalies including excessive authentication failures, impossible travel, deprecated account usage, and unauthorized privilege escalations.

### Risk to mitigate

Identity-based attacks remain the primary initial access vector for cloud breaches, yet many organizations lack behavioral monitoring to detect credential abuse and anomalous access patterns. Without identity-focused threat detection:

- **Credential compromise blindness:** Stolen, leaked, or brute-forced credentials are used for extended periods (weeks to months) without detection because sign-in anomalies and risk scoring are absent.
- **Impossible travel undetected:** Successful authentications from geographically distant locations within impossible timeframes indicate credential sharing or compromise, but proceed unmonitored without baseline analysis.
- **Deprecated account exploitation:** Orphaned accounts, former employees, or unused service principals provide persistence footholds that attackers leverage to avoid user behavior scrutiny.
- **Privilege escalation silence:** Attackers add themselves to administrative roles, create new privileged identities, or modify group memberships without triggering audit alerts or anomaly detection.
- **Password spray success:** Low-and-slow password guessing attacks avoid account lockout thresholds and evade detection absent aggregated authentication failure analytics across the tenant.
- **MFA bypass techniques:** Adversaries exploit legacy authentication protocols, session replay, or MFA fatigue attacks that succeed because risky sign-in behaviors aren't flagged or blocked.
- **Insider threat opacity:** Malicious insiders with legitimate credentials exfiltrate data or abuse privileged access while blending with normal activity patterns absent user behavior analytics (UBA).

Failure to monitor identity and access anomalies enables attackers to operate using valid credentials, bypassing network and endpoint controls while maintaining low detection profiles.

### MITRE ATT&CK

- **Initial Access (TA0001)**: valid accounts (T1078) leveraging compromised credentials to gain initial entry appearing as legitimate authentication.
- **Credential Access (TA0006)**: brute force (T1110) conducting password spray or credential stuffing attacks against user and service accounts.
- **Credential Access (TA0006)**: unsecured credentials (T1552) harvesting leaked credentials from public breach databases or dark web sources.
- **Persistence (TA0003)**: account manipulation (T1098) creating backdoor accounts, adding to privileged groups, or modifying authentication methods.
- **Privilege Escalation (TA0004)**: valid accounts (T1078.004) abusing cloud accounts to escalate permissions or assume higher-privileged roles.
- **Defense Evasion (TA0005)**: use alternate authentication material (T1550) leveraging tokens, cookies, or session artifacts to bypass MFA requirements.
- **Lateral Movement (TA0008)**: use alternate authentication material (T1550.001) passing tokens or session credentials to access additional cloud resources.

### LT-2.1: Enable Microsoft Entra ID threat detection and monitoring

Establish comprehensive visibility into identity and authentication activities by enabling audit logging and sign-in monitoring for all identity resources. This foundational telemetry enables detection of suspicious authentication patterns, unauthorized changes to identity configuration, and potential account compromise indicators. Configure the following monitoring capabilities:

- **Enable comprehensive audit logging:** Activate [Microsoft Entra audit logs](/en-us/entra/identity/monitoring-health/concept-audit-logs) to provide complete traceability for all changes made to identity resources including user and group management, role assignments, application registrations, and policy modifications.
- **Monitor authentication activities:** Track sign-in reports to capture all authentication events for managed applications and user accounts, establishing baselines for normal access patterns and identifying anomalies.
- **Detect risky sign-in patterns:** Enable monitoring of risky sign-ins to flag authentication attempts from suspicious sources, impossible travel scenarios, unfamiliar locations, or leaked credential usage indicating potential account compromise.
- **Identify compromised accounts:** Monitor users flagged for risk to detect accounts showing multiple risk indicators requiring immediate investigation and remediation through automated or manual review workflows.
- **Integrate with SIEM platforms:** Route Microsoft Entra ID logs to [Azure Monitor](/en-us/azure/azure-monitor/), [Microsoft Sentinel](/en-us/azure/sentinel/), or third-party SIEM platforms for advanced correlation, long-term retention, and cross-domain threat detection analytics.

### LT-2.2: Implement identity protection and risk-based controls

Enhance identity monitoring with advanced risk detection, adaptive access controls, and AI-powered investigation capabilities. This advanced layer applies machine learning to detect sophisticated identity attacks, automates risk-based authentication enforcement, and extends protection to hybrid environments bridging cloud and on-premises infrastructure. Implement these advanced capabilities:

- **Deploy identity risk detection:** Enable [Microsoft Entra ID Protection](/en-us/entra/id-protection/overview-identity-protection) to detect and remediate identity risks including leaked credentials, sign-ins from anonymous IP addresses, malware-linked sources, and password spray attacks using machine learning and threat intelligence.
- **Implement risk-based access controls:** Configure Identity Protection policies to enforce adaptive authentication requirements through Microsoft Entra Conditional Access, requiring MFA for medium-risk sign-ins and blocking high-risk authentication attempts until remediation.
- **Monitor cloud infrastructure identity threats:** Enable [Microsoft Defender for Cloud workload protection](/en-us/azure/defender-for-cloud/defender-for-cloud-introduction) to detect suspicious identity activities including deprecated account usage, excessive failed authentication attempts, and anomalous service principal behaviors.

**Extend to hybrid environments:** For organizations with on-premises Active Directory, deploy [Microsoft Defender for Identity](/en-us/defender-for-identity/what-is) to monitor domain controllers, detect advanced threats, identify compromised identities, and investigate malicious insider actions spanning hybrid infrastructure.

**Accelerate investigations with AI:** Leverage [Microsoft Security Copilot](/en-us/security-copilot/microsoft-security-copilot) to reduce investigation time through natural language queries, automated threat analysis, guided remediation workflows, and AI-powered correlation of identity signals across Microsoft Defender XDR, Sentinel, and Entra ID Protection.

### Implementation example

A financial services organization with 8,000 employees implemented comprehensive identity threat detection to combat credential-based attacks targeting cloud banking applications and customer data repositories.

**Challenge:** Traditional authentication monitoring lacked behavioral analytics to detect credential-based attacks including impossible travel, password spray campaigns, and dormant account exploitation. Security team relied on manual log reviews discovering compromises only after fraud incidents or customer complaints. Mean time to detect identity-based attacks exceeded 30 days.

**Solution approach:**

- **Identity risk detection and protection:** Deployed Microsoft Entra ID Protection with risk-based Conditional Access policies blocking high-risk sign-ins, requiring MFA for medium-risk authentication attempts, and automatically forcing password resets for leaked credential detection.
- **Advanced SIEM analytics:** Created Sentinel analytics rules detecting impossible travel patterns, password spray attacks (50+ failures across 10+ accounts from single source), privilege escalation outside change windows, and dormant account reactivation.
- **Hybrid environment monitoring:** Deployed Defender for Identity on 12 on-premises domain controllers to monitor Active Directory signals and correlate with cloud authentication patterns for complete visibility.
- **AI-powered investigation:** Integrated Microsoft Security Copilot enabling natural language incident queries, automated threat context enrichment, guided remediation workflows, and cross-domain correlation between identity compromise and resource access.

**Outcome:** Identity Protection flagged compromised accounts shortly after deployment, Sentinel detected and contained credential stuffing attacks within minutes, and Security Copilot enabled security teams to rapidly investigate identity-based threats using natural language queries. The organization achieved substantially faster detection and response to identity-based attacks that previously remained undetected for extended periods.

### Criticality level

Must have.

### Control mapping

- **NIST SP 800-53 Rev.5:** AU-2(1), AU-6(1), AU-6(3), IA-4(4), SI-4(1), SI-4(12)
- **PCI-DSS v4:** 8.2.8, 10.2.1, 10.2.2, 10.6.1
- **CIS Controls v8.1:** 6.2, 8.5, 8.11
- **NIST CSF v2.0:** DE.CM-1, PR.AC-4, PR.IP-8
- **ISO 27001:2022:** A.5.16, A.8.15, A.8.16
- **SOC 2:** CC6.1, CC7.2, CC7.3

## LT-3: Enable logging for security investigation

*Azure Policy:* See [Azure built-in policy definitions: LT-3](mcsb-v2-controls-policy-mapping#lt-3).

### Security principle

Enable audit logging across data plane operations, control plane activities, and identity events to support incident investigation, forensic analysis, and compliance validation. Comprehensive logging provides the evidence trail required to reconstruct security incidents and determine breach scope.

### Risk to mitigate

Comprehensive audit logging across all cloud tiers provides the forensic foundation for incident investigation, breach reconstruction, and compliance validation. Without systematic logging of resource, activity, and identity events:

- **Forensic blind spots:** Incident responders cannot determine what was accessed, modified, or deleted during a breach because resource-level data plane operations (key vault access, database queries, storage reads) are not logged.
- **Management plane opacity:** Infrastructure changes (role assignments, firewall rule modifications, resource deletions) proceed without audit trails, preventing attribution of malicious or negligent administrative actions.
- **Impossible attribution:** Security teams cannot identify which identity performed suspicious actions, from what IP address, at what time, or using which authentication method absent comprehensive Microsoft Entra ID logs.
- **Lateral movement invisibility:** Attackers pivot across resources (VM to storage to database) without leaving investigatable breadcrumbs because cross-service activity correlation lacks audit data.
- **Compliance failure:** Regulatory frameworks (PCI-DSS, HIPAA, SOC 2) mandate detailed audit trails for all data access and administrative actions—absent logging creates demonstrable compliance gaps and audit findings.
- **Extended dwell time:** Without comprehensive logs, security teams discover breaches only after external notification (customer complaints, regulatory disclosure) rather than through internal monitoring—increasing average dwell time from days to months.
- **Root cause ambiguity:** Post-incident reviews cannot determine initial access vector, privilege escalation path, or lateral movement sequence without complete audit trails spanning identity, network, and data planes.

Inadequate logging transforms every security incident into a prolonged, high-cost investigation with incomplete forensic evidence and uncertain scope.

### MITRE ATT&CK

- **Defense Evasion (TA0005)**: impair defenses (T1562.008) disabling or modifying logging configurations to operate in monitoring blind spots.
- **Defense Evasion (TA0005)**: indicator removal (T1070) deleting or manipulating logs to remove evidence of malicious activity.
- **Discovery (TA0007)**: cloud infrastructure discovery (T1580) enumerating resources, permissions, and configurations to map the environment.
- **Collection (TA0009)**: data from cloud storage (T1530) accessing sensitive data without data plane logging to track reads, downloads, or transfers.
- **Exfiltration (TA0010)**: exfiltration over web service (T1567) extracting data through cloud APIs where transaction logging is disabled or incomplete.

### LT-3.1: Enable infrastructure and identity logging

Establish the foundational audit trail by capturing all management plane operations and identity events across your cloud environment. This layer provides visibility into who is making changes to infrastructure, when those changes occur, and how identities are being used—essential for detecting unauthorized modifications, privilege abuse, and compliance violations. Enable these core logging capabilities:

- **Enable activity logs for management plane operations:** Activate [Azure Activity Logs](/en-us/azure/azure-monitor/platform/platform-logs-overview) for all subscriptions to capture management plane operations including resource creation, modification, deletion (PUT, POST, DELETE operations), role assignments, policy changes, and administrative actions.
- **Centralize activity log collection:** Configure diagnostic settings at the management group or subscription level to route Activity Logs to centralized Log Analytics workspace for long-term retention, correlation analysis, and compliance reporting.
- **Enforce consistent logging coverage:** Deploy [Azure Policy](/en-us/azure/azure-policy/) to enforce diagnostic settings across all subscriptions ensuring consistent Activity Log collection and preventing configuration drift as new subscriptions are created.
- **Capture authentication events:** Enable [Microsoft Entra sign-in logs](/en-us/entra/identity/monitoring-health/concept-sign-ins) to capture all user and service principal authentication events including interactive sign-ins, non-interactive sign-ins, service principal sign-ins, and managed identity authentications.
- **Track identity changes:** Enable [Microsoft Entra audit logs](/en-us/entra/identity/monitoring-health/concept-audit-logs) to track all changes made to Microsoft Entra ID including user/group management, role assignments, application registrations, conditional access policy modifications, and administrative unit changes.
- **Extend identity log retention:** Configure Microsoft Entra diagnostic settings to route sign-in and audit logs to Log Analytics workspace or Event Hub for extended retention beyond the default 30-day Microsoft Entra admin center retention period.
- **Monitor hybrid identity infrastructure:** For hybrid environments, integrate [Microsoft Entra Connect Health](/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect) logs to monitor synchronization events, authentication failures, and on-premises Active Directory integration health.
- **Correlate with network events:** Enable network infrastructure logs as covered in LT-4 (NSG flow logs, Azure Firewall logs, VPN Gateway diagnostics, Application Gateway logs) to provide network context for security investigations correlating identity and control plane events with network traffic patterns.

### LT-3.2: Enable platform and data service logging

Extend audit coverage to data plane operations where sensitive business data resides and is accessed. Platform service logs capture the "what was accessed" and "by whom" details essential for investigating data breaches, insider threats, and compliance violations—covering storage, databases, secrets management, containers, and NoSQL platforms. Configure the following data plane logging:

- **Enable resource-level data plane logs:** Activate [Azure resource logs](/en-us/azure/azure-monitor/platform/platform-logs-overview) for data plane operations performed within Azure services including read, write, and delete operations on data and configurations across all platform services.
- **Log storage operations:** Enable [Azure Storage diagnostic logs](/en-us/azure/storage/common/storage-analytics-logging) to capture all blob, file, queue, and table storage operations including StorageRead, StorageWrite, StorageDelete events with caller identity, source IP, and operation latency for forensic investigations.
- **Audit database activities:** Configure [Azure SQL Database auditing](/en-us/azure/azure-sql/database/auditing-overview) to log all database queries, schema changes, permission grants, authentication attempts, and administrative operations—route audit logs to Log Analytics workspace or storage account for compliance and security monitoring.
- **Monitor secrets access:** Enable [Azure Key Vault diagnostic logs](/en-us/azure/key-vault/general/logging) to capture all key, secret, and certificate access operations including retrieval, rotation, deletion, and permission changes with full audit context for sensitive asset tracking.
- **Track NoSQL operations:** Configure [Azure Cosmos DB diagnostic logs](/en-us/azure/cosmos-db/monitor-cosmos-db) to capture data plane operations, query performance, partition key access patterns, and throttling events for security and performance investigations.
- **Cover additional data platforms:** Enable diagnostic logging for other data services including Azure Data Lake Storage, Azure Synapse Analytics, Azure Database for PostgreSQL/MySQL, and Azure Cache for Redis capturing data access and administrative operations.

0- **Log Kubernetes control plane:** Enable [Azure Kubernetes Service (AKS) diagnostics](/en-us/azure/aks/monitor-aks) to capture control plane logs including kube-apiserver (all API requests), kube-audit (security audit trail), kube-controller-manager, kube-scheduler, and cluster-autoscaler logs.

- **Monitor container runtime:** Configure [Container Insights](/en-us/azure/azure-monitor/containers/container-insights-overview) to collect container-level metrics, logs, and performance data from AKS clusters, Azure Container Instances, and Azure Arc-enabled Kubernetes clusters including pod lifecycle events and resource utilization.
- **Track container images:** Enable [Azure Container Registry diagnostics](/en-us/azure/container-registry/monitor-service) to log image push/pull operations, repository access, authentication events, webhook invocations, and vulnerability scan results.
- **Automate platform logging enablement:** Use [Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/defender-for-cloud-introduction) to automatically enable and configure resource logs for supported Azure services across subscriptions reducing manual configuration overhead.
- **Enforce consistent coverage:** Deploy [Azure Policy](/en-us/azure/azure-policy/) to enforce diagnostic settings for data services ensuring consistent log collection, preventing configuration drift, and remediating non-compliant resources automatically.

### LT-3.3: Enable application and workload logging

Complete your audit coverage by capturing application-layer activities, custom workload operations, and business logic execution. Application logs provide the deepest visibility into how users interact with your systems, what business data they access, and which application-layer attacks are attempted—essential for detecting insider threats, application abuse, and sophisticated attacks that bypass infrastructure controls. Implement comprehensive application logging:

- **Log web application activities:** Enable [Azure App Service diagnostics](/en-us/azure/app-service/troubleshoot-diagnostic-logs) to capture application logs, web server logs (IIS/HTTP.sys logs), detailed error messages, failed request tracing, and deployment logs for web applications and APIs.
- **Monitor API gateway operations:** Configure [Azure API Management diagnostics](/en-us/azure/api-management/api-management-howto-use-azure-monitor) to log API requests, responses, authentication failures, rate limit violations, policy execution details, backend service errors, and subscription management events.
- **Track serverless function execution:** Enable [Azure Functions monitoring](/en-us/azure/azure-functions/functions-monitoring) with Application Insights integration to capture function executions, dependencies, exceptions, performance metrics, and custom security events including authorization decisions and sensitive operation audits.
- **Log business process workflows:** For Azure Logic Apps, enable diagnostics to log workflow runs, trigger events, action results, and integration failures supporting business process security investigations.
- **Deploy VM monitoring agents:** Deploy [Azure Monitor Agent](/en-us/azure/azure-monitor/agents/azure-monitor-agent-overview) to Windows and Linux virtual machines to collect Security Event Logs, Syslog, performance counters, and custom log files.
- **Collect Windows security events:** Configure Windows Event Log collection for security-relevant events including authentication attempts (Event ID 4624, 4625), privilege escalation (4672, 4673), account management (4720, 4726, 4738), and audit policy changes (4719).
- **Gather Linux system logs:** Configure Linux Syslog collection for authentication logs (/var/log/auth.log, /var/log/secure), system logs (/var/log/syslog, /var/log/messages), and application-specific security logs.
- **Monitor endpoint protection:** Enable [antimalware monitoring](/en-us/azure/security/fundamentals/antimalware) for Windows virtual machines to log malware detection events, scan results, signature updates, and policy violations.
- **Implement structured logging:** Implement structured application logging with security context including user identity, source IP address, request ID, operation type, data classification labels, authorization decisions, and business transaction identifiers to support correlation and forensic analysis.
- **Enable APM telemetry:** Enable [Application Insights](/en-us/azure/azure-monitor/app/app-insights-overview) or equivalent application performance monitoring (APM) solutions to collect telemetry, exceptions, custom security events, distributed tracing for microservices, and dependency tracking.
- **Log application security events:** Configure application-layer security event logging including authentication attempts, authorization failures, input validation failures, privilege escalations, sensitive data access, and business logic security violations.
- **Monitor web application attacks:** For web applications and APIs, log HTTP security headers, content security policy violations, CORS policy enforcement, and session management events to detect application-layer attacks.
- **Capture Layer 7 attack attempts:** Enable logging for API gateways and web application firewalls to capture Layer 7 attacks including SQL injection attempts, cross-site scripting (XSS), remote code execution attempts, local file inclusion, XML external entity (XXE) attacks, and business logic abuse patterns.
- **Track API abuse:** Configure logging for rate limiting enforcement, authentication failures, bot detection, and API abuse patterns supporting threat detection and incident response.

### Implementation example

A healthcare SaaS provider enabled comprehensive three-tier logging (infrastructure/identity, platform/data services, application/workload) to meet HIPAA audit requirements and support security investigations for electronic health record (EHR) systems serving 200+ hospital customers.

**Challenge:** Fragmented logging across isolated services prevented correlation of multi-stage attacks. Security team lacked complete audit trails for HIPAA compliance and could not reconstruct incident timelines spanning infrastructure changes, data access, and application abuse. Mean time to investigate incidents exceeded 2 weeks due to manual log aggregation across 120+ services.

**Solution approach:**

- **Infrastructure and identity logging:** Configured centralized Activity Logs and Microsoft Entra ID logs (sign-ins, audit) at management group level covering 5 subscriptions, capturing 1.5M daily authentication events and 50K management operations with 2-year retention for compliance.
- **Platform and data service logging:** Enabled diagnostic logs for 120+ storage accounts, 12 SQL databases, 15 Key Vaults, Cosmos DB instances, and AKS clusters (kube-audit, Container Insights) capturing data plane operations, query performance, and container security events generating 2M+ daily audit events.
- **Application and workload logging:** Deployed Azure Monitor Agent to 150 VMs, enabled App Service diagnostics for 8 web applications, configured API Management logging for 3 healthcare integration APIs, and implemented Application Insights for distributed tracing with structured security context logging.
- **Centralized correlation:** Deployed Microsoft Sentinel analytics rules correlating events across all three tiers with tiered retention policies (2 years HIPAA-regulated, 1 year operational, 90 days performance) and Azure RBAC access controls.

**Outcome:** Cross-tier log correlation enabled rapid detection of sophisticated multi-stage attacks spanning role assignments, Key Vault access, and storage exfiltration. The organization achieved complete HIPAA audit trail compliance and substantially reduced incident investigation time through centralized log analysis across infrastructure, platform, and application layers.

### Criticality level

Must have.

### Control mapping

- **NIST SP 800-53 Rev.5:** AU-2(1), AU-3(1), AU-6(1), AU-6(3), AU-12(1), SI-4(2)
- **PCI-DSS v4:** 10.2.1, 10.2.2, 10.3.1, 10.3.2, 10.3.3
- **CIS Controls v8.1:** 8.2, 8.3, 8.5, 8.12
- **NIST CSF v2.0:** DE.AE-3, DE.CM-1, DE.CM-6, PR.PT-1
- **ISO 27001:2022:** A.8.15, A.8.16, A.8.17
- **SOC 2:** CC4.1, CC7.2, CC7.3

## LT-4: Enable network logging for security investigation

*Azure Policy:* See [Azure built-in policy definitions: LT-4](mcsb-v2-controls-policy-mapping#lt-4).

### Security principle

Enable network traffic logging including flow logs, firewall decision logs, web application firewall events, and DNS queries to support incident investigation and threat detection. Network logs provide forensic evidence for lateral movement, command-and-control communications, data exfiltration, and policy violations.

### Risk to mitigate

Network traffic logs provide critical forensic evidence for investigating lateral movement, data exfiltration, command-and-control communications, and application-layer attacks. Without comprehensive network logging:

- **Lateral movement blindness:** Attackers pivot across subnets, between VMs, or from compute to data services without leaving network flow evidence—preventing identification of east-west traffic anomalies.
- **Exfiltration path opacity:** Large-scale data transfers to external destinations, unusual egress patterns, or DNS tunneling proceed undetected absent flow logs and firewall traffic analysis.
- **Application-layer attacks invisible:** SQL injection attempts, web shell uploads, API abuse, or protocol manipulation bypass detection when WAF logs, application gateway logs, and Layer 7 inspection are disabled.
- **C2 communications undetected:** Command-and-control beaconing, callback patterns, or tunneled protocols evade detection without DNS query logs and network connection baselines.
- **Policy violation invisibility:** Traffic that violates network segmentation, accesses unauthorized ports/protocols, or bypasses firewall rules proceeds unmonitored, eroding zero-trust boundaries.
- **Compliance gaps:** Regulatory standards (PCI-DSS 10.8, NIST AU-12) mandate network activity logging and monitoring—absent logs create audit findings and certification risks.
- **Incident reconstruction failure:** Post-breach forensics cannot determine attacker origin IP, lateral movement paths, or data exfiltration routes without comprehensive network flow and firewall decision logs.

### MITRE ATT&CK

- **Command & Control (TA0011)**: application layer protocol (T1071) using HTTP/HTTPS or other standard protocols to blend C2 traffic with legitimate communications.
- **Command & Control (TA0011)**: DNS (T1071.004) leveraging DNS queries for C2 channels or data exfiltration tunnels.
- **Lateral Movement (TA0008)**: remote services (T1021) moving between systems using RDP, SSH, or cloud management protocols.
- **Exfiltration (TA0010)**: exfiltration over C2 channel (T1041) streaming stolen data through established command-and-control connections.
- **Exfiltration (TA0010)**: exfiltration over alternative protocol (T1048) using non-standard ports or protocols to evade egress monitoring.
- **Defense Evasion (TA0005)**: protocol tunneling (T1572) encapsulating malicious traffic within legitimate protocols (DNS, HTTPS) to bypass inspection.

### LT-4.1: Enable network security logging and monitoring

Capture comprehensive network traffic telemetry to detect lateral movement, data exfiltration, command-and-control communications, and application-layer attacks. Network logs provide the evidence trail for how attackers move between systems, what external destinations they contact, and which attack techniques they employ—essential for investigating sophisticated multi-stage breaches. Enable the following network logging capabilities:

- **Capture network flow logs:** Enable [network security group (NSG) flow logs](/en-us/azure/network-watcher/network-watcher-nsg-flow-logging-portal) to capture information about IP traffic flowing through NSGs including source/destination IPs, ports, protocols, and allow/deny decisions for lateral movement detection.
- **Monitor firewall activities:** Enable [Azure Firewall logs and metrics](/en-us/azure/firewall/logs-and-metrics) to monitor firewall activity, rules processing, threat intelligence hits, and DNS proxy logs for centralized egress monitoring and threat detection.
- **Log application-layer attacks:** Enable Web Application Firewall (WAF) logs to capture application-layer attack attempts including SQL injection, cross-site scripting, and OWASP Top 10 violations with request details and blocking decisions.
- **Collect DNS query data:** Collect [DNS query logs](/en-us/azure/azure-monitor/insights/dns-analytics) to assist in correlating network data and detecting DNS-based attacks including tunneling, DGA domains, and command-and-control communications.
- **Deploy comprehensive monitoring:** Use [Azure networking monitoring solutions](/en-us/azure/azure-monitor/insights/azure-networking-analytics) in Azure Monitor for comprehensive network visibility and centralized log correlation.
- **Enable traffic analytics:** Send flow logs to Azure Monitor Log Analytics workspace and use Traffic Analytics to provide insights into network traffic patterns, security threats, bandwidth consumption, and policy violations.

### Implementation example

**Challenge:** A global e-commerce platform needed to detect lateral movement, data exfiltration, and application-layer attacks across multi-region infrastructure protecting payment processing and customer data systems.

**Solution approach:** Enabled comprehensive network logging by deploying NSG flow logs with Traffic Analytics across 200+ network security groups, configured Azure Firewall and WAF diagnostic logs at centralized egress points and application gateways, implemented DNS analytics for C2 detection, and integrated all network logs with SIEM for correlation with identity and resource activity signals.

**Outcome:** Traffic Analytics identified policy violations (exposed management ports), WAF logs detected and blocked SQL injection campaigns, and DNS analytics flagged DGA patterns enabling rapid VM isolation. Network logging enabled detection of lateral movement patterns and data exfiltration attempts that would have remained invisible without comprehensive flow and firewall log analysis.

### Criticality level

Must have.

### Control mapping

- **NIST SP 800-53 Rev.5:** AU-2(1), AU-3(1), AU-6(1), AU-12(1), SI-4(2), SI-4(4), SI-4(5), SI-4(12)
- **PCI-DSS v4:** 10.2.1, 10.2.2, 10.3.1, 10.3.2, 11.4.1, 11.4.2
- **CIS Controls v8.1:** 8.2, 8.5, 8.6, 8.11, 13.6
- **NIST CSF v2.0:** DE.AE-3, DE.CM-1, DE.CM-4, DE.CM-6, DE.CM-7
- **ISO 27001:2022:** A.8.15, A.8.16
- **SOC 2:** CC7.2

## LT-5: Centralize security log management and analysis

*Azure Policy:* See [Azure built-in policy definitions: LT-5](mcsb-v2-controls-policy-mapping#lt-5).

### Security principle

Centralize security logs from all cloud services, identity systems, and network infrastructure into a unified platform for correlation and analysis. Centralized aggregation enables detection of multi-stage attacks spanning multiple services that isolated log sources cannot reveal.

### Risk to mitigate

Distributed logs stored across disparate services and regions prevent correlation of multi-stage attacks and delay incident detection. Without centralized log aggregation and SIEM capabilities:

- **Multi-stage attack invisibility:** Sophisticated kill chains spanning identity (Microsoft Entra ID), network (NSG flows), and data (storage access) remain undetected because isolated log silos prevent cross-service correlation and timeline reconstruction.
- **Alert fatigue and noise:** Security teams drowning in uncorrelated alerts from dozens of individual services miss critical patterns—high-priority incidents buried in thousands of false positives lacking context and prioritization.
- **Delayed detection:** Manual log aggregation and analysis extends mean time to detect (MTTD) from minutes to days—attackers completing full attack cycles (reconnaissance → execution → exfiltration) before defenders correlate evidence.
- **Incomplete threat hunting:** Security analysts cannot perform proactive threat hunting queries spanning multiple services, time ranges, and attack indicators when logs remain scattered across service-specific interfaces.
- **Compliance audit failures:** Regulatory requirements mandate centralized security monitoring and reporting—distributed logs create demonstrable gaps in security operations maturity and audit readiness.
- **Inefficient incident response:** IR teams waste critical hours manually pivoting between Azure portal, Log Analytics, service-specific logs, and third-party tools instead of unified investigation workflows.
- **Lost retention and governance:** Inconsistent retention policies across services result in critical forensic evidence expiring before investigations complete, and lack of centralized access controls expose sensitive logs to unauthorized viewing.

Absent centralized SIEM/SOAR, organizations operate reactively with fragmented visibility, prolonged response times, and inability to detect coordinated attacks.

### MITRE ATT&CK

- **Defense Evasion (TA0005)**: impair defenses (T1562) exploiting log fragmentation to avoid correlation-based detection across service boundaries.
- **Discovery (TA0007)**: cloud infrastructure discovery (T1580) systematically enumerating resources across multiple services—patterns visible only through centralized analysis.
- **Lateral Movement (TA0008)**: use alternate authentication material (T1550) pivoting across services using tokens or credentials—movement traceable only via cross-service log correlation.
- **Collection (TA0009)**: data staged (T1074.002) aggregating data from multiple sources before exfiltration—staging patterns detectable through multi-service anomaly analysis.
- **Exfiltration (TA0010)**: automated exfiltration (T1020) using distributed extraction across multiple services to avoid individual service volume thresholds—detectable only through aggregated analysis.

### LT-5.1: Implement centralized log aggregation

Transform fragmented logs scattered across services into unified visibility by routing all security telemetry to a central platform. Log aggregation provides the foundation for cross-service correlation, enabling detection of attack patterns that span infrastructure boundaries—from initial compromise through lateral movement to data exfiltration. Establish centralized log collection:

- **Aggregate logs centrally:** Integrate [Azure activity logs into a centralized Log Analytics workspace](/en-us/azure/azure-monitor/platform/diagnostic-settings) along with resource diagnostic logs from all services to enable cross-resource correlation and unified investigation workflows.
- **Query aggregated logs:** Use [Azure Monitor](/en-us/azure/azure-monitor/) with KQL queries to perform analytics on aggregated logs from Azure services, endpoint devices, network resources, and other security systems for pattern detection and investigation.
- **Configure alerting:** Create alert rules using the logs aggregated from multiple sources to detect security threats and operational issues through correlation logic spanning multiple log sources.
- **Establish data governance:** Define data ownership, implement role-based access controls to logs, specify storage locations for compliance requirements, and set retention policies balancing investigation needs with cost and regulatory obligations.

### LT-5.2: Deploy SIEM and SOAR capabilities

Elevate log aggregation into proactive security operations by deploying security information and event management (SIEM) with automated response capabilities. SIEM transforms raw logs into actionable intelligence through correlation rules, threat analytics, and automated incident workflows—enabling security teams to detect and respond to threats at machine speed rather than manual investigation pace. Build your SIEM/SOAR platform:

- **Deploy SIEM platform:** [Onboard Microsoft Sentinel](/en-us/azure/sentinel/quickstart-onboard) to provide security information event management (SIEM) and security orchestration automated response (SOAR) capabilities for centralized security analysis and incident response.
- **Connect data sources:** Connect data sources to Microsoft Sentinel including Azure services, Microsoft 365, third-party security solutions, and on-premises systems to establish comprehensive security visibility.
- **Configure analytics rules:** Create detection rules in Sentinel to identify threats and automatically create incidents based on correlated security events spanning multiple log sources and time periods.
- **Automate response actions:** Implement automated response playbooks using Logic Apps to orchestrate incident response actions including containment, notification, and remediation workflows.
- **Enable monitoring dashboards:** Deploy Sentinel workbooks and dashboards for security monitoring, threat hunting, compliance reporting, and executive-level security posture visibility.
- **Integrate AI-powered analysis:** Enable [Microsoft Security Copilot integration with Sentinel](/en-us/azure/sentinel/sentinel-security-copilot) to provide AI-powered incident investigation, threat hunting, and guided response recommendations using natural language queries across centralized security logs.

### Implementation example

**Challenge:** A multinational insurance company needed unified threat detection and investigation capabilities across 12 Azure subscriptions, 500+ resources, and 4 geographic regions processing policyholder personal information and claims data.

**Solution approach:** Deployed centralized Log Analytics workspace with management group-level diagnostic settings routing all Azure activity logs, identity telemetry, and critical resource logs (Storage, SQL, Key Vault, Firewall). Enabled Microsoft Sentinel SIEM with data connectors for Defender for Cloud, Entra ID Protection, Microsoft 365 Defender, and Defender Threat Intelligence. Configured analytics rules for insurance-specific threats (mass claims export, privileged access anomalies, multi-stage attacks), automated response playbooks for containment workflows, and integrated Security Copilot for natural language investigation capabilities. Established compliance workbooks mapping HIPAA, PCI-DSS, and SOC 2 requirements to Sentinel telemetry.

**Outcome:** Sentinel detected credential stuffing campaigns via cross-subscription correlation and identified lateral movement across geographic regions within minutes. Security Copilot enabled tier-1 analysts to conduct sophisticated investigations using natural language queries without requiring advanced query language expertise. Centralized SIEM substantially reduced mean time to detect and investigate security incidents across the global infrastructure.

### Criticality level

Must have.

### Control mapping

- **NIST SP 800-53 Rev.5:** AU-2(1), AU-3(1), AU-6(1), AU-6(3), AU-6(5), AU-7(1), AU-12(1), SI-4(1), SI-4(2), SI-4(5), SI-4(12)
- **PCI-DSS v4:** 10.4.1, 10.4.2, 10.4.3, 10.7.1, 10.7.2, 10.7.3
- **CIS Controls v8.1:** 8.9, 8.11, 13.1, 13.3, 13.4, 17.1
- **NIST CSF v2.0:** DE.AE-2, DE.AE-3, DE.CM-1, DE.CM-4, DE.CM-6, DE.CM-7, RS.AN-1
- **ISO 27001:2022:** A.8.15, A.8.16, A.5.25
- **SOC 2:** CC7.2, CC7.3

## LT-6: Configure log storage retention

*Azure Policy:* See [Azure built-in policy definitions: LT-6](mcsb-v2-controls-policy-mapping#lt-6).

### Security principle

Configure log retention periods aligned with regulatory requirements, compliance mandates, and investigation timelines. Balance forensic evidence preservation requirements against storage costs through tiered retention strategies.

### Risk to mitigate

Insufficient or inconsistent log retention policies destroy forensic evidence before investigations complete and create compliance gaps. Without disciplined retention aligned with regulatory and operational requirements:

- **Evidence expiration:** Critical forensic data (authentication logs, access patterns, network flows) expires before security teams discover breaches—average dwell time of 200+ days means logs must persist long enough to investigate historical compromise.
- **Compliance violations:** Regulatory mandates (PCI-DSS 10.7: 1 year, GDPR: varies by jurisdiction, HIPAA: 6 years) require specific retention periods—inadequate retention creates audit findings, certification failures, and regulatory penalties.
- **Incomplete incident reconstruction:** Historical correlation of indicators across extended breach timelines becomes impossible when logs expire prematurely—preventing full kill chain analysis and root cause determination.
- **Legal discovery gaps:** Litigation, regulatory investigations, and internal audits require production of historical security logs—missing logs create legal exposure and inability to defend organizational practices.
- **Pattern analysis blindness:** Machine learning models and behavioral baselines require historical training data—short retention prevents detection of slow-burn attacks, seasonal patterns, or long-term trend analysis.
- **Cost overruns:** Lack of retention tiering strategy (hot vs. cold storage) leads to expensive Log Analytics retention for long-term archival needs better served by Azure Storage—inflating operational costs unnecessarily.
- **Retention policy drift:** Inconsistent retention across services (90 days for Activity Logs, 30 days for resource logs, indefinite for some services) creates investigative blind spots and unpredictable forensic coverage.

Inadequate retention transforms long-running breaches into uninvestigatable incidents while creating regulatory and legal exposure.

### MITRE ATT&CK

- **Defense Evasion (TA0005)**: indicator removal (T1070) attackers leveraging short retention windows to ensure evidence expires naturally without requiring active log deletion.
- **Persistence (TA0003)**: account manipulation (T1098) establishing long-term backdoor access with confidence that initial compromise evidence will age out before detection.

### LT-6.1: Implement log retention strategy

Balance forensic preservation needs with storage costs by implementing tiered retention strategies aligned to regulatory mandates and investigation timelines. Different log types require different retention periods—hot storage for active investigations, warm storage for recent history, and cold archival for long-term compliance—optimizing both investigative capability and operational costs. Configure the following retention strategy:

- **Route logs to appropriate storage:** Create diagnostic settings to route Azure Activity Logs and other resource logs to appropriate storage locations based on retention requirements, compliance mandates, and investigation timelines balancing hot vs. cold storage costs.
- **Configure short-to-medium term retention:** Use [Azure Monitor Log Analytics workspace](/en-us/azure/azure-monitor/platform/manage-cost-storage#change-the-data-retention-period) for log retention up to 1-2 years for active investigation, threat hunting, and operational analytics with KQL query capabilities.
- **Implement long-term archival storage:** Use Azure Storage, Data Explorer, or Data Lake for [long-term and archival storage](/en-us/azure/storage/common/storage-monitor-storage-account#configure-logging) beyond 1-2 years to meet compliance requirements (PCI-DSS, SEC 17a-4, HIPAA) with significant cost reduction through cold/archive tiers.
- **Forward logs externally:** Use Azure Event Hubs to forward logs to external SIEM, data lake, or third-party security systems outside Azure when required for multi-cloud visibility or legacy integrations.
- **Configure storage account retention:** Configure [retention policies for Azure Storage account logs](/en-us/azure/storage/common/storage-monitor-storage-account#configure-logging) based on compliance requirements, implementing lifecycle management for automatic tier transitions and deletion.
- **Plan Sentinel log retention:** Implement long-term storage strategy for Microsoft Sentinel logs since Sentinel uses Log Analytics workspace as its backend, requiring explicit archival configuration for extended retention beyond workspace limits.
- **Archive security alerts:** Configure [continuous export for Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/continuous-export) alerts and recommendations to meet retention requirements since Defender for Cloud data has limited retention in the native portal.

### Implementation example

**Challenge:** A regulated financial services organization needed to meet multiple retention requirements (PCI-DSS: 1 year, SEC 17a-4: 7 years) while managing 80 TB of annual security log data cost-effectively.

**Solution approach:** Implemented tiered log retention strategy by configuring Log Analytics workspace with 1-year default retention and table-level overrides (identity logs: 2 years, network flows: 90 days), exporting all logs to Azure Storage accounts with lifecycle management policies (hot→cool at 90 days, cool→archive at 1 year), and configuring immutable storage (WORM) on compliance-critical accounts. Deployed Azure Policy enforcing diagnostic settings and retention configuration consistency, created Log Analytics query packs for automated compliance reporting, and established legal hold process for forensic data preservation during active incidents.

**Outcome:** Achieved complete audit trail compliance for PCI-DSS and SEC 17a-4 requirements while substantially reducing log storage costs through tiered storage strategy. Successfully investigated historical security incidents using archived logs beyond previous retention capabilities, and streamlined quarterly compliance audits through automated evidence collection and retention verification queries.

### Criticality level

Should have.

### Control mapping

- **NIST SP 800-53 Rev.5:** AU-11(1), SI-12
- **PCI-DSS v4:** 10.5.1, 10.7.1, 10.7.2, 10.7.3
- **CIS Controls v8.1:** 8.3, 8.10
- **NIST CSF v2.0:** PR.PT-1, DE.CM-1
- **ISO 27001:2022:** A.8.15
- **SOC 2:** CC7.2

## LT-7: Use approved time synchronization sources

### Security principle

Synchronize all systems to authoritative time sources to maintain accurate timestamps across security logs. Consistent time synchronization enables reliable log correlation, incident timeline reconstruction, and forensic analysis.

### Risk to mitigate

Accurate and synchronized time across all systems is fundamental to log correlation, forensic analysis, and incident timeline reconstruction. Without consistent time synchronization:

- **Forensic timeline corruption:** Incident reconstruction becomes impossible when logs from different sources show conflicting timestamps—investigators cannot determine attack sequence or correlate events across systems (VM logs showing attack at 10:00 AM, firewall logs showing same event at 9:45 AM).
- **SIEM correlation failure:** Security analytics and correlation rules fail when time drift causes events to arrive out of order—missed detections as rule logic expects chronological event sequences.
- **Authentication bypass opportunities:** Time-based authentication mechanisms (Kerberos tickets, JWT tokens, OTP codes) become exploitable when clock skew enables replay attacks or extends token validity windows.
- **Compliance audit failures:** Regulatory frameworks (PCI-DSS 10.4, SOC 2, HIPAA) mandate accurate time synchronization for audit trail integrity—time drift creates audit findings and questions evidence reliability.
- **False positive/negative alerts:** Anomaly detection and behavioral analytics generate incorrect alerts when time drift causes normal activities to appear outside expected time windows or suspicious patterns to appear benign.
- **Certificate validation errors:** SSL/TLS certificate validity checks fail or succeed incorrectly when system clocks drift outside certificate NotBefore/NotAfter windows—causing either service disruptions or security bypass.
- **Log retention errors:** Retention policies based on timestamp evaluation (delete logs older than 365 days) execute incorrectly with time drift—either deleting evidence prematurely or retaining logs beyond policy limits.

Time synchronization failures undermine the evidentiary integrity of all security logging and monitoring, rendering forensic analysis inconclusive and unreliable.

### MITRE ATT&CK

- **Defense Evasion (TA0005)**: indicator removal (T1070) manipulating timestamps to hide malicious activity within legitimate time windows or make evidence appear outside investigation scope.

### LT-7.1: Configure secure time synchronization

Ensure accurate and consistent timestamps across all systems to enable reliable log correlation and incident timeline reconstruction. Time synchronization is foundational to forensic integrity—even small clock drift can corrupt investigation timelines, cause SIEM correlation failures, and create compliance audit findings. Configure all systems to use trusted time sources and monitor for drift continuously. Implement these time synchronization practices:

- **Configure Windows time sync:** Use Microsoft default NTP servers for [time synchronization on Azure Windows compute resources](/en-us/azure/virtual-machines/windows/time-sync) leveraging Azure host time sources through virtualization integration services unless specific requirements dictate otherwise.
- **Configure Linux time sync:** Configure [time synchronization for Azure Linux compute resources](/en-us/azure/virtual-machines/linux/time-sync) using chrony or ntpd with Azure-provided NTP sources or appropriate external NTP servers.
- **Secure custom NTP servers:** If deploying custom network time protocol (NTP) servers, [secure the UDP service port 123](https://support.microsoft.com/help/4558520/how-to-disable-inbound-udp-for-azure-services) and implement access controls restricting time service queries to authorized clients only.
- **Validate timestamp formats:** Verify that all logs generated by Azure resources include timestamps with time zone information (preferably UTC) by default to enable unambiguous timeline reconstruction across global deployments.
- **Monitor time drift:** Implement continuous monitoring of time drift across systems and configure alerts for significant synchronization issues (&gt;5 seconds) that could impact log correlation, forensic analysis, and time-based authentication mechanisms.

### Implementation example

**Challenge:** A global retail organization needed forensic timeline integrity across hybrid infrastructure (on-premises point-of-sale systems, Azure cloud POS backend, payment processing) spanning 2,500 stores for PCI-DSS compliance and fraud investigation.

**Solution approach:** Configured comprehensive time synchronization by verifying Azure PaaS services' automatic NTP sync, configuring Azure VMs (Windows/Linux) to use Azure host time sources, and implementing Azure Monitor alerts for time drift &gt;5 seconds. Deployed Log Analytics queries detecting timestamp anomalies across correlated log sources and automated remediation runbooks forcing time resync on affected VMs. Established quarterly time synchronization audits validating NTP configuration and timestamp consistency across application, identity, and network logs.

**Outcome:** Achieved compliance with PCI-DSS time synchronization requirements and successfully correlated fraud investigations across hybrid log sources with consistent timestamp accuracy enabling precise incident reconstruction. Automated time drift monitoring and remediation eliminated false positive security alerts caused by out-of-order events and ensured forensic timeline integrity across globally distributed infrastructure.

### Criticality level

Should have.

### Control mapping

- **NIST SP 800-53 Rev.5:** AU-8(1), AU-8(2)
- **PCI-DSS v4:** 10.6.1, 10.6.2, 10.6.3
- **CIS Controls v8.1:** 8.4
- **NIST CSF v2.0:** DE.CM-1, PR.PT-1
- **ISO 27001:2022:** A.8.15
- **SOC 2:** CC7.2
