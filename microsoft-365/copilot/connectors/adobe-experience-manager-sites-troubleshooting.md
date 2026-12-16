---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-sites-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "e+eoJYuWpBkSCV5bxBZoe3S33lo="
last_modified: Sat, 05 Dec 2026 08:29:08 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/adobe-experience-manager-sites-troubleshooting
sha256: 414f3e15a2e536f4bbda60e5905b0924e7b71a01f91cbf9499931dd8f34a6124
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Adobe Experience Manager Sites connector - Microsoft 365 Copilot connectors

By using the Adobe Experience Manager Sites Microsoft 365 Copilot connector, your organization can index published webpages from Adobe Experience Manager (AEM) Sites so people can discover and use them across Microsoft 365 Copilot and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when you deploy the Adobe Experience Manager Sites connector or when the connector indexes data.

## Adobe Experience Manager Sites connector troubleshooting

You might encounter the following errors during connector deployment or indexing.

| Deployment step | Error or error message | Possible reason |
| --- | --- | --- |
| Connection settings | Can't authenticate with the data source. | Verify that your Adobe Experience Cloud instance author and publish environment URLs are correct and that your credentials are valid. |
| Connection settings | Don't have permission to access this data source. | Make sure that you have an Adobe Experience Manager Sites technical account with credentials to access published webpages and metadata. The technical account is a secure, service-based account for external access. For more information, see [Generate access tokens for server-side APIs](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/generating-access-tokens-for-server-side-apis#generate-a-jwt-token-and-exchange-it-for-an-access-token). |
| Indexing | Pages not appearing in Copilot or Microsoft Search. | Check ingestion filters for path or regex exclusions. Excluded paths take priority over included paths. Also verify crawl schedules for incremental and full crawls. |
| Indexing | Incorrect or missing property values. | Review property schema settings under **Manage properties**. Make sure that properties are marked as searchable, queryable, or retrievable as needed. |
