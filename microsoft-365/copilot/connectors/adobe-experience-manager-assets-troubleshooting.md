---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/adobe-experience-manager-assets-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Et9jEkY0y98bIAz2wTwM+joWgbA="
last_modified: Sat, 05 Dec 2026 08:29:08 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/adobe-experience-manager-assets-troubleshooting
sha256: f7420f15e39e541bf950d6ac2aeec331eb1367d35ffad8b8dc12f5aa0ddeaa87
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Adobe Experience Manager Assets connector - Microsoft 365 Copilot connectors

The Adobe Experience Manager Assets Microsoft 365 Copilot connector integrates Adobe Experience Manager (AEM) Assets content into the Microsoft 365 ecosystem. This integration allows Copilot and Microsoft Search experiences to surface published assets.

This article provides troubleshooting information for common errors that you might encounter when you deploy the connector.

## Adobe Experience Manager Assets connector troubleshooting

You might encounter the following errors when you deploy the connector or when the connector indexes data.

| Deployment step | Error or error message | Possible reason |
| --- | --- | --- |
| Connection settings | Can't authenticate with the data source. | Verify that your Adobe Experience Cloud instance author environment and publish environment URLs are correct and verify that your credentials are valid. |
| Connection settings | Don't have permission to access this data source. | To connect to Adobe Experience Manager Assets and allow the connector to update published assets regularly, you need a technical account with credentials to access published assets and metadata. The technical account is a secure, service-based account for external access. For details, see [Generate access tokens for server-side APIs](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/generating-access-tokens-for-server-side-apis). |
