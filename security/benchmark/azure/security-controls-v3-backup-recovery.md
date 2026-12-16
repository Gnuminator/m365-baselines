---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v3-backup-recovery
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "t0LAHrUwi9GWmkTrmKI6kt0YhjI="
last_modified: Sat, 05 Dec 2026 08:21:40 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v3-backup-recovery
sha256: a0a0c63c040cbedf8ad9865340ae54749f5a13856f47323669447c5d2c78b2cc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark v3 - Backup and recovery

Backup and Recovery covers controls to ensure that data and configuration backups at the different service tiers are performed, validated, and protected.

## BR-1: Ensure regular automated backups

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 11.2 | CP-2, CP-4, CP-9 | N/A |

**Security Principle:** Ensure backup of business-critical resources, either during resource creation or enforced through policy for existing resources.

**Azure Guidance:** For Azure Backup supported resources, enable Azure Backup and configure the backup source (such as Azure VMs, SQL Server, HANA databases, or File Shares) on the desired frequency and retention period. For Azure VM, you can use Azure Policy to have backup automatically enabled using Azure Policy.

For resources not supported by Azure Backup, enable the backup as part of its resource creation. Where applicable, use built-in policies (Azure Policy) to ensure that your Azure resources are configured for backup.

**Implementation and additional context:**

- [How to enable Azure Backup](/en-us/azure/backup/)
- [Auto-Enable Backup on VM Creation using Azure Policy](/en-us/azure/backup/backup-azure-auto-enable-backup)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Policy and standards](/en-us/azure/cloud-adoption-framework/organize/cloud-security-policy-standards)
- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)

## BR-2: Protect backup and recovery data

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 11.3 | CP-6, CP-9 | 3.4 |

**Security Principle:** Ensure backup data and operations are protected from data exfiltration, data compromise, ransomware/malware and malicious insiders. The security controls that should be applied include user and network access control, data encryption at-rest and in-transit.

**Azure Guidance:** Use Azure RBAC and multi-factor-authentication to secure the critical Azure Backup operations (such as delete, change retention, updates to backup config). For Azure Backup supported resources, use Azure RBAC to segregate duties and enable fine grained access, and create private endpoints within your Azure Virtual Network to securely backup and restore data from your Recovery Services vaults.

For Azure Backup supported resources, backup data is automatically encrypted using Azure platform-managed keys with 256-bit AES encryption. You can also choose to encrypt the backups using customer managed key. In this case, ensure this customer-managed key in the Azure Key Vault is also in the backup scope. If you use customer-managed key options, use soft delete and purge protection in Azure Key Vault to protect keys from accidental or malicious deletion. For on-premises backups using Azure Backup, encryption-at-rest is provided using the passphrase you provide.

Safeguard backup data from accidental or malicious deletion (such as ransomware attacks/attempts to encrypt or tamper backup data. For Azure Backup supported resources, enable soft delete to ensure recovery of items with no data loss for up to 14 days after an unauthorized deletion, and enable multifactor authentication using a PIN generated in the Azure portal. Also enable cross-region restore to ensure backup data is restorable when there is a disaster in primary region.

Note: If you use resource's native backup feature or backup services other than Azure Backup, refer to the Azure Security Benchmark (and service baselines) to implement the above controls.

**Implementation and additional context:**

- [Overview of security features in Azure Backup](/en-us/azure/backup/security-overview)
- [Encryption of backup data using customer-managed keys](/en-us/azure/backup/encryption-at-rest-with-cmk)
- [Security features to help protect hybrid backups from attacks](/en-us/azure/backup/backup-azure-security-feature#prevent-attacks)
- [Azure Backup - set cross region restore](/en-us/azure/backup/backup-create-rs-vault#set-cross-region-restore)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)

## BR-3: Monitor backups

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 11.3 | CP-9 | N/A |

**Security Principle:** Ensure all business-critical protectable resources are compliant with the defined backup policy and standard.

**Azure Guidance:** Monitor your Azure environment to ensure that all your critical resources are compliant from a backup perspective. Use Azure Policies for backup to audit and enforce such control. For Azure Backup supported resources: Backup Center helps you centrally govern your backup estate.

Ensure critical Backup operations (delete, change retention, updates to backup config) are monitored, audited and have alerts in place. For Azure Backup supported resources, monitor overall backup health, get alerted to critical backup incidents, audit user triggered actions on vaults.

**Implementation and additional context:**

- [Govern your backup estate using Backup Center](/en-us/azure/backup/backup-center-govern-environment)
- [Monitor and operate backups using Backup center](/en-us/azure/backup/backup-center-monitor-operate)
- [Monitoring and reporting solutions for Azure Backup](/en-us/azure/backup/monitoring-and-alerts-overview)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## BR-4: Regularly test backup

| CIS Controls v8 ID(s) | NIST SP 800-53 r4 ID(s) | PCI-DSS ID(s) v3.2.1 |
| --- | --- | --- |
| 11.5 | CP-4, CP-9 | N/A |

**Security Principle:** Periodically perform data recovery tests of your backup to verify that the backup configurations and availability of the backup data meets the recovery needs as per defined in the RTO (Recovery Time Objective) and RPO (Recovery Point Objective).

**Azure Guidance:** Periodically perform data recovery tests of your backup to verify that the backup configurations and availability of the backup data meets the recovery needs as per defined in the RTO and RPO.

You may need to define your backup recovery test strategy, including the test scope, frequency and method as performing the full recovery test each time can be difficult.

**Implementation and additional context:**

- [How to recover files from Azure Virtual Machine backup](/en-us/azure/backup/backup-azure-restore-files-from-vm)
- [How to restore Key Vault keys in Azure](/en-us/powershell/module/az.keyvault/restore-azkeyvaultkey)

**Customer Security Stakeholders ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions))**:

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)
