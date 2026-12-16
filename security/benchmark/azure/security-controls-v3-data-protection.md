---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v3-data-protection
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yIG2ZIm4sPxByPzQ/03AX11sUus="
last_modified: Sat, 05 Dec 2026 08:21:40 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v3-data-protection
sha256: ef9dcddd1639d375afdc38564a1420f9fbb4832f2c759d80315bd559df256afe
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark v3 - Data protection

Data Protection covers control of data protection at rest, in transit, and via authorized access mechanisms, including discover, classify, protect, and monitor sensitive data assets using access control, encryption, key and certificate management in Azure.

## DP-1: Discover, classify, and label sensitive data

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 3.2, 3.7, 3.13 | RA-2, SC-28 | A3.2 |

**Security Principle**: Establish and maintain an inventory of the sensitive data, based on the defined sensitive data scope. Use tools to discover, classify and label the in- scope sensitive data.

**Azure Guidance**: Use tools such as Microsoft Purview, Azure Information Protection and Azure SQL Data Discovery and Classification to centrally scan, classify and label the sensitive data that reside in the Azure, on-premises, Microsoft 365, and other locations.

**Implementation and additional context**:

- [Data classification overview](/en-us/azure/cloud-adoption-framework/govern/policy-compliance/data-classification)
- [Label your sensitive data using Microsoft Purview](/en-us/azure/purview/create-sensitivity-label)
- [Tag sensitive information using Azure Information Protection](/en-us/azure/information-protection/what-is-information-protection)
- [How to implement Azure SQL Data Discovery](/en-us/azure/sql-database/sql-database-data-discovery-and-classification)
- [Microsoft Purview data sources](/en-us/azure/purview/purview-connector-overview#purview-data-sources)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)

## DP-2: Monitor anomalies and threats targeting sensitive data

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 3.13 | AC-4, SI-4 | A3.2 |

**Security Principle**: Monitor for anomalies around sensitive data, such as unauthorized transfer of data to locations outside of enterprise visibility and control. This typically involves monitoring for anomalous activities (large or unusual transfers) that could indicate unauthorized data exfiltration.

**Azure Guidance**: Use Azure Information protection (AIP) to monitor the data that has been classified and labeled.

Use Azure Defender for Storage, Azure Defender for SQL and Azure Cosmos DB to alert on anomalous transfer of information that might indicate unauthorized transfers of sensitive data information.

Note: If required for compliance of data loss prevention (DLP), you can use a host based DLP solution from Azure Marketplace or a Microsoft 365 DLP solution to enforce detective and/or preventative controls to prevent data exfiltration.

**Implementation and additional context**:

- [Enable Azure Defender for SQL](/en-us/azure/azure-sql/database/azure-defender-for-sql)
- [Enable Azure Defender for Storage](/en-us/azure/storage/common/storage-advanced-threat-protection?tabs=azure-security-center)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security operations](/en-us/azure/cloud-adoption-framework/organize/cloud-security)
- [Application security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)

## DP-3: Encrypt sensitive data in transit

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 3.10 | SC-8 | 3.5, 3.6, 4.1 |

**Security Principle**: Protect the data in transit against 'out of band' attacks (such as traffic capture) using encryption to ensure that attackers cannot easily read or modify the data.

Set the network boundary and service scope where data in transit encryption is mandatory inside and outside of the network. While this is optional for traffic on private networks, this is critical for traffic on external and public networks.

**Azure Guidance**: Enforce secure transfer in services such as Azure Storage, where a native data in transit encryption feature is built in.

Enforce HTTPS for workload web application and services by ensuring that any clients connecting to your Azure resources use transportation layer security (TLS) v1.2 or later. For remote management of VMs, use SSH (for Linux) or RDP/TLS (for Windows) instead of an unencrypted protocol.

Note: Data in transit encryption is enabled for all Azure traffic traveling between Azure datacenters. TLS v1.2 or later is enabled on most Azure PaaS services by default.

**Implementation and additional context**:

- [Double encryption for Azure data in transit](/en-us/azure/security/fundamentals/double-encryption#data-in-transit)
- [Understand encryption in transit with Azure](/en-us/azure/security/fundamentals/encryption-overview#encryption-of-data-in-transit)
- [Information on TLS Security](/en-us/security/engineering/solving-tls1-problem)
- [Enforce secure transfer in Azure storage](/en-us/azure/storage/common/storage-require-secure-transfer?toc=/azure/storage/blobs/toc.json#require-secure-transfer-for-a-new-storage-account)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)

## DP-4: Enable data at rest encryption by default

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 3.11 | SC-28 | 3.4, 3.5 |

**Security Principle**: To complement access controls, data at rest should be protected against 'out of band' attacks (such as accessing underlying storage) using encryption. This helps ensure that attackers cannot easily read or modify the data.

**Azure Guidance**: Many Azure services have data at rest encryption enabled by default at the infrastructure layer using a service-managed key.

Where technically feasible and not enabled by default, you can enable data at rest encryption in the Azure services, or in your VMs for storage level, file level, or database level encryption.

**Implementation and additional context**:

- [Understand encryption at rest in Azure](/en-us/azure/security/fundamentals/encryption-atrest#encryption-at-rest-in-microsoft-cloud-services)
- [Data at rest double encryption in Azure](/en-us/azure/security/fundamentals/encryption-models)
- [Encryption model and key management table](/en-us/azure/security/fundamentals/encryption-models)
- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)

## DP-5: Use customer-managed key option in data at rest encryption when required

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 3.11 | SC-12, SC-28 | 3.4, 3.5, 3.6 |

**Security Principle**: If required for regulatory compliance, define the use case and service scope where customer-managed key option is needed. Enable and implement data at rest encryption using customer-managed key in services.

**Azure Guidance**: Azure also provides encryption option using keys managed by yourself (customer-managed keys) for certain services. However, using customer-managed key option requires additional operational efforts to manage the key lifecycle. This may include encryption key generation, rotation, revoke and access control, etc.

**Implementation and additional context**:

- [Encryption model and key management table](/en-us/azure/security/fundamentals/encryption-models)
- [Services that support encryption using customer-managed key](/en-us/azure/security/fundamentals/encryption-models#supporting-services)
- [How to configure customer managed encryption keys in Azure Storage](/en-us/azure/storage/common/storage-encryption-keys-portal)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)

## DP-6: Use a secure key management process

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| N/A | IA-5, SC-12, SC-28 | 3.6 |

**Security Principle**: Document and implement an enterprise cryptographic key management standard, processes, and procedures to control your key lifecycle. When there is a need to use customer-managed key in the services, use a secured key vault service for key generation, distribution, and storage. Rotate and revoke your keys based on the defined schedule and when there is a key retirement or compromise.

**Azure Guidance**: Use Azure Key Vault to create and control your encryption keys life cycle, including key generation, distribution, and storage. Rotate and revoke your keys in Azure Key Vault and your service based on the defined schedule and when there is a key retirement or compromise.

When there is a need to use customer-managed key (CMK) in the workload services or applications, ensure you follow the best practices:

- Use a key hierarchy to generate a separate data encryption key (DEK) with your key encryption key (KEK) in your key vault.
- Ensure keys are registered with Azure Key Vault and implement via key IDs in each service or application.

If you need to bring your own key (BYOK) to the services (i.e., importing HSM-protected keys from your on-premises HSMs into Azure Key Vault), follow the recommended guideline to perform the key generation and key transfer.

Note: Refer to the below for the FIPS 140-2 level for Azure Key Vault types and FIPS compliance level.

- Software-protected keys in vaults (Premium & Standard SKUs): FIPS 140-2 Level 1
- HSM-protected keys in vaults (Premium SKU): FIPS 140-2 Level 2
- HSM-protected keys in Managed HSM: FIPS 140-2 Level 3

**Implementation and additional context**:

- [Azure Key Vault overview](/en-us/azure/key-vault/general/overview)
- [Azure data encryption at rest--Key Hierarchy](/en-us/azure/security/fundamentals/encryption-atrest#key-hierarchy)
- [BYOK(Bring Your Own Key) specification](/en-us/azure/key-vault/keys/byok-specification)
- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)

## DP-7: Use a secure certificate management process

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| N/A | IA-5, SC-12, SC-17 | 3.6 |

**Security Principle**: Document and implement an enterprise certificate management standard, processes and procedures which includes the certificate lifecycle control, and certificate policies (if a public key infrastructure is needed).

Ensure certificates used by the critical services in your organization are inventoried, tracked, monitored, and renewed timely using automated mechanism to avoid service disruption.

**Azure Guidance**: Use Azure Key Vault to create and control the certificate lifecycle, including creation/import, rotation, revocation, storage, and purge of the certificate. Ensure the certificate generation follows the defined standard without using any insecure properties, such as insufficient key size, overly long validity period, insecure cryptography and so on. Setup automatic rotation of the certificate in Azure Key Vault and Azure service (if supported) based on the defined schedule and when there is a certificate expiration. If automatic rotation is not supported in the front application, use a manual rotation in Azure Key Vault.

Avoid using self-signed certificate and wildcard certificate in your critical services due to the limited security assurance. Instead, you can create public signed certificate in Azure Key Vault. The following CAs are the current partnered providers with Azure Key Vault.

- DigiCert: Azure Key Vault offers OV TLS/SSL certificates with DigiCert.
- GlobalSign: Azure Key Vault offers OV TLS/SSL certificates with GlobalSign.

Note: Use only approved Certificate Authority (CA) and ensure the known bad CA root/intermediate certificates and certificates issued by these CAs are disabled.

**Implementation and additional context**:

- [Get started with Key Vault certificates](/en-us/azure/key-vault/certificates/certificate-scenarios)
- [Certificate Access Control in Azure Key Vault](/en-us/azure/key-vault/certificates/certificate-access-control)
- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)
- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)

## DP-8: Ensure security of key and certificate repository

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| N/A | IA-5, SC-12, SC-17 | 3.6 |

**Security Principle**: Ensure the security of the key vault service used for the cryptographic key and certificate lifecycle management. Harden your key vault service through access control, network security, logging and monitoring and backup to ensure keys and certificates are always protected using the maximum security.

**Azure Guidance**: Secure your cryptographic keys and certificates by hardening your Azure Key Vault service through the following controls:

- Restrict the access to keys and certificates in Azure Key Vault using built-in access policies or Azure RBAC to ensure the least privileges principle are in place for management plane access and data plane access.
- Secure the Azure Key Vault using Private Link and Azure Firewall to ensure the minimal exposure of the service
- Ensure separation of duties is place for users who manages encryption keys not have the ability to access encrypted data, and vice versa.
- Use managed identity to access keys stored in the Azure Key Vault in your workload applications.
- Never have the keys stored in plaintext format outside of the Azure Key Vault.
- When purging data, ensure your keys are not deleted before the actual data, backups and archives are purged.
- Backup your keys and certificates using the Azure Key Vault. Enable soft delete and purge protection to avoid accidental deletion of keys.
- Turn on Azure Key Vault logging to ensure the critical management plane and data plane activities are logged.

**Implementation and additional context**:

- [Azure Key Vault overview](/en-us/azure/key-vault/general/overview)
- [Azure Key Vault security best practices](/en-us/azure/key-vault/general/best-practices)
- [Use managed identity to access Azure Key Vault](/en-us/azure/active-directory/managed-identities-azure-resources/tutorial-windows-vm-access-nonaad)
- [Identity and key management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-identity-keys)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Application Security and DevOps](/en-us/azure/cloud-adoption-framework/organize/cloud-security-application-security-devsecops)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)
