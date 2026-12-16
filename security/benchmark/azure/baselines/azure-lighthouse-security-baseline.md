---
source: https://learn.microsoft.com/security/benchmark/azure/baselines/azure-lighthouse-security-baseline
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0eJOn+fKJf28bbPQ0uBgTsB8R9g="
last_modified: Sat, 05 Dec 2026 05:19:41 GMT
learn_updated_at: 2026-04-01T21:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/baselines/azure-lighthouse-security-baseline
sha256: 1ede6f4508a3b383b19ce3a2d81ef9ad56e9228d2aa1dc3d35464fb244a98a1a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure security baseline for Azure Lighthouse

Important

This security baseline is based on a previous version of Microsoft Cloud Security Benchmark (v1.0) and may contain outdated guidance. For the latest security guidance, see the [Azure Lighthouse documentation](/en-us/azure/lighthouse/).

This security baseline applies guidance from the [Microsoft cloud security benchmark version 1.0](/en-us/security/benchmark/azure/overview) to Azure Lighthouse. The Microsoft cloud security benchmark provides recommendations on how you can secure your cloud solutions on Azure. The content is grouped by the security controls defined by the Microsoft cloud security benchmark and the related guidance applicable to Azure Lighthouse.

You can monitor this security baseline and its recommendations using Microsoft Defender for Cloud. Azure Policy definitions will be listed in the Regulatory Compliance section of the Microsoft Defender for Cloud portal page.

When a feature has relevant Azure Policy Definitions, they are listed in this baseline to help you measure compliance with the Microsoft cloud security benchmark controls and recommendations. Some recommendations may require a paid Microsoft Defender plan to enable certain security scenarios.

Note

**Features** not applicable to Azure Lighthouse have been excluded. To see how Azure Lighthouse completely maps to the Microsoft cloud security benchmark, see the **[full Azure Lighthouse security baseline mapping file](https://github.com/MicrosoftDocs/SecurityBenchmarks/tree/master/Azure%20Offer%20Security%20Baselines/3.0/azure-lighthouse-azure-security-benchmark-v3-latest-security-baseline.xlsx)**.

## Security profile

The security profile summarizes high-impact behaviors of Azure Lighthouse, which may result in increased security considerations.

| Service Behavior Attribute | Value |
| --- | --- |
| Product Category | MGMT/Governance |
| Customer can access HOST / OS | No Access |
| Service can be deployed into customer's virtual network | False |
| Stores customer content at rest | True |

## Data protection

*For more information, see the [Microsoft cloud security benchmark: Data protection](../mcsb-data-protection).*

### DP-3: Encrypt sensitive data in transit

#### Features

##### Data in Transit Encryption

**Description**: Service supports data in-transit encryption for data plane. [Learn more](/en-us/azure/security/fundamentals/double-encryption#data-in-transit).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | True | Microsoft |

**Feature notes**: Azure Lighthouse leverages Microsoft's default encryption of data in transit.

**Configuration Guidance**: No additional configurations are required as this is enabled on a default deployment.

**Reference**: [Double encryption](/en-us/azure/security/fundamentals/double-encryption)

### DP-4: Enable data at rest encryption by default

#### Features

##### Data at Rest Encryption Using Platform Keys

**Description**: Data at-rest encryption using platform keys is supported, any customer content at rest is encrypted with these Microsoft managed keys. [Learn more](/en-us/azure/security/fundamentals/encryption-atrest#encryption-at-rest-in-microsoft-cloud-services).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | True | Microsoft |

**Feature notes**: Azure Lighthouse leverages Microsoft's default encryption of data at rest.

**Configuration Guidance**: No additional configurations are required as this is enabled on a default deployment.

**Reference**: [Double encryption](/en-us/azure/security/fundamentals/double-encryption)

### DP-5: Use customer-managed key option in data at rest encryption when required

#### Features

##### Data at Rest Encryption Using CMK

**Description**: Data at-rest encryption using customer-managed keys is supported for customer content stored by the service. [Learn more](/en-us/azure/security/fundamentals/encryption-models).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Configuration Guidance**: This feature is not supported to secure this service.

## Asset management

*For more information, see the [Microsoft cloud security benchmark: Asset management](../mcsb-asset-management).*

### AM-2: Use only approved services

#### Features

##### Azure Policy Support

**Description**: Service configurations can be monitored and enforced via Azure Policy. [Learn more](/en-us/azure/governance/policy/tutorials/create-and-manage).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Configuration Guidance**: Use Microsoft Defender for Cloud to configure Azure Policy to audit and enforce configurations of your Azure resources. Use Azure Monitor to create alerts when there is a configuration deviation detected on the resources. Use Azure Policy [deny] and [deploy if not exists] effects to enforce secure configuration across Azure resources.

**Reference**: [Azure Lighthouse built-in policy definitions](/en-us/azure/lighthouse/samples/policy-reference)

## Logging and threat detection

*For more information, see the [Microsoft cloud security benchmark: Logging and threat detection](../mcsb-logging-threat-detection).*

### LT-4: Enable logging for security investigation

#### Features

##### Azure Resource Logs

**Description**: Service produces resource logs that can provide enhanced service-specific metrics and logging. The customer can configure these resource logs and send them to their own data sink like a storage account or log analytics workspace. [Learn more](/en-us/azure/azure-monitor/platform/platform-logs-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: Although Azure Lighthouse does not support resource logs, activity logs are supported.

Customers who have delegated subscriptions for Azure Lighthouse can view Azure Activity log data to see all actions taken. This gives customers full visibility into operations that service providers are performing, along with operations done by users within the customer's own Azure Active Directory (Azure AD) tenant.

**Configuration Guidance**: This feature is not supported to secure this service.
