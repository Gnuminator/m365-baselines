---
source: https://learn.microsoft.com/security/benchmark/azure/security-control-data-recovery
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Wn2hOz3dQq7DhSSyBBHAWDjQqNU="
last_modified: Sat, 05 Dec 2026 08:21:36 GMT
learn_updated_at: 2026-02-03T14:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/benchmark/azure/security-control-data-recovery
sha256: 5027bed746b897b3dcbcaeca2253c39f4b267607fb9f0c8a5ca425bad6185acc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Security Control - Data Recovery

Note

The most up-to-date Azure Security Benchmark is available [here](overview).

Ensure that all system data, configurations, and secrets are automatically backed up on a regular basis.

## 9.1: Ensure regular automated back ups

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 9.1 | 10.1 | Customer |

Enable Azure Backup and configure the backup source (Azure VMs, SQL Server, or File Shares), as well as the desired frequency and retention period.

- [How to enable Azure Backup](/en-us/azure/backup)

## 9.2: Perform complete system backups and backup any customer managed keys

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 9.2 | 10.2 | Customer |

Enable Azure Backup and target VM(s), as well as the desired frequency and retention periods. Backup customer managed keys within Azure Key Vault.

- [How to enable Azure Backup](/en-us/azure/backup)
- [How to backup key vault keys in Azure](/en-us/powershell/module/az.keyvault/backup-azkeyvaultkey)

## 9.3: Validate all backups including customer managed keys

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 9.3 | 10.3 | Customer |

Ensure ability to periodically perform data restoration of content within Azure Backup. Test restoration of backed up customer managed keys.

- [How to recover files from Azure Virtual Machine backup](/en-us/azure/backup/backup-azure-restore-files-from-vm)
- [How to restore key vault keys in Azure](/en-us/powershell/module/az.keyvault/restore-azkeyvaultkey)

## 9.4: Ensure protection of backups and customer managed keys

| Azure ID | CIS IDs | Responsibility |
| --- | --- | --- |
| 9.4 | 10.4 | Customer |

For on-premises backup, encryption-at-rest is provided using the passphrase you provide when backing up to Azure. For Azure VMs, data is encrypted-at-rest using Storage Service Encryption (SSE). Use Azure role-based access control to protect backups and customer managed keys.

Enable Soft-Delete and purge protection in Key Vault to protect keys against accidental or malicious deletion. If Azure Storage is used to store backups, enable soft delete to save and recover your data when blobs or blob snapshots are deleted.

- [Understand Azure RBAC](/en-us/azure/role-based-access-control/overview)
- [How to enable Soft-Delete and Purge protection in Key Vault](/en-us/azure/storage/blobs/soft-delete-blob-overview?tabs=azure-portal)
- [Soft delete for Azure Storage blobs](/en-us/azure/storage/blobs/soft-delete-blob-overview?tabs=azure-portal)
