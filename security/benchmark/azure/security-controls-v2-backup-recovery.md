---
source: https://learn.microsoft.com/security/benchmark/azure/security-controls-v2-backup-recovery
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "a+pdERej7OyDvFN/WXDhGTXxyGY="
last_modified: Sat, 05 Dec 2026 08:21:38 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-controls-v2-backup-recovery
sha256: 5fd129c57cc7b46507002a14f2b8ec683e0dc9b1fa25da75afe5240f3ce17f0d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Benchmark V2 - Backup and Recovery

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Backup and Recovery covers controls to ensure that data and configuration backups at the different service tiers are performed, validated, and protected.

To see the applicable built-in Azure Policy, see [Details of the Azure Security Benchmark Regulatory Compliance built-in initiative: Backup and Recovery](/en-us/azure/governance/policy/samples/azure-security-benchmark#backup-and-recovery)

## BR-1: Ensure regular automated backups

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| BR-1 | 10.1 | CP-2, CP4, CP-6, CP-9 |

Ensure you are backing up systems and data to maintain business continuity after an unexpected event. This should be defined by any objectives for Recovery Point Objective (RPO) and Recovery Time Objective (RTO).

Enable Azure Backup and configure the backup source (such as Azure VMs, SQL Server, HANA databases, or File Shares), as well as the desired frequency and retention period.

For a higher level of protection, you can enable the geo-redundant storage option to replicate backup data to a secondary region and recover using cross region restore.

- [Enterprise-scale business continuity and disaster recovery](/en-us/azure/cloud-adoption-framework/ready/enterprise-scale/business-continuity-and-disaster-recovery)
- [How to enable Azure Backup](/en-us/azure/backup/index)
- [How to enable cross region restore](/en-us/azure/backup/backup-azure-arm-restore-vms#cross-region-restore)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Policy and standards](/en-us/azure/cloud-adoption-framework/organize/cloud-security-policy-standards)
- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)

## BR-2: Encrypt backup data

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| BR-2 | 10.2 | CP-9 |

Ensure that your backups are protected against attacks. This should include encryption of the backups to protect against loss of confidentiality.

For on-premises backups using Azure Backup, encryption-at-rest is provided using the passphrase you provide. For regular Azure service backups, backup data is automatically encrypted using Azure platform-managed keys. You can choose to encrypt the backups using customer managed key. In this case, ensure this customer-managed key in the key vault is also in the backup scope.

Use Azure role-based access control in Azure Backup, Azure Key Vault, or other resources to protect backups and customer managed keys. Additionally, you can enable advanced security features to require MFA before backups can be altered or deleted.

- [Overview of security features in Azure Backup](/en-us/azure/backup/security-overview)
- [Encryption of backup data using customer-managed keys](/en-us/azure/backup/encryption-at-rest-with-cmk)
- [How to backup Key Vault keys in Azure](/en-us/powershell/module/az.keyvault/backup-azkeyvaultkey)
- [Security features to help protect hybrid backups from attacks](/en-us/azure/backup/backup-azure-security-feature#prevent-attacks)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Infrastructure and endpoint security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-infrastructure-endpoint)
- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)

## BR-3: Validate all backups including customer-managed keys

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| BR-3 | 10.3 | CP-4, CP-9 |

Periodically perform data restoration of your backup. Ensure that you can restore backed-up customer-managed keys.

- [How to recover files from Azure Virtual Machine backup](/en-us/azure/backup/backup-azure-restore-files-from-vm)
- [How to restore Key Vault keys in Azure](/en-us/powershell/module/az.keyvault/restore-azkeyvaultkey)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)
- [Security Compliance Management](/en-us/azure/cloud-adoption-framework/organize/cloud-security-compliance-management)

## BR-4: Mitigate risk of lost keys

| Azure ID | CIS Controls v7.1 ID(s) | NIST SP 800-53 r4 ID(s) |
| --- | --- | --- |
| BR-4 | 10.4 | CP-9 |

Ensure that you have measures in place to prevent and recover from loss of keys. Enable soft delete and purge protection in Azure Key Vault to protect keys against accidental or malicious deletion.

- [How to enable soft delete and purge protection in Key Vault](/en-us/azure/storage/blobs/soft-delete-blob-overview?tabs=azure-portal)

**Responsibility**: Customer

**Customer Security Stakeholders** ([Learn more](/en-us/azure/cloud-adoption-framework/organize/cloud-security#security-functions)):

- [Security architecture](/en-us/azure/cloud-adoption-framework/organize/cloud-security-architecture)
- [Incident preparation](/en-us/azure/cloud-adoption-framework/organize/cloud-security-incident-preparation)
- [Data Security](/en-us/azure/cloud-adoption-framework/organize/cloud-security-data-security)
