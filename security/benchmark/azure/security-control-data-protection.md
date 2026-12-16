---
source: https://learn.microsoft.com/security/benchmark/azure/security-control-data-protection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "KtsI604SJrqDy1ixQGWmnR+kv3Y="
last_modified: Sat, 05 Dec 2026 08:21:36 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-control-data-protection
sha256: 0755283eb63861f00407f9eb72126359e593a57962680cb6962bc0a161f1bbf9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Control - Data Protection

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Data protection recommendations focus on addressing issues related to encryption, access control lists, identity-based access control, and audit logging for data access.

## 4.1: Maintain an inventory of sensitive Information

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.1 | 13.1 | Customer |

Use Tags to assist in tracking Azure resources that store or process sensitive information.

- [How to create and use Tags](/en-us/azure/azure-resource-manager/management/tag-resources)

## 4.2: Isolate systems storing or processing sensitive information

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.2 | 13.2, 2.10 | Customer |

Implement isolation using separate subscriptions and management groups for individual security domains such as environment type and data sensitivity level. You can restrict the level of access to your Azure resources that your applications and enterprise environments demand. You can control access to Azure resources via Azure role-based access control (Azure RBAC).

- [How to create additional Azure subscriptions](/en-us/azure/cost-management-billing/manage/create-subscription)
- [How to create Management Groups](/en-us/azure/governance/management-groups/create-management-group-portal)
- [How to create and use tags](/en-us/azure/azure-resource-manager/management/tag-resources)

## 4.3: Monitor and block unauthorized transfer of sensitive information

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.3 | 13.3 | Shared |

Leverage a third-party solution from Azure Marketplace on network perimeters that monitors for unauthorized transfer of sensitive information and blocks such transfers while alerting information security professionals.

For the underlying platform which is managed by Microsoft, Microsoft treats all customer content as sensitive and guard against customer data loss and exposure. To ensure customer data within Azure remains secure, Microsoft has implemented and maintains a suite of robust data protection controls and capabilities.

- [Understand customer data protection in Azure](/en-us/azure/security/fundamentals/protection-customer-data)

## 4.4: Encrypt all sensitive information in transit

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.4 | 14.4 | Shared |

Encrypt all sensitive information in transit. Ensure that any clients connecting to your Azure resources are able to negotiate TLS 1.2 or greater.

Follow Azure Security Center recommendations for encryption at rest and encryption in transit, where applicable.

- [Understand encryption in transit with Azure](/en-us/azure/security/fundamentals/encryption-overview#encryption-of-data-in-transit)

## 4.5: Use an active discovery tool to identify sensitive data

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.5 | 14.5 | Shared |

When no feature is available for your specific service in Azure, use a third-party active discovery tool to identify all sensitive information stored, processed, or transmitted by the organization's technology systems, including those located on-site, or at a remote service provider, and update the organization's sensitive information inventory.

Use Azure Information Protection for identifying sensitive information within Microsoft 365 documents.

Use Azure SQL Information Protection to assist in the classification and labeling of information stored in Azure SQL Database.

- [How to implement Azure SQL Data Discovery](/en-us/azure/azure-sql/database/data-discovery-and-classification-overview)
- [How to implement Azure Information Protection](/en-us/azure/information-protection/deployment-roadmap)
- [Understand customer data protection in Azure](/en-us/azure/security/fundamentals/protection-customer-data)

## 4.6: Use Azure RBAC to control access to resources

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.6 | 14.6 | Customer |

Use Azure role-based access control (Azure RBAC) to control access to data and resources, otherwise use service specific access control methods.

- [How to configure Azure RBAC](/en-us/azure/role-based-access-control/role-assignments-portal)

## 4.7: Use host-based data loss prevention to enforce access control

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.7 | 14.7 | Shared |

If required for compliance on compute resources, implement a third-party tool, such as an automated host-based Data Loss Prevention solution, to enforce access controls to data even when data is copied off a system.

For the underlying platform which is managed by Microsoft, Microsoft treats all customer content as sensitive and goes to great lengths to guard against customer data loss and exposure. To ensure customer data within Azure remains secure, Microsoft has implemented and maintains a suite of robust data protection controls and capabilities.

- [Understand customer data protection in Azure](/en-us/azure/security/fundamentals/protection-customer-data)

## 4.8: Encrypt sensitive information at rest

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.8 | 14.8 | Customer |

Use encryption at rest on all Azure resources. Microsoft recommends allowing Azure to manage your encryption keys, however there is the option for you to manage your own keys in some instances.

- [Understand encryption at rest in Azure](/en-us/azure/security/fundamentals/encryption-atrest)
- [How to configure customer managed encryption keys](/en-us/azure/storage/common/customer-managed-keys-configure-key-vault)

## 4.9: Log and alert on changes to critical Azure resources

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 4.9 | 14.9 | Customer |

Use Azure Monitor with the Azure Activity Log to create alerts for when changes take place to critical Azure resources.

- [How to create alerts for Azure Activity Log events](/en-us/azure/azure-monitor/alerts/alerts-activity-log)
