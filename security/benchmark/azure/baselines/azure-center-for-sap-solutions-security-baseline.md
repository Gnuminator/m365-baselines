---
source: https://learn.microsoft.com/security/benchmark/azure/baselines/azure-center-for-sap-solutions-security-baseline
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yuI7bpXOM7wkMzwsHN0/lckEYc8="
last_modified: Sat, 05 Dec 2026 08:21:11 GMT
learn_updated_at: 2026-04-01T21:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/baselines/azure-center-for-sap-solutions-security-baseline
sha256: 4d1c534354173cf918ea8528ff33f2a14eb8aaf892e8ec8e5c2aa0145e232db6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure security baseline for Azure Center for SAP solutions

Important

This security baseline is based on a previous version of Microsoft Cloud Security Benchmark (v1.0) and may contain outdated guidance. For the latest security guidance, see the [Azure Center for SAP solutions documentation](/en-us/azure/sap/).

This security baseline applies guidance from the [Microsoft cloud security benchmark version 1.0](/en-us/security/benchmark/azure/overview) to Azure Center for SAP solutions. The Microsoft cloud security benchmark provides recommendations on how you can secure your cloud solutions on Azure. The content is grouped by the security controls defined by the Microsoft cloud security benchmark and the related guidance applicable to Azure Center for SAP solutions.

You can monitor this security baseline and its recommendations using Microsoft Defender for Cloud. Azure Policy definitions will be listed in the Regulatory Compliance section of the Microsoft Defender for Cloud portal page.

When a feature has relevant Azure Policy Definitions, they are listed in this baseline to help you measure compliance with the Microsoft cloud security benchmark controls and recommendations. Some recommendations may require a paid Microsoft Defender plan to enable certain security scenarios.

Note

**Features** not applicable to Azure Center for SAP solutions have been excluded. To see how Azure Center for SAP solutions completely maps to the Microsoft cloud security benchmark, see the **[full Azure Center for SAP solutions security baseline mapping file](https://github.com/MicrosoftDocs/SecurityBenchmarks/tree/master/Azure%20Offer%20Security%20Baselines/3.0/azure-center-for-sap-solutions-azure-security-benchmark-v3-latest-security-baseline.xlsx)**.

## Security profile

The security profile summarizes high-impact behaviors of Azure Center for SAP solutions, which may result in increased security considerations.

| Service Behavior Attribute | Value |
| --- | --- |
| Product Category | Compute, Integration, Storage |
| Customer can access HOST / OS | No Access |
| Service can be deployed into customer's virtual network | True |
| Stores customer content at rest | False |

## Network security

*For more information, see the [Microsoft cloud security benchmark: Network security](../mcsb-network-security).*

### NS-1: Establish network segmentation boundaries

#### Features

##### Virtual Network Integration

**Description**: Service supports deployment into customer's private Virtual Network (VNet). [Learn more](/en-us/azure/virtual-network/virtual-network-for-azure-services#services-that-can-be-deployed-into-a-virtual-network).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: The Virtual Instance of SAP Solution (VIS) infrastructure is deployed into the customer's virtual network, either through Azure Center for SAP Solutions or independently of the service.

For more information, please visit: [Prepare network for infrastructure deployment](/en-us/azure/sap/center-sap-solutions/prepare-network#create-network).

**Configuration Guidance**: This feature is not supported to secure this service.

##### Network Security Group Support

**Description**: Service network traffic respects Network Security Groups rule assignment on its subnets. [Learn more](/en-us/azure/virtual-network/network-security-groups-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: The Virtual Instance of SAP Solution (VIS) infrastructure is deployed into the customer's virtual network with networking resources including the network security group. These resources are deployed either through Azure Center for SAP Solutions or independently of the service.

For more information, please visit: [Prepare network for infrastructure deployment](/en-us/azure/sap/center-sap-solutions/prepare-network#create-network).

**Configuration Guidance**: This feature is not supported to secure this service.

### NS-2: Secure cloud services with network controls

#### Features

##### Disable Public Network Access

**Description**: Service supports disabling public network access either through using service-level IP ACL filtering rule (not NSG or Azure Firewall) or using a 'Disable Public Network Access' toggle switch. [Learn more](/en-us/security/benchmark/azure/security-controls-v3-network-security#ns-2-secure-cloud-services-with-network-controls).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Configuration Guidance**: This feature is not supported to secure this service.

## Identity management

*For more information, see the [Microsoft cloud security benchmark: Identity management](../mcsb-identity-management).*

### IM-3: Manage application identities securely and automatically

#### Features

##### Managed Identities

**Description**: Data plane actions support authentication using managed identities. [Learn more](/en-us/azure/active-directory/managed-identities-azure-resources/overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: Though authentication to Azure Center for SAP Solutions using a managed identity is not supported, the service does require a managed identity to deploy the underlying infrastructure used by the service.

For more information, please visit: [Deploy S/4HANA infrastructure with Azure Center for SAP solutions](/en-us/azure/sap/center-sap-solutions/deploy-s4hana#prerequisites).

**Configuration Guidance**: This feature is not supported to secure this service.

### IM-8: Restrict the exposure of credential and secrets

#### Features

##### Service Credential and Secrets Support Integration and Storage in Azure Key Vault

**Description**: Data plane supports native use of Azure Key Vault for credential and secrets store. [Learn more](/en-us/azure/key-vault/secrets/about-secrets).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | True | Microsoft |

**Configuration Guidance**: No additional configurations are required as this is enabled on a default deployment.

**Reference**: [Azure Center for SAP Solutions - Deployment - Prepare network for deployment](/en-us/azure/sap/center-sap-solutions/prepare-network#allowlist-key-vault)

## Asset management

*For more information, see the [Microsoft cloud security benchmark: Asset management](../mcsb-asset-management).*

### AM-2: Use only approved services

#### Features

##### Azure Policy Support

**Description**: Service configurations can be monitored and enforced via Azure Policy. [Learn more](/en-us/azure/governance/policy/tutorials/create-and-manage).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Configuration Guidance**: This feature is not supported to secure this service.

## Logging and threat detection

*For more information, see the [Microsoft cloud security benchmark: Logging and threat detection](../mcsb-logging-threat-detection).*

### LT-1: Enable threat detection capabilities

#### Features

##### Microsoft Defender for Service / Product Offering

**Description**: Service has an offering-specific Microsoft Defender solution to monitor and alert on security issues. [Learn more](/en-us/azure/security-center/azure-defender).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: The underlying infrastructure of the SAP workload consist of compute, storage and network resources on Azure. Underlying resources like VMs and storage accounts support Microsoft Defender for Cloud.

**Configuration Guidance**: This feature is not supported to secure this service.

### LT-4: Enable logging for security investigation

#### Features

##### Azure Resource Logs

**Description**: Service produces resource logs that can provide enhanced service-specific metrics and logging. The customer can configure these resource logs and send them to their own data sink like a storage account or log analytics workspace. [Learn more](/en-us/azure/azure-monitor/platform/platform-logs-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Configuration Guidance**: This feature is not supported to secure this service.

## Backup and recovery

*For more information, see the [Microsoft cloud security benchmark: Backup and recovery](../mcsb-backup-recovery).*

### BR-1: Ensure regular automated backups

#### Features

##### Azure Backup

**Description**: The service can be backed up by the Azure Backup service. [Learn more](/en-us/azure/backup/backup-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| False | Not Applicable | Not Applicable |

**Feature notes**: For VMs deployed from Azure Center for SAP Solution, customers can create backups for their Azure VMs using the Azure Backup service.

**Configuration Guidance**: This feature is not supported to secure this service.
