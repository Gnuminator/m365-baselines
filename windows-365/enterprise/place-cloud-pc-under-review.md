---
source: https://learn.microsoft.com/windows-365/enterprise/place-cloud-pc-under-review
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rsbSVbzGm8w20cw/HpZtM0Bw9yw="
last_modified: Sat, 05 Dec 2026 08:16:14 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/place-cloud-pc-under-review
sha256: 9e1fbbb8710949d73f08e73639e20130e415617f284c662afa2e753827550677
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Place a Cloud PC under review

As part of a digital forensics request, you may be asked to provide a snapshot of a Cloud PC to internal or external investigators. Placing a Cloud PC under review saves a snapshot of the Cloud PC to your Azure Storage account. From there, you can provide the snapshot to the investigator.

Note

Up to 10 Cloud PCs can be placed under review simultaneously. When more than 10 are placed under review at once, the requests are queued up for processing, but the possibility of timeouts increases if the requests remain too long in the queue. If you experience timeouts, it's recommended you stagger the requests to allow sufficient time for previous requests to complete first.

## Requirements

To place a Cloud PC under review, you must meet the following requirements:

- A Windows 365 Enterprise or Flex Dedicated license.
- An Azure Storage account in the same tenant, set up as per the requirements in the next section.

## Set up your Azure storage account

To place a Cloud PC under review, you must first have an Azure storage account in the same tenant as the Cloud PC. For more information to help you decide which type of account fits your needs, see [Storage account overview](/en-us/azure/storage/common/storage-account-overview). We recommend that you create and maintain a dedicated storage account with dedicated access controls for auditing Cloud PCs. As part of the process to place Cloud PCs under review, Windows 365 requires the **Storage Account Contributor** and **Storage Blob Data Contributor** roles for your Azure storage account.

1. [Create a Storage Account](/en-us/azure/storage/common/storage-account-create) in the Azure subscription of your choice. To create the account, you can use PowerShell, Azure CLI, Azure Resource Manager Template, or Azure portal.
2. Configure the storage account with the following settings; - **Instance details** - **Region**: Same region as Cloud PC suggested for performance. There's no restriction on which region. - **Performance**: **Premium** (supports hot access tier) or **Standard** (supports all [access tiers](/en-us/azure/storage/blobs/access-tiers-overview)). - **Premium account type**: **Page blobs** - **Security** - Minimum TLS version: **Version 1.2**. - Confirm **Allow blob anonymous access** is disabled (the default). - Disable **Enable storage account key access**. - **Networking** - **Network access**: **Enable public access from all networks**

    OPTIONAL: If you want to copy your storage account copied to immutable storage, set these fields:

    - Select **Enable versioning for blobs**.
        - Select **Enable version-level immutability support**.
        - When the **Premium** **Performance** option is selected, **Zone-redundant storage (ZRS)** must also be selected. Locally redundant storage (LRS) isn't a supported immutable storage option.

    After the storage account is created, you must apply a [lock policy](/en-us/azure/storage/blobs/immutable-policy-configure-container-scope). For more information about how to configure Azure Blob Storage for immutability and adherence to regulations like [SEC Rule 17a-4](/en-us/compliance/regulatory/offering-sec-docs), see [Azure - Cohasset Assessment - WORM Storage (2024) Report](https://aka.ms/AzureWormStorage).

    NOT SUPPORTED: Setting a [Permit scope for copy operations](/en-us/azure/storage/common/security-restrict-copy-operations). It must be (null), the default value, to allow copying from any storage account to the destination account.
3. [Assign an Azure role for access to blob data](/en-us/azure/storage/blobs/assign-azure-role-data-access). The minimum permissions required for the Windows 365 service to place a Cloud PC under review are **Storage Account Contributor** and **Storage Blob Data Contributor**. Depending on when your tenant was provisioned, the identity for the Windows 365 service for RBAC will be listed as *Windows 365* whereas older tenants may show *Cloud PC*.

- A Windows 365 Enterprise license.
- An Azure storage account in the same tenant as the Cloud PCs. To create and configure the account, see [Requirements for Azure storage accounts used with Windows 365](requirements-azure-storage-accounts).

## Place a Cloud PC under review

After you create and configure an Azure storage account for Windows 365, use the following steps to place a Cloud PC under review:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) and select **Devices** &gt; **All Devices** &gt; choose a device. ![Screenshot of choose a device](media/place-cloud-pc-under-review/choose-device.png)
2. Select the ellipses (**…**) &gt; **Place cloud PC under review**. [![\[Screenshot of place a Cloud PC under review.](media/place-cloud-pc-under-review/place-cloud-pc-under-review.png)](media/place-cloud-pc-under-review/place-cloud-pc-under-review.png#lightbox)
3. Select the **Subscription**, **Storage account**, and **Access tier**. For guidance on choosing a tier, see [Storage tiers and performance considerations](requirements-azure-storage-accounts#storage-tiers-and-performance-considerations).
4. Under **Access during review**, if you choose

- **Block Access**, the Cloud PC will be immediately powered off so the user can't access the Cloud PC, and then the snapshot will be created. This option is useful in cases where you may want to contain a security threat by shutting down the Cloud PC, and then performing analysis of the snapshot later in an isolated environment.
- **Allow Access**, the Cloud PC user can continue to use the Cloud PC even as you create a snapshot in the storage account.

    ![Screenshot of choose a subscription and storage](media/place-cloud-pc-under-review/subscription-storage.png)

1. Select **Place under review**. Based on the disk size of the Cloud PC and storage account destination region, it can range from minutes to a few hours for each snapshot to be saved to the storage account. For example, it can take up to one hour or more per 128 GB of disk data for a storage account in the same Azure region.

To make the snapshot tamper-evident, you should create a file hash of the snapshot after it's saved in the storage account. One way of creating the file hash is to use the [Get-FileHash](/en-us/powershell/module/microsoft.powershell.utility/get-filehash) cmdlet. For best performance, the Get-FileHash cmdlet should be run against one of the following:

- a copy of the downloaded file
- the snapshot in the Azure storage account from a resource located in the same Azure region

## Remove a Cloud PC from review

Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) and select **Devices** &gt; **All Devices** &gt; choose a device &gt; **…** &gt; **Remove from review**.

## Bulk actions

You can also use Intune’s bulk device actions to place multiple Cloud PCs under review at the same time. For more information, see [Use bulk device actions](/en-us/mem/intune/remote-actions/bulk-device-actions).

Note

Up to 10 Cloud PCs can be placed under review simultaneously. When more than 10 are placed under review at once, requests are queued and timeouts may increase if the request remains in the queue for too long. If you experience timeouts, it's recommended you stagger the requests to allow sufficient time for previous requests to complete first. Completion times depend on the size of the Cloud PC disk and the location and type of your Azure Storage account.

## Management with API

You can use the Graph API to place or remove a Cloud PC from review. For more information, see [managedDevice: setCloudPcReviewStatus](/en-us/graph/api/manageddevice-setcloudpcreviewstatus?view=graph-rest-beta&amp;tabs=http).
