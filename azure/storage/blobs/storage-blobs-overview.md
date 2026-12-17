---
source: https://learn.microsoft.com/azure/storage/blobs/storage-blobs-overview
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "kAY/dLUbAFj3wWi4ApTrCro36gA="
last_modified: Fri, 04 Dec 2026 08:23:54 GMT
learn_updated_at: 2026-05-19T05:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-overview
sha256: bf0fe9cb9d1e873bf6d3e276ba6a3eb74f77b1c18ee32da4febc0efd42d18d6b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# About Blob (object) storage - Azure Storage

Azure Blob Storage is Microsoft's object storage solution for the cloud. Blob Storage is optimized for storing massive amounts of unstructured data. Unstructured data is data that doesn't adhere to a particular data model or definition, such as text or binary data.

## About Blob Storage

Blob Storage is designed for:

- Serving images or documents directly to a browser.
- Storing files for distributed access.
- Streaming video and audio.
- Writing to log files.
- Storing data for backup and restore, disaster recovery, and archiving.
- Storing data for analysis by an on-premises or Azure-hosted service.

Users or client applications can access objects in Blob Storage via HTTP or HTTPS from anywhere in the world. You can access objects in Blob Storage through the [Azure Storage REST API](/en-us/rest/api/storageservices/blob-service-rest-api), [Azure PowerShell](/en-us/powershell/module/az.storage), [Azure CLI](/en-us/cli/azure/storage), or an Azure Storage client library. Client libraries are available for different languages, including:

- [.NET](/en-us/dotnet/api/overview/azure/storage)
- [Java](/en-us/java/api/overview/azure/storage)
- [Node.js](https://github.com/Azure/azure-sdk-for-js/tree/master/sdk/storage)
- [Python](storage-quickstart-blobs-python)
- [Go](https://github.com/Azure/azure-sdk-for-go/tree/main/sdk/storage/azblob)

Clients can also securely connect to Blob Storage by using SSH File Transfer Protocol (SFTP) and mount Blob Storage containers by using the Network File System (NFS) 3.0 protocol.

## About Azure Data Lake Storage

Blob Storage supports Azure Data Lake Storage, Microsoft's enterprise big data analytics solution for the cloud. Azure Data Lake Storage offers a hierarchical file system as well as the advantages of Blob Storage, including:

- Low-cost, tiered storage
- High availability
- Strong consistency
- Disaster recovery capabilities

For more information about Data Lake Storage, see [Introduction to Azure Data Lake Storage](data-lake-storage-introduction).
