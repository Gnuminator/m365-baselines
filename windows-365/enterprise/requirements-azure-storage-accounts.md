---
source: https://learn.microsoft.com/windows-365/enterprise/requirements-azure-storage-accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aSpKryweRYxZAqQ0qvjlG+1geVo="
last_modified: Sat, 05 Dec 2026 08:16:17 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/requirements-azure-storage-accounts
sha256: 01b68c979e95297f84690bacb4994520b9db911b66e229d240564c9dfeb35457
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements for Azure storage accounts used with Windows 365

Several Windows 365 features copy Cloud PC snapshots to your Azure storage account for purposes like digital forensics, compliance, or disaster recovery. These features include:

- [Place a Cloud PC under review](place-cloud-pc-under-review): Save a snapshot of a Cloud PC to your storage account for forensic investigation.
- [Share a Cloud PC restore point](share-restore-points-storage): Copy an existing restore point to your storage account.

This article describes the requirements for setting up an Azure storage account that works with these Windows 365 features.

## Requirements

Review every setting in Create and configure your Azure storage account. The following list highlights prerequisites and common configuration issues, but it isn't a complete configuration checklist.

- A Windows 365 Enterprise or Windows 365 Flex license.
- An Azure subscription in the same tenant as the Cloud PCs.
- An Azure storage account configured with all the settings described in this article.
    - Network access set to **Enable public access from all networks**.
    - Copy scope set to **From any storage account**.
    - **Storage Account Contributor** and **Storage Blob Data Contributor** roles assigned to the Windows 365 service principal (0af06dc6-e4b5-4f28-818e-e78e62d137a5) on the storage account.

## Create and configure your Azure storage account

Create and maintain a dedicated storage account with dedicated access controls for Cloud PC snapshots. For more information to help you decide which type of account fits your needs, see [Storage account overview](/en-us/azure/storage/common/storage-account-overview).

[Create a storage account](/en-us/azure/storage/common/storage-account-create) in the Azure subscription of your choice. You can use the Azure portal, PowerShell, Azure CLI, or an Azure Resource Manager template.

During storage account creation, configure the following settings.

### Basics

| Setting | Value |
| --- | --- |
| **Region** | For best performance, use the same region as the Cloud PC. You can choose any region. |
| **Primary Service** | **Azure Blob Storage or Azure Data Lake Storage**. |
| **Performance** | **Premium** (supports only the hot access tier) or **Standard** (supports all [access tiers](/en-us/azure/storage/blobs/access-tiers-overview)). |
| **Premium account type** | **Page blobs** |
| **Redundancy** | If you plan to use immutable storage with **Premium** performance, select **Zone-redundant storage (ZRS)**. Locally redundant storage (LRS) isn't a supported immutable storage option for Premium performance accounts. |

### Networking

| Setting | Value |
| --- | --- |
| **Network access** | Enable public access from all networks. |

Important

Windows 365 requires public network access for these storage account workflows. Private endpoints and selected networks aren't supported. Keep shared key access disabled, restrict write and delete privileges through Azure role-based access control (RBAC), and monitor access and configuration changes.

### Data protection (optional, immutable storage only)

If you want the snapshots copied to your storage account to be stored in immutable storage, configure the following settings on the **Data protection** tab.

| Setting | Value |
| --- | --- |
| **Enable versioning for blobs** | Selected. |
| **Enable version-level immutability support** | Selected. |

After the storage account is created, you must apply a [lock policy](/en-us/azure/storage/blobs/immutable-policy-configure-container-scope).

For more information about how to configure Azure Blob Storage for immutability and adherence to regulations like [SEC Rule 17a-4](/en-us/compliance/regulatory/offering-sec-docs), see the [Azure Cohasset Assessment WORM Storage (2024) Report](https://aka.ms/AzureWormStorage).

### Security

| Setting | Value |
| --- | --- |
| **Allow enabling anonymous access on individual containers** | Disabled (the default). |
| **Enable storage account key access** | Disabled. |
| **Minimum TLS version** | Version 1.2. |
| **Permitted scope for copy operations** | **From any storage account** (the default). Don't restrict this setting. |

Important

**Permitted scope for copy operations** must be set to **From any storage account**. Restricting the copy scope prevents Windows 365 from copying snapshots to your storage account.

## Security and compliance considerations

Cloud PC snapshots can contain sensitive and regulated data. Use the following guidance to align the destination storage account with common security and compliance requirements while still meeting Windows 365 feature prerequisites.

- **Least privilege and separation of duties**: Limit who can create, share, download, delete, or change retention settings for snapshots. Where possible, separate roles for storage configuration, security review, and investigation access.
- **Access reviews**: Periodically review RBAC assignments on the storage account (including the Windows 365 service principal) and remove unused roles.
- **Logging and monitoring**: Enable and retain audit logs for storage data access and management operations to support investigations and compliance reporting.
- **Encryption**: Make sure encryption at rest is enabled. Encryption at rest is enabled by default for Azure Storage. If your organization requires customer-managed keys, verify that your key management requirements are compatible with the Windows 365 workflow before you enable customer-managed keys.
- **Retention and immutability**: If you have regulatory retention requirements, use immutable storage (write once, read many, or WORM) and apply a locked policy after testing. Treat changes to retention and immutability as high-impact and tightly controlled.
- **Data residency**: Choose a region aligned to your data residency obligations. Using the same region as the Cloud PC can also improve performance.

## Assign roles to the Windows 365 service

After you create the storage account, [assign an Azure role for access to blob data](/en-us/azure/storage/blobs/assign-azure-role-data-access) on the storage account. The minimum permissions required for Windows 365 to copy snapshots to your storage account are:

- **Storage Account Contributor**
- **Storage Blob Data Contributor**

Assign these roles at the narrowest scope that meets your operational needs. For most organizations, granting access at the storage account scope is simplest. Even so, limit human administrator access and avoid broad contributor rights outside of the dedicated snapshot storage account.

Note

Depending on when your tenant was provisioned, the identity for the Windows 365 service for RBAC might be listed as **Windows 365** or **Cloud PC** (for older tenants). Service principal ID is 0af06dc6-e4b5-4f28-818e-e78e62d137a5.

Tip

For human administrators, consider using time-bound elevation (for example, Privileged Identity Management) for high-privilege roles like Storage Account Contributor. Keep day-to-day investigation access limited to the minimum set of users and tools.

## Storage tiers and performance considerations

When you copy a Cloud PC snapshot to your storage account, you select a [storage access tier](/en-us/azure/storage/blobs/access-tiers-overview). The tier you choose affects cost and how you can use the snapshot.

### Standard performance storage accounts

For a Standard performance storage account, the access tier for the blob being copied can differ from the default tier of the storage account. For example, if you set up a hot tier storage account, you can still set the Cloud PC snapshot to cool, cold, or archive.

| Tier | Use case | Notes |
| --- | --- | --- |
| **Hot** | Snapshots you need to access or mount frequently. | Highest storage cost, lowest access cost. |
| **Cool** | Snapshots you access infrequently. | Lower storage cost than hot. |
| **Cold** | Snapshots you rarely access. | Lower storage cost than cool. |
| **Archive** | Long-term retention with no immediate access needed. | Lowest storage cost, but requires rehydration to an online tier before you can access the data. |

### Premium performance storage accounts

Premium performance always uses the hot access tier. The dropdown menu for access tier is ignored for Premium performance storage accounts.

### Mount snapshots as virtual machine disks

Only **hot tier page blobs** can be mounted by a virtual machine. All other tiers store data as block blobs, which you must first convert to a page blob if you need to mount the disk on a virtual machine. The archive tier is an offline tier, so rehydration to an online tier is necessary before you convert to a page blob.

## Operational guidance

- **Dedicated account**: Use a dedicated storage account for Cloud PC snapshots, as described earlier, to simplify access control, auditing, and cost attribution.
- **Naming and tagging**: Apply consistent naming and resource tags (owner, environment, data classification, retention) to support operational ownership and governance.
- **Lifecycle management**: Define how long to retain snapshots, who approves retention exceptions, and how to dispose of snapshots when they're no longer needed (especially if immutability isn't enabled).
- **Cost management**: Standard accounts allow different access tiers per snapshot. Choose tiers based on investigation and restore needs to balance cost and retrieval time.
- **Change control**: Treat changes to networking, copy-scope settings, and immutability policies as controlled changes, and test them before broad rollout.

## Transfer time estimates

Based on the disk size of the Cloud PC and the storage account destination region, it can take from minutes to a few hours for each snapshot to be saved to the storage account. For example, it can take up to one hour or more per 128 GB of disk data for a storage account in the same Azure region.

Tip

For best performance, use a storage account in the same Azure region as the Cloud PC.

## Tamper-evident snapshots

To make a snapshot tamper-evident after it's saved in the storage account, create a file hash. Use the [Get-FileHash](/en-us/powershell/module/microsoft.powershell.utility/get-filehash) cmdlet to create the file hash.

For best performance, run the `Get-FileHash` cmdlet against one of the following:

- A copy of the downloaded file.
- The snapshot in the Azure storage account from a resource located in the same Azure region.
