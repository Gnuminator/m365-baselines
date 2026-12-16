---
source: https://learn.microsoft.com/security/benchmark/azure/security-control-secure-configuration
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "4vHfcP4xWNHNNcT23hOXLmu2OoI="
last_modified: Sat, 05 Dec 2026 08:21:37 GMT
learn_updated_at: 2026-03-30T16:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-control-secure-configuration
sha256: f286892dcd7320379101690ba349cad3904bf2e32ca392d76f1369d3d9987798
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Control - Secure Configuration

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Establish, implement, and actively manage (track, report on, correct) the security configuration of Azure resources in order to prevent attackers from exploiting vulnerable services and settings.

## 7.1: Establish secure configurations for all Azure resources

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.1 | 5.1 | Customer |

Use Azure Policy aliases to create custom policies to audit or enforce the configuration of your Azure resources. You may also use built-in Azure Policy definitions.

Also, Azure Resource Manager has the ability to export the template in JavaScript Object Notation (JSON), which should be reviewed to ensure that the configurations meet / exceed the security requirements for your organization.

You may also use recommendations from Azure Security Center as a secure configuration baseline for your Azure resources.

- [How to view available Azure Policy aliases](/en-us/powershell/module/az.resources/get-azpolicyalias)
- [Tutorial: Create and manage policies to enforce compliance](/en-us/azure/governance/policy/tutorials/create-and-manage)
- [Single and multi-resource export to a template in Azure portal](/en-us/azure/azure-resource-manager/templates/export-template-portal)
- [Security recommendations - a reference guide](/en-us/azure/security-center/recommendations-reference)

## 7.2: Establish secure operating system configurations

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.2 | 5.1 | Customer |

Use Azure Security Center recommendations to maintain security configurations on all compute resources. Additionally, you may use custom operating system images or Azure Automation State configuration to establish the security configuration of the operating system required by your organization.

- [How to monitor Azure Security Center recommendations](/en-us/azure/security-center/security-center-recommendations)
- [Security recommendations - a reference guide](/en-us/azure/security-center/recommendations-reference)
- [Azure Automation State Configuration Overview](/en-us/azure/automation/automation-dsc-overview)
- [Upload a VHD and use it to create new Windows VMs in Azure](/en-us/azure/virtual-machines/windows/upload-generalized-managed)
- [Create a Linux VM from a custom disk with the Azure CLI](/en-us/azure/virtual-machines/linux/upload-vhd)

## 7.3: Maintain secure Azure resource configurations

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.3 | 5.2 | Customer |

Use Azure Policy [deny] and [deploy if not exist] to enforce secure settings across your Azure resources. In addition, you may use Azure Resource Manager templates to maintain the security configuration of your Azure resources required by your organization.

- [Understand Azure Policy effects](/en-us/azure/governance/policy/concepts/effects)
- [Create and manage policies to enforce compliance](/en-us/azure/governance/policy/tutorials/create-and-manage)
- [Azure Resource Manager templates overview](/en-us/azure/azure-resource-manager/templates/overview)

## 7.4: Maintain secure operating system configurations

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.4 | 5.2 | Shared |

Follow recommendations from Azure Security Center on performing vulnerability assessments on your Azure compute resources. In addition, you may use Azure Resource Manager templates, custom operating system images or Azure Automation State configuration to maintain the security configuration of the operating system required by your organization. The Microsoft virtual machine templates combined with the Azure Automation Desired State Configuration may assist in meeting and maintaining the security requirements.

Also, note that Azure Marketplace Virtual Machine Images published by Microsoft are managed and maintained by Microsoft.

- [How to implement Azure Security Center vulnerability assessment recommendations](/en-us/azure/security-center/deploy-vulnerability-assessment-vm)
- [How to create an Azure Virtual Machine from an Azure Resource Manager template](/en-us/azure/virtual-machines/windows/ps-template)
- [Azure Automation State Configuration Overview](/en-us/azure/automation/automation-dsc-overview)
- [Create a Windows virtual machine in the Azure portal](/en-us/azure/virtual-machines/windows/quick-create-portal)
- [Information on how to download the VM template](/en-us/previous-versions/azure/virtual-machines/windows/download-template)
- [Sample script to upload a VHD to Azure and create a new VM](/en-us/previous-versions/azure/virtual-machines/scripts/virtual-machines-windows-powershell-upload-generalized-script)

## 7.5: Securely store configuration of Azure resources

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.5 | 5.3 | Customer |

Use Azure DevOps to securely store and manage your code like custom Azure policies, Azure Resource Manager templates and Desired State Configuration scripts. To access the resources you manage in Azure DevOps, you can grant or deny permissions to specific users, built-in security groups, or groups defined in Azure Active Directory (Azure AD) if integrated with Azure DevOps, or Active Directory if integrated with TFS.

- [How to store code in Azure DevOps](/en-us/azure/devops/repos/git/gitworkflow)
- [About permissions and groups in Azure DevOps](/en-us/azure/devops/organizations/security/about-permissions)

## 7.6: Securely store custom operating system images

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.6 | 5.3 | Customer |

If using custom images, use Azure role-based access control (Azure RBAC) to ensure only authorized users may access the images. Using a Shared Image Gallery you can share your images to different users, service principals, or AD groups within your organization. For container images, store them in Azure Container Registry and leverage Azure RBAC to ensure only authorized users may access the images.

- [Understand Azure RBAC](/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles)
- [Understand Azure RBAC for Container Registry](/en-us/azure/container-registry/container-registry-roles)
- [How to configure Azure RBAC](/en-us/azure/role-based-access-control/quickstart-assign-role-user-portal)
- [Shared Image Gallery overview](/en-us/azure/virtual-machines/shared-image-galleries)

## 7.7: Deploy configuration management tools for Azure resources

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.7 | 5.4 | Customer |

Define and implement standard security configurations for Azure resources using Azure Policy. Use Azure Policy aliases to create custom policies to audit or enforce the network configuration of your Azure resources. You may also make use of built-in policy definitions related to your specific resources. Additionally, you may use Azure Automation to deploy configuration changes.

- [How to configure and manage Azure Policy](/en-us/azure/governance/policy/tutorials/create-and-manage)
- [How to use Aliases](/en-us/azure/governance/policy/concepts/definition-structure#aliases)

## 7.8: Deploy configuration management tools for operating systems

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.8 | 5.4 | Customer |

Azure Automation State Configuration is a configuration management service for Desired State Configuration (DSC) nodes in any cloud or on-premises datacenter. You can easily onboard machines, assign them declarative configurations, and view reports showing each machine's compliance to the desired state you specified.

- [Onboarding machines for management by Azure Automation State Configuration](/en-us/azure/automation/automation-dsc-onboarding)

## 7.9: Implement automated configuration monitoring for Azure resources

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.9 | 5.5 | Customer |

Use Azure Security Center to perform baseline scans for your Azure Resources. Additionally, use Azure Policy to alert and audit Azure resource configurations.

- [How to remediate recommendations in Azure Security Center](/en-us/azure/security-center/security-center-remediate-recommendations)

## 7.10: Implement automated configuration monitoring for operating systems

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.10 | 5.5 | Customer |

Use Azure Security Center to perform baseline scans for OS and Docker Settings for containers.

- [Understand Azure Security Center container recommendations](/en-us/azure/security-center/container-security)

## 7.11: Manage Azure secrets securely

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.11 | 13.1 | Customer |

Use Managed Service Identity in conjunction with Azure Key Vault to simplify and secure secret management for your cloud applications.

- [How to integrate with Azure Managed Identities](/en-us/azure/azure-app-configuration/howto-integrate-azure-managed-service-identity)
- [How to create a Key Vault](/en-us/azure/key-vault/secrets/quick-create-portal)
- [How to authenticate to Key Vault](/en-us/azure/key-vault/general/authentication)
- [How to assign a Key Vault access policy](/en-us/azure/key-vault/general/assign-access-policy-portal)

## 7.12: Manage identities securely and automatically

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.12 | 4.1 | Customer |

Use Managed Identities to provide Azure services with an automatically managed identity in Azure AD. Managed Identities allows you to authenticate to any service that supports Azure AD authentication, including Key Vault, without any credentials in your code.

- [How to configure Managed Identities](/en-us/azure/active-directory/managed-identities-azure-resources/qs-configure-portal-windows-vm)

## 7.13: Eliminate unintended credential exposure

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 7.13 | 18.1, 18.7 | Customer |

Implement Credential Scanner to identify credentials within code. Credential Scanner will also encourage moving discovered credentials to more secure locations such as Azure Key Vault.

- [How to setup Credential Scanner](https://azure.microsoft.com/blog/managing-azure-secrets-on-github-repositories/)
