---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/azure-data-lake-storage-gen2-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "k9keXGMtqNjqdWQqJC7CcPgy2N8="
last_modified: Sat, 05 Dec 2026 08:29:11 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/azure-data-lake-storage-gen2-troubleshooting
sha256: 5099c3ef8ecf23a2faa71e7b7775c9521af1e4989b58f132fda8e08911414437
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Azure Data Lake Storage Gen2 connector - Microsoft 365 Copilot connectors

The Azure Data Lake Storage Gen2 Microsoft 365 Copilot connector indexes files stored in [Azure Blob Storage](/en-us/azure/storage/blobs/storage-blobs-introduction) and [Azure Data Lake Gen 2 Storage](/en-us/azure/storage/blobs/data-lake-storage-introduction) accounts. This article provides troubleshooting information for common errors that you might encounter when you deploy the Azure Data Lake Storage Gen2 connector.

## Azure Data Lake Storage Gen2 connector troubleshooting

The following table lists common errors and possible resolution steps.

| Configuration step | Error message | Possible resolution |
| --- | --- | --- |
| Connection settings | The connection fails even after allowing the public IP address in the ADLS firewall settings. | Allow access to both the virtual network and the IP address (for disaster recovery purposes) by using the Azure PowerShell `Add-AzStorageAccountNetworkRule` cmdlet. The Azure portal doesn't provide an option to do that. For syntax and examples, see [Add-AzStorageAccountNetworkRule](/en-us/powershell/module/az.storage/add-azstorageaccountnetworkrule). |
| Connection settings | InvalidConfigurationException | Check whether you set up a valid storage for crawls, but later deleted the storage account. |
| Connection settings/crawl | EndpointUnsupportedAccountFeatures (Error code 7010) | Your Azure Data Lake Storage Gen2 account has **BlobStorageEvents** or **SoftDelete** enabled. This endpoint doesn't support these features. Disable **BlobStorageEvents** and **SoftDelete** on your storage account, and then retry the connection. Disabling **SoftDelete** can affect data retention and recovery, so only do this action if it's appropriate for your organization's protection requirements. Re-enable **SoftDelete** after troubleshooting if possible. For details, see [How to fix EndpointUnsupportedAccountFeatures](/en-us/answers/questions/1853681/how-to-fix-the-problem-endpointunsupportedaccount). |
| Test Connection | Test Connection fails | Ensure the ADLS Gen2–enabled storage account has at least one container with at least one file. A connection error is raised if the content doesn't exist. |

To view more error types, in the Microsoft 365 admin center, select **Connectors**. On the **Your Connections** tab, select the connector and then select the **Error** tab. For more information, see [Monitor errors](/en-us/microsoft-365/copilot/connectors/error-responses#monitor-errors).
