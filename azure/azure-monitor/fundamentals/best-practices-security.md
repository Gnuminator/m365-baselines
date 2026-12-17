---
source: https://learn.microsoft.com/azure/azure-monitor/fundamentals/best-practices-security
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "wP6gRO1ubqvtRT1iqUVvFUfn+18="
last_modified: Mon, 14 Dec 2026 18:32:31 GMT
learn_updated_at: 2026-08-09T12:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/best-practices-security
sha256: 9b53fab2d5c7e32791580603cf3d0dd45a4bd57cee2f1b8cf3df40ce9d2c83c6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Secure your Azure Monitor deployment - Azure Monitor

This article provides instructions for deploying Azure Monitor securely and explains how Microsoft secures Azure Monitor.

## Log ingestion and storage

#### Grant access to data in the workspace based on need

1. Configure [protected tables](../logs/manage-access#protected-tables-preview) to restrict access to sensitive data in specific tables. Protected tables use a deny-by-default model, which blocks standard and custom read roles from accessing that table's data until you grant explicit access. **Instructions**: [Configure protected tables in Azure Monitor Logs](../logs/protected-tables-configure).
2. Set the workspace access control mode to *Use resource or workspace permissions* to allow resource owners to use [resource-context](../logs/manage-access#access-mode) to access their data without being granted explicit access to the workspace. This simplifies your workspace configuration and helps to ensure users only have access to the data they need. **Instructions**: [Manage access to Log Analytics workspaces](../logs/manage-access#access-mode)
3. Assign the appropriate built-in role to grant workspace permissions to administrators at the subscription, resource group, or workspace level depending on their scope of responsibilities. **Instructions**: [Manage access to Log Analytics workspaces](../logs/manage-access#azure-rbac)
4. Apply table-level RBAC for users who require access to a set of tables across multiple resources. Users with table permissions have access to all the data in the table regardless of their resource permissions. **Instructions**: [Manage access to Log Analytics workspaces](../logs/manage-access#set-table-level-read-access)

#### Secure Logs data in transit

If you use agents, connectors, or the Logs APIs to [query](../logs/log-query-overview) or [send](../logs/logs-ingestion-api-overview) data to your workspace, use Transport Layer Security (TLS) 1.2 or higher to ensure the security of your data in transit. Older versions of TLS and Secure Sockets Layer (SSL) have vulnerabilities and, while they might still work to allow backwards compatibility, they are **not recommended**, and the industry has quickly moved to abandon support for these older protocols.

The [PCI Security Standards Council](https://www.pcisecuritystandards.org/) set a [deadline of June 30, 2018](https://www.pcisecuritystandards.org/pdfs/PCI_SSC_Migrating_from_SSL_and_Early_TLS_Resource_Guide.pdf) to disable older versions of TLS/SSL and upgrade to more secure protocols. Once Azure drops legacy support, clients that don't completely communicate over TLS 1.2 or higher won't be able to send or query data to Azure Monitor Logs.

Don't explicitly configure your agents, data connectors or API applications to *only* use TLS 1.2 unless necessary. Allowing them to automatically detect, negotiate, and take advantage of future security standards is recommended. Otherwise, you might miss the added security of the newer standards and possibly experience problems if TLS 1.2 is ever deprecated in favor of those newer standards.

Important

In alignment with the [Azure wide legacy TLS retirement](https://azure.microsoft.com/updates?id=update-retirement-tls1-0-tls1-1-versions-azure-services), TLS 1.0/1.1 protocol will be completely blocked for Azure Monitor Logs according to the dates in the following table. To provide best-in-class encryption, Azure Monitor Logs already uses TLS 1.2/1.3 as the encryption mechanisms of choice.

| Enforcement date | Query API endpoints | TLS protocol version |
| --- | --- | --- |
| **1 July 2025** | [Logs Query API endpoints](azure-monitor-network-access#logs-query-api-endpoints) | TLS 1.2 or higher |
| **1 March 2026** | [Logs Ingestion API endpoints](azure-monitor-network-access#logs-ingestion-api-endpoints) | TLS 1.2 or higher |

##### Recommended action

To avoid potential service disruptions, confirm that your resources interacting with the Logs API endpoints have no dependencies on TLS 1.0 or 1.1 protocols and fully support TLS 1.2.

# [General](#tab/vm-recommendations)
For general questions around the legacy TLS problem or how to test supported cipher suites, see [Solving TLS problems](/en-us/security/engineering/solving-tls1-problem) and [Azure Resource Manager TLS Support](/en-us/azure/azure-resource-manager/management/tls-support).

# [Identify VMs that lack TLS 1.2+](#tab/vms-os)
List VMs with operating systems that lack TLS 1.2 support:

1. Use an Azure Resource Graph query to audit the operating system versions of your VMs.
2. From the Azure portal, go to **Resource Manager** and select **Resource graph explorer**. The following query finds all VMs in the given scope that have an operating system that doesn't support TLS 1.2. This query only lists the OS version for VMs that are started.

```

Resources
| where type =~ 'microsoft.compute/virtualmachines'
| extend vmName   = properties.osProfile.computerName
| extend osOffer  = properties.storageProfile.imageReference.offer
| extend osSku    = properties.storageProfile.imageReference.sku
| extend osName   = properties.extended.instanceView.osName
| extend osVersion= properties.extended.instanceView.osVersion
// Match common legacy OS names with one clause
| where osName has_any (
    'Windows XP',
    'Windows Vista',
    'Windows Server 2003',
    'CentOS 5',
    'Red Hat Enterprise Linux 5',
    'Ubuntu 10.04',
    'Ubuntu 12.04'
)
or (osName has 'Windows Server 2008' and osVersion !contains 'R2')  // special case
| project name, resourceGroup, location, vmName, osOffer, osSku, osName, osVersion, sku
```

1. Prioritize updating these VMs to an OS version that supports TLS 1.2, or migrate the workload to a VM that does.

For general questions around the legacy TLS problem or how to test supported cipher suites, see [Solving TLS problems](/en-us/security/engineering/solving-tls1-problem) and [Azure Resource Manager TLS Support](/en-us/azure/azure-resource-manager/management/tls-support).

# [Identify VMs that might support TSL 1.2+](#tab/vms-verified)
List VMs that support TLS 1.2 but should be verified:

1. Use an Azure Resource Graph query to audit the operating system versions of your VMs.
2. From the Azure portal, go to **Resource Manager** and select **Resource graph explorer**. The following query finds all VMs in the given scope that have an [operating system that supports TLS 1.2](/en-us/security/engineering/solving-tls1-problem#supported-versions-of-tls-in-windows). Some of these operating systems don't support TLS 1.2 by default, or might have TLS 1.2 disabled. This query only lists the OS version for VMs that are started.

```

Resources
| where type =~ 'microsoft.compute/virtualmachines'
| extend vmName    = properties.osProfile.computerName
| extend osOffer   = properties.storageProfile.imageReference.offer
| extend osSku     = properties.storageProfile.imageReference.sku
| extend osName    = properties.extended.instanceView.osName
| extend osVersion = properties.extended.instanceView.osVersion
// Combine all OS names into one clause
| where osName has_any (
    // Windows OS supporting TLS 1.2+
    'Windows 7',
    'Windows 8',
    'Windows 10',
    'Windows 11',
    'Windows Server 2008 R2',
    'Windows Server 2012',
    'Windows Server 2016',
    'Windows Server 2019',
    'Windows Server 2022',
    // Linux OS supporting TLS 1.2+
    'CentOS 6',
    'CentOS 7',
    'Red Hat Enterprise Linux 6',
    'Red Hat Enterprise Linux 7',
    'Ubuntu 14.04',
    'Ubuntu 16.04',
    'Ubuntu 18.04',
    'Ubuntu 20.04'
)
| project name, resourceGroup, location, vmName, osOffer, osSku, osName, osVersion, sku
```

1. Disable TLS 1.0 and 1.1 and enable TLS 1.2. For more information, see [Configure TLS 1.2 for the agent](/en-us/previous-versions/azure/azure-monitor/agents/agent-windows#configure-agent-to-use-tls-12).

Practically any Windows version older than the latest releases still has TLS 1.0 or 1.1 available. Windows 7 and later can enable TLS 1.2, but they do not automatically disable TLS 1.0 and 1.1. Only upcoming Windows releases plan to turn these off by default. Identify systems with no ability to support TLS 1.2 and systems that require an update or registry change to support TLS 1.2.

In Linux, TLS protocol support is provided by libraries (like OpenSSL, NSS, GnuTLS) shipped with the OS. ManyLinux releases earlier than 2018-2020 support TLS 1.0 and 1.1 and leave them enabled by default. Newer releases have started to disable legacy TLS by default.

For general questions around the legacy TLS problem or how to test supported cipher suites, see [Solving TLS problems](/en-us/security/engineering/solving-tls1-problem) and [Azure Resource Manager TLS Support](/en-us/azure/azure-resource-manager/management/tls-support).

---

#### Set up log query auditing

1. Configure log query auditing to record the details of each query that's run in a workspace. **Instructions**: [Audit queries in Azure Monitor Logs](../logs/query-audit)
2. Treat the log query audit data as security data and secure access to the [LAQueryLogs](/en-us/azure/azure-monitor/reference/tables/laquerylogs) table appropriately. **Instructions**: Configure access to data in the workspace based on need.
3. If you separate your operational and security data, send the audit logs for each workspace to the local workspace, or consolidate in a dedicated security workspace. **Instructions**: Configure access to data in the workspace based on need.
4. Use Log Analytics workspace insights to review log query audit data periodically. **Instructions**: [Log Analytics workspace insights](../logs/log-analytics-workspace-insights-overview).
5. Create log search alert rules to notify you if unauthorized users are attempting to run queries. **Instructions**: [Log search alert rules](../alerts/alerts-create-log-alert-rule).

#### Ensure immutability of audit data

Azure Monitor is an append-only data platform, but it includes provisions to delete data for compliance purposes. To secure your audit data:

1. Set a lock on your Log Analytics workspace to block all activities that could delete data, including purge, table delete, and table- or workspace-level data retention changes. However, keep in mind that this lock can be removed. **Instructions**: [Lock your resources to protect your infrastructure](/en-us/azure/azure-resource-manager/management/lock-resources)
2. If you need a fully tamper-proof solution, we recommend you export your data to an [immutable storage solution](/en-us/azure/storage/blobs/immutable-storage-overview):

    1. Determine the specific data types that should be exported. Not all log types have the same relevance for compliance, auditing, or security.
    2. Use [data export](../logs/logs-data-export) to send data to an Azure storage account. **Instructions**: [Log Analytics workspace data export in Azure Monitor](../logs/logs-data-export)
    3. Set immutability policies to protect against data tampering. **Instructions**: [Configure immutability policies for blob versions](/en-us/azure/storage/blobs/immutable-policy-configure-version-scope)

#### Filter or obfuscate sensitive data in your workspace

If your log data includes [sensitive information](../logs/personal-data-mgmt):

1. Filter records that shouldn't be collected using the configuration for the particular data source.
2. Use a transformation if only particular columns in the data should be removed or obfuscated. **Instructions**: [Transformations in Azure Monitor](../essentials/data-collection-transformations)
3. If you have standards that require the original data to be unmodified, use the 'h' literal in KQL queries to obfuscate query results displayed in workbooks. **Instructions**: [Obfuscated string literals](/en-us/azure/data-explorer/kusto/query/scalar-data-types/string#obfuscated-string-literals)

#### Purge sensitive data that was collected accidentally

1. Check periodically for private data that might accidentally be collected in your workspace.
2. Use [data purge](../logs/personal-data-mgmt#export-delete-or-purge-personal-data) to remove unwanted data. Note that data in tables with the [Auxiliary plan](../logs/data-platform-logs#table-plans) can't currently be purged. **Instructions**: [Managing personal data in Azure Monitor Logs and Application Insights](../logs/personal-data-mgmt#export-delete-or-purge-personal-data)

#### Link your workspace to a dedicated cluster for enhanced security

Azure Monitor encrypts all data at rest and saved queries using Microsoft-managed keys (MMK). If you collect enough data for a [dedicated cluster](../logs/logs-dedicated-clusters), link your workspace to a dedicated cluster for enhanced security features, including:

- [Customer-managed keys](../logs/customer-managed-keys) for greater flexibility and key lifecycle control. If you use Microsoft Sentinel, then make sure that you're familiar with the considerations at [Set up Microsoft Sentinel customer-managed key](/en-us/azure/sentinel/customer-managed-keys#considerations).
- [Customer Lockbox for Microsoft Azure](/en-us/azure/security/fundamentals/customer-lockbox-overview) to review and approve or reject customer data access requests. Customer Lockbox is used when a Microsoft engineer needs to access customer data, whether in response to a customer-initiated support ticket or a problem identified by Microsoft. Lockbox can't currently be applied to tables with the [Auxiliary plan](../logs/data-platform-logs#table-plans).

**Instructions**: [Create and manage a dedicated cluster in Azure Monitor Logs](../logs/logs-dedicated-clusters)

#### Block workspace access from public networks using Azure private link

Microsoft secures connections to public endpoints with end-to-end encryption. If you require a private endpoint, use [Azure private link](../logs/private-link-security) to allow resources to connect to your Log Analytics workspace through authorized private networks. You can also use Private link to force workspace data ingestion through ExpressRoute or a VPN.

**Instructions**: [Design your Azure Private Link setup](../logs/private-link-design)

### Application Insights TLS ingestion

Application Insights requires a minimum TLS version to ingest telemetry securely. The following requirements describe the supported versions and the deprecation timeline.

#### Supported TLS configurations

Application Insights uses Transport Layer Security (TLS) 1.2 and 1.3. In addition, the following Cipher suites and Elliptical curves are also supported within each version.

| Version | Cipher suites | Elliptical curves |
| --- | --- | --- |
| TLS 1.2 | • TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_GCM\_SHA384 • TLS\_ECDHE\_ECDSA\_WITH\_AES\_128\_GCM\_SHA256 • TLS\_ECDHE\_RSA\_WITH\_AES\_256\_GCM\_SHA384 • TLS\_ECDHE\_RSA\_WITH\_AES\_128\_GCM\_SHA256 • TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_CBC\_SHA384 • TLS\_ECDHE\_ECDSA\_WITH\_AES\_128\_CBC\_SHA256 • TLS\_ECDHE\_RSA\_WITH\_AES\_256\_CBC\_SHA384 • TLS\_ECDHE\_RSA\_WITH\_AES\_128\_CBC\_SHA256 | • NistP384 • NistP256 |
| TLS 1.3 | • TLS\_AES\_256\_GCM\_SHA384 • TLS\_AES\_128\_GCM\_SHA256 | • NistP384 • NistP256 |

#### Deprecating Transport Layer Security (TLS) configurations

Important

To improve security, Azure blocks the following TLS configurations for Application Insights on May 1, 2025. This change is part of the [Azure-wide legacy TLS retirement](https://azure.microsoft.com/updates/azure-support-tls-will-end-by-31-october-2024-2/):

- Legacy TLS 1.2 and TLS 1.3 cipher suites
- Legacy TLS elliptical curves

#### TLS 1.2 and TLS 1.3

| Version | Cipher suites | Elliptical curves |
| --- | --- | --- |
| TLS 1.2 | \* TLS\_ECDHE\_ECDSA\_WITH\_AES\_256\_CBC\_SHA \* TLS\_ECDHE\_ECDSA\_WITH\_AES\_128\_CBC\_SHA \* TLS\_ECDHE\_RSA\_WITH\_AES\_256\_CBC\_SHA \* TLS\_ECDHE\_RSA\_WITH\_AES\_128\_CBC\_SHA \* TLS\_RSA\_WITH\_AES\_256\_GCM\_SHA384 \* TLS\_RSA\_WITH\_AES\_128\_GCM\_SHA256 \* TLS\_RSA\_WITH\_AES\_256\_CBC\_SHA256 \* TLS\_RSA\_WITH\_AES\_128\_CBC\_SHA256 \* TLS\_RSA\_WITH\_AES\_256\_CBC\_SHA \* TLS\_RSA\_WITH\_AES\_128\_CBC\_SHA | \* curve25519 |
| TLS 1.3 |  | \* curve25519 |

For more information, see [TLS support in Application Insights FAQ](../app/application-insights-faq#tls-support).

## Alert rule and action group security

Alert rules and action groups control how Azure Monitor detects issues and notifies responders. The following practices help you secure these components.

#### Control log search alert rule permissions using managed identities

A common challenge for developers is the management of secrets, credentials, certificates, and keys used to secure communication between services. Managed identities eliminate the need for developers to manage these credentials. Setting a managed identity for your log search alert rules gives you control and visibility into the exact permissions of your alert rule. At any time, you can view your rule's query permissions and add or remove permissions directly from its managed identity.

Using a managed identity is required if your rule's query is accessing Azure Data Explorer (ADX) or Azure Resource Graph (ARG).

**Instructions**: [Create or edit a log search alert rule](../alerts/alerts-create-log-alert-rule#configure-alert-rule-details).

#### Assign the Monitoring Reader role to all users who don't need configuration privileges

Enhance security by giving users the least privileges required for their role.

**Instructions**: [Roles, permissions, and security in Azure Monitor](roles-permissions-security).

#### Use secure webhook actions where possible

If your alert rule contains an action group that uses webhook actions, prefer using secure webhook actions for stronger authentication.

**Instructions**: [Configure authentication for Secure webhook](../alerts/action-groups#configure-authentication-for-secure-webhook).

#### Use customer managed keys if you need your own encryption key to protect data and saved queries in your workspaces

Azure Monitor encrypts all data and saved queries at rest using Microsoft-managed keys (MMK). If you require your own encryption key and collect enough data for a dedicated cluster, use customer-managed keys for greater flexibility and key lifecycle control.

**Instructions**: [Customer-managed keys](../logs/customer-managed-keys).

If you use Microsoft Sentinel, see[Set up Microsoft Sentinel customer-managed key](/en-us/azure/sentinel/customer-managed-keys).

## Virtual machine monitoring

Monitoring virtual machines relies on agents and data collection that require secure configuration. The following practices help you protect these components.

#### Implement security monitoring of VMs using Azure security services

While Azure Monitor can collect security events from your VMs, it isn't intended to be used for security monitoring. Azure includes multiple services such as [Microsoft Defender for Cloud](/en-us/azure/defender-for-cloud/) and [Microsoft Sentinel](/en-us/azure/sentinel/) that together provide a complete security monitoring solution. See [Security monitoring](../vm/monitor-virtual-machine#security-monitoring) for a comparison of these services.

#### Connect VMs to Azure Monitor through a private endpoint using Azure private link

Microsoft secures connections to public endpoints with end-to-end encryption. If you require a private endpoint, use [Azure private link](../logs/private-link-security) to allow resources to connect to your Log Analytics workspace through authorized private networks. You can also use Private link to force workspace data ingestion through ExpressRoute or a VPN.

**Instructions**: [Design your Azure Private Link setup](../logs/private-link-design)

## Container monitoring

Container monitoring collects telemetry from Kubernetes clusters and the workloads that run on them. The following practices help you secure this data.

#### Connect clusters to Container insights by using managed identity authentication

[Managed identity authentication](../containers/container-insights-authentication) is the default authentication method for new clusters. If you're using legacy authentication, migrate to managed identity to remove the certificate-based local authentication.

**Instructions**: [Migrate to managed identity authentication](../containers/container-insights-authentication)

#### Send data from clusters to Azure Monitor through a private endpoint by using Azure private link

Azure managed service for Prometheus stores its data in an Azure Monitor workspace, which uses a public endpoint by default. Microsoft secures connections to public endpoints with end-to-end encryption. If you require a private endpoint, use [Azure private link](../logs/private-link-security) to allow your cluster to connect to the workspace through authorized private networks. You can also use private link to force workspace data ingestion through ExpressRoute or a VPN.

**Instructions**: See [Enable private link for Kubernetes monitoring in Azure Monitor](../containers/kubernetes-monitoring-private-link) for details on configuring your cluster for private link. See [Use private endpoints for Managed Prometheus and Azure Monitor workspace](../metrics/azure-monitor-workspace-private-endpoint) for details on querying your data by using private link.

#### Monitor network traffic to and from clusters by using traffic analytics

[Traffic analytics](/en-us/azure/network-watcher/traffic-analytics) analyzes Azure Network Watcher NSG flow logs to provide insights into traffic flow in your Azure cloud. Use this tool to ensure there's no data exfiltration for your cluster and to detect whether any unnecessary public IPs are exposed.

#### Enable network observability

[Network observability add-on for AKS](https://techcommunity.microsoft.com/t5/azure-observability-blog/comprehensive-network-observability-for-aks-through-azure/ba-p/3825852) provides observability across multiple layers of the Kubernetes networking stack. Monitor and observe access between services in the cluster (east-west traffic).

**Instructions**: [Set up Container Network Observability for Azure Kubernetes Service (AKS)](/en-us/azure/aks/container-network-observability-how-to)

#### Secure your Log Analytics workspace

Container insights sends data to a Log Analytics workspace. Make sure to secure log ingestion and storage in your Log Analytics workspace.

**Instructions**: [Log ingestion and storage](best-practices-security#log-ingestion-and-storage).

## How Microsoft secures Azure Monitor

The instructions in this article build on the [Microsoft security responsibility model](/en-us/azure/security/fundamentals/shared-responsibility). As part of this model of shared responsibility, Microsoft provides these security measures to Azure Monitor customers:

- [Azure infrastructure security](/en-us/azure/security/fundamentals/infrastructure)
- [Azure customer data protection](/en-us/azure/security/fundamentals/protection-customer-data)
- [Encryption of data in transit during data ingestion](/en-us/azure/security/fundamentals/double-encryption#data-in-transit)
- [Encryption of data at rest with Microsoft managed keys](/en-us/azure/security/fundamentals/encryption-atrest#encryption-at-rest-in-microsoft-cloud-services)
- [Microsoft Entra authentication for data plane access](/en-us/azure/azure-monitor/app/azure-ad-authentication)
- [Authentication of Azure Monitor Agent and Application Insights using managed identities](/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Privileged access to data plane actions using Role-Based Access Control (Azure RBAC)](/en-us/azure/role-based-access-control/overview)
- [Compliance with industry standards and regulations](/en-us/azure/compliance/offerings)

## Azure security guidance and best practices

Azure Monitor secure deployment instructions are based on and consistent with Azure's comprehensive cloud security guidelines and best practices, which include:

- [Cloud Adoption Framework](/en-us/azure/cloud-adoption-framework/secure/overview), which provides security guidance for teams that manage the technology infrastructure.
- [Azure Well-Architected Framework](/en-us/azure/architecture/framework/), which provides architectural best practices for building secure applications.
- [Microsoft cloud security benchmark (MCSB)](/en-us/security/benchmark/azure/overview), which describes the available security features and recommended optimal configurations.
- [Zero Trust security principles](/en-us/security/zero-trust/zero-trust-overview), which provides guidance for security teams to implement technical capabilities to support a Zero Trust modernization initiative.
