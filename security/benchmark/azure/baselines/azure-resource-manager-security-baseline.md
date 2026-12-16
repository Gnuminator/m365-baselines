---
source: https://learn.microsoft.com/security/benchmark/azure/baselines/azure-resource-manager-security-baseline
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "piTvggTRvSKMcipR/L+jZs4Q7w8="
last_modified: Sat, 05 Dec 2026 08:21:19 GMT
learn_updated_at: 2026-04-01T21:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/baselines/azure-resource-manager-security-baseline
sha256: 7035f3b8b0bafb3aa3636c335e613b0bdfdaeba673d21b8ae830625717143ebd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure security baseline for Azure Resource Manager

Important

This security baseline is based on a previous version of Microsoft Cloud Security Benchmark (v1.0) and may contain outdated guidance. For the latest security guidance, see the [Azure Resource Manager documentation](/en-us/azure/azure-resource-manager/).

This security baseline applies guidance from the [Microsoft cloud security benchmark version 1.0](/en-us/security/benchmark/azure/overview) to Azure Resource Manager. The Microsoft cloud security benchmark provides recommendations on how you can secure your cloud solutions on Azure. The content is grouped by the security controls defined by the Microsoft cloud security benchmark and the related guidance applicable to Azure Resource Manager.

You can monitor this security baseline and its recommendations using Microsoft Defender for Cloud. Azure Policy definitions will be listed in the Regulatory Compliance section of the Microsoft Defender for Cloud portal page.

When a feature has relevant Azure Policy Definitions, they are listed in this baseline to help you measure compliance with the Microsoft cloud security benchmark controls and recommendations. Some recommendations may require a paid Microsoft Defender plan to enable certain security scenarios.

Note

**Features** not applicable to Azure Resource Manager have been excluded. To see how Azure Resource Manager completely maps to the Microsoft cloud security benchmark, see the **[full Azure Resource Manager security baseline mapping file](https://github.com/MicrosoftDocs/SecurityBenchmarks/tree/master/Azure%20Offer%20Security%20Baselines/3.0/azure-resource-manager-azure-security-benchmark-v3-latest-security-baseline.xlsx)**.

## Security profile

The security profile summarizes high-impact behaviors of Azure Resource Manager, which may result in increased security considerations.

| Service Behavior Attribute | Value |
| --- | --- |
| Product Category | MGMT/Governance |
| Customer can access HOST / OS | No Access |
| Service can be deployed into customer's virtual network | False |
| Stores customer content at rest | False |

## Network security

*For more information, see the [Microsoft cloud security benchmark: Network security](../mcsb-network-security).*

### NS-2: Secure cloud services with network controls

#### Features

##### Azure Private Link

**Description**: Service native IP filtering capability for filtering network traffic (not to be confused with NSG or Azure Firewall). [Learn more](/en-us/azure/private-link/private-link-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Configuration Guidance**: Deploy private endpoints to establish a private access point for managing the resources under the root management group (tenant).

**Note**: Resource Management Private Link resources can be connected to a private endpoint to enable secure, private access for managing Azure resources.

**Reference**: [Create a private link for managing Azure resources](/en-us/azure/azure-resource-manager/management/create-private-link-access-commands)

##### Disable Public Network Access

**Description**: Service supports disabling public network access either through using service-level IP ACL filtering rule (not NSG or Azure Firewall) or using a 'Disable Public Network Access' toggle switch. [Learn more](/en-us/security/benchmark/azure/security-controls-v3-network-security#ns-2-secure-cloud-services-with-network-controls).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: Azure Resource Manager supports private connectivity through Azure private endpoints and the Resource Management Private Links resource. However, the ability to disable public network access is not yet available.

**Configuration Guidance**: This feature is not supported to secure this service.

## Privileged access

*For more information, see the [Microsoft cloud security benchmark: Privileged access](../mcsb-privileged-access).*

### PA-8: Determine access process for cloud provider support

#### Features

##### Customer Lockbox

**Description**: Customer Lockbox can be used for Microsoft support access. [Learn more](/en-us/azure/security/fundamentals/customer-lockbox-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Configuration Guidance**: This feature is not supported to secure this service.

## Data protection

*For more information, see the [Microsoft cloud security benchmark: Data protection](../mcsb-data-protection).*

### DP-3: Encrypt sensitive data in transit

#### Features

##### Data in Transit Encryption

**Description**: Service supports data in-transit encryption for data plane. [Learn more](/en-us/azure/security/fundamentals/double-encryption#data-in-transit).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | True | Microsoft |

**Configuration Guidance**: No additional configurations are required as this is enabled on a default deployment.

**Reference**: [Migrating to TLS 1.2 for Azure Resource Manager](/en-us/azure/azure-resource-manager/management/tls-support)

### DP-4: Enable data at rest encryption by default

#### Features

##### Data at Rest Encryption Using Platform Keys

**Description**: Data at-rest encryption using platform keys is supported, any customer content at rest is encrypted with these Microsoft managed keys. [Learn more](/en-us/azure/security/fundamentals/encryption-atrest#encryption-at-rest-in-microsoft-cloud-services).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | True | Microsoft |

**Configuration Guidance**: No additional configurations are required as this is enabled on a default deployment.

## Asset management

*For more information, see the [Microsoft cloud security benchmark: Asset management](../mcsb-asset-management).*

### AM-2: Use only approved services

#### Features

##### Azure Policy Support

**Description**: Service configurations can be monitored and enforced via Azure Policy. [Learn more](/en-us/azure/governance/policy/tutorials/create-and-manage).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Configuration Guidance**: There is no current Microsoft guidance for this feature configuration. Please review and determine if your organization wants to configure this security feature.

**Reference**: [Azure Policy built-in definitions for Azure Resource Manager](/en-us/azure/azure-resource-manager/management/policy-reference)

## Logging and threat detection

*For more information, see the [Microsoft cloud security benchmark: Logging and threat detection](../mcsb-logging-threat-detection).*

### LT-1: Enable threat detection capabilities

#### Features

##### Microsoft Defender for Service / Product Offering

**Description**: Service has an offering-specific Microsoft Defender solution to monitor and alert on security issues. [Learn more](/en-us/azure/security-center/azure-defender).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Configuration Guidance**: Microsoft Defender for Resource Manager monitors the resource management operations in your organization, whether they're performed through the Azure portal, Azure REST APIs, Azure CLI, or other Azure programmatic clients. Defender for Cloud runs advanced security analytics to detect threats and alerts you about suspicious activity.

**Reference**: [Overview of Microsoft Defender for Resource Manager](/en-us/azure/defender-for-cloud/defender-for-resource-manager-introduction)

#### Microsoft Defender for Cloud monitoring

**Azure Policy built-in definitions - Microsoft.Resources**:

| Name (Azure portal) | Description | Effect(s) | Version (GitHub) |
| --- | --- | --- | --- |
| [Azure Defender for App Service should be enabled](https://portal.azure.com/#blade/Microsoft_Azure_Policy/PolicyDetailBlade/definitionId/%2Fproviders%2FMicrosoft.Authorization%2FpolicyDefinitions%2F2913021d-f2fd-4f3d-b958-22354e2bdbcb) | Azure Defender for App Service leverages the scale of the cloud, and the visibility that Azure has as a cloud provider, to monitor for common web app attacks. | AuditIfNotExists, Disabled | [1.0.3](https://github.com/Azure/azure-policy/blob/master/built-in-policies/policyDefinitions/Security%20Center/ASC_EnableAdvancedThreatProtectionOnAppServices_Audit.json) |

### LT-4: Enable logging for security investigation

#### Features

##### Azure Resource Logs

**Description**: Service produces resource logs that can provide enhanced service-specific metrics and logging. The customer can configure these resource logs and send them to their own data sink like a storage account or log analytics workspace. [Learn more](/en-us/azure/azure-monitor/platform/platform-logs-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Configuration Guidance**: Enable resource logs for Azure Resource Manager. When you create and manage resources in Azure, your requests are orchestrated through Azure's control plane, Azure Resource Manager. With resource logging you can monitor the volume and latency of control plane requests made to Azure. With these metrics, you can observe traffic and latency for control plane requests throughout your subscriptions. For example, you can now figure out when your requests have been throttled or failed by filtering for specific status codes.

**Reference**: [Azure Resource Manager metrics in Azure Monitor](/en-us/azure/azure-resource-manager/management/control-plane-metrics)

## Backup and recovery

*For more information, see the [Microsoft cloud security benchmark: Backup and recovery](../mcsb-backup-recovery).*

### BR-1: Ensure regular automated backups

#### Features

##### Service Native Backup Capability

**Description**: Service supports its own native backup capability (if not using Azure Backup). [Learn more](/en-us/security/benchmark/azure/security-controls-v3-backup-recovery#br-1-ensure-regular-automated-backups).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: Azure Resource Manager template export can't be used to capture data at rest. For resource configurations, we recommend that you create infrastructure from source templates and that when required, you redeploy from that source of truth. Template Export can help bootstrap that process, but it is not robust enough to account for disaster recovery.

**Configuration Guidance**: This feature is not supported to secure this service.
