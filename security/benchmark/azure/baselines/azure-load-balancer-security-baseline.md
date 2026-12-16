---
source: https://learn.microsoft.com/security/benchmark/azure/baselines/azure-load-balancer-security-baseline
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YJpIIowUzyrFbSZvtmOs/mfFJ9I="
last_modified: Sat, 05 Dec 2026 08:21:16 GMT
learn_updated_at: 2026-04-01T21:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/baselines/azure-load-balancer-security-baseline
sha256: 72c407e56b53f5817c201b1721b4ab6a664222090eb83484ac34ab5e7c289a05
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure security baseline for Azure Load Balancer

Important

This security baseline is based on a previous version of Microsoft Cloud Security Benchmark (v1.0). For current security guidance for Azure Load Balancer, see [Secure your Azure Load Balancer](/en-us/azure/load-balancer/secure-load-balancer).

This security baseline applies guidance from the [Microsoft cloud security benchmark version 1.0](/en-us/security/benchmark/azure/overview) to Azure Load Balancer. The Microsoft cloud security benchmark provides recommendations on how you can secure your cloud solutions on Azure. The content is grouped by the security controls defined by the Microsoft cloud security benchmark and the related guidance applicable to Azure Load Balancer.

You can monitor this security baseline and its recommendations using Microsoft Defender for Cloud. Azure Policy definitions will be listed in the Regulatory Compliance section of the Microsoft Defender for Cloud portal page.

When a feature has relevant Azure Policy Definitions, they are listed in this baseline to help you measure compliance with the Microsoft cloud security benchmark controls and recommendations. Some recommendations may require a paid Microsoft Defender plan to enable certain security scenarios.

Note

**Features** not applicable to Azure Load Balancer have been excluded. To see how Azure Load Balancer completely maps to the Microsoft cloud security benchmark, see the **[full Azure Load Balancer security baseline mapping file](https://github.com/MicrosoftDocs/SecurityBenchmarks/tree/master/Azure%20Offer%20Security%20Baselines/3.0/azure-load-balancer-azure-security-benchmark-v3-latest-security-baseline.xlsx)**.

## Security profile

The security profile summarizes high-impact behaviors of Azure Load Balancer, which may result in increased security considerations.

| Service Behavior Attribute | Value |
| --- | --- |
| Product Category | Networking |
| Customer can access HOST / OS | No Access |
| Service can be deployed into customer's virtual network | False |
| Stores customer content at rest | False |

## Network security

*For more information, see the [Microsoft cloud security benchmark: Network security](../mcsb-network-security).*

### NS-1: Establish network segmentation boundaries

#### Features

##### Virtual Network Integration

**Description**: Service supports deployment into customer's private Virtual Network (VNet). [Learn more](/en-us/azure/virtual-network/virtual-network-for-azure-services#services-that-can-be-deployed-into-a-virtual-network).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Feature notes**: While the Azure Load Balancer resource does not directly deploy into a Virtual Network, the Internal SKU can create one or more frontend IP configurations using a target Azure Virtual Network.

**Configuration Guidance**: Azure offers two types of Load Balancer offerings, Standard and Basic. Use internal Azure Load Balancers to only allow traffic to backend resources from within certain virtual networks or peered virtual networks without exposure to the internet. Implement an external Load Balancer with Source Network Address Translation (SNAT) to masquerade the IP addresses of backend resources for protection from direct internet exposure.

**Reference**: [Internal Load Balancer Frontend IP configuration](/en-us/azure/load-balancer/components#frontend-ip-configuration)

##### Network Security Group Support

**Description**: Service network traffic respects Network Security Groups rule assignment on its subnets. [Learn more](/en-us/azure/virtual-network/network-security-groups-overview).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Feature notes**: Users can configure a NSG on their virtual network but not directly on the Load Balancer.

**Configuration Guidance**: Implement network security groups and only allow access to your application's trusted ports and IP address ranges. In cases where there is no network security group assigned to the backend subnet or NIC of the backend virtual machines, traffic will not be allowed to access these resources from the load balancer. Standard Load Balancers provide outbound rules to define outbound NAT with a network security group. Review these outbound rules to tune the behavior of your outbound connections.

The Standard Load Balancer is designed to be secure by default and part of a private and isolated Virtual Network. It is closed to inbound flows unless opened by network security groups to explicitly permit allowed traffic, and to disallow known malicious IP addresses. Unless a network security group on a subnet or NIC of your virtual machine resource exists behind the Load Balancer, traffic is not allowed to reach this resource.

**Note**: Using a Standard Load Balancer is recommended for your production workloads and typically the Basic Load Balancer is only used for testing since the basic type is open to connections from the internet by default and doesn't require network security groups for operation.

**Reference**: [Azure Load Balancer Frontend IP configuration](/en-us/azure/load-balancer/components#frontend-ip-configuration)

#### Microsoft Defender for Cloud monitoring

**Azure Policy built-in definitions - Microsoft.Network**:

| Name (Azure portal) | Description | Effect(s) | Version (GitHub) |
| --- | --- | --- | --- |
| [Subnets should be associated with a Network Security Group](https://portal.azure.com/#blade/Microsoft_Azure_Policy/PolicyDetailBlade/definitionId/%2Fproviders%2FMicrosoft.Authorization%2FpolicyDefinitions%2Fe71308d3-144b-4262-b144-efdc3cc90517) | Protect your subnet from potential threats by restricting access to it with a Network Security Group (NSG). NSGs contain a list of Access Control List (ACL) rules that allow or deny network traffic to your subnet. | AuditIfNotExists, Disabled | [3.0.0](https://github.com/Azure/azure-policy/blob/master/built-in-policies/policyDefinitions/Security%20Center/ASC_NetworkSecurityGroupsOnSubnets_Audit.json) |

## Asset management

*For more information, see the [Microsoft cloud security benchmark: Asset management](../mcsb-asset-management).*

### AM-2: Use only approved services

#### Features

##### Azure Policy Support

**Description**: Service configurations can be monitored and enforced via Azure Policy. [Learn more](/en-us/azure/governance/policy/tutorials/create-and-manage).

| Supported | Enabled By Default | Configuration Responsibility |
| --- | --- | --- |
| True | False | Customer |

**Configuration Guidance**: Define and implement standard security configurations for Azure resources using Azure Policy. Assign built-in policy definitions related to your specific Azure Load Balancer resources. When there are not built-in Policy definitions available you can use Azure Policy aliases to create custom policies to audit or enforce the configuration of your Azure Load Balancer resources in the 'Microsoft.Network' namespace.
