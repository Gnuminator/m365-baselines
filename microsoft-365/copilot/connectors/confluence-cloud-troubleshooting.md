---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/confluence-cloud-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "2Yg6T/xssVUjcJEglvWRerfezvk="
last_modified: Sat, 05 Dec 2026 08:29:16 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/confluence-cloud-troubleshooting
sha256: 0b7166aac4cf0d98e59fa729aeb6a913cf629fbb6771154e7d81a79bad1699c8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Confluence Cloud connector - Microsoft 365 Copilot connectors

The Confluence Cloud Microsoft 365 Copilot connector integrates Confluence content into Microsoft 365, enabling Copilot and Microsoft Search to surface relevant wiki pages, blogs, and attachments directly within apps like Teams, Outlook, and SharePoint.

The article provides troubleshooting information for common errors that you might encounter when you deploy the Confluence Cloud connector.

To verify Confluence Cloud configuration information to help troubleshoot errors, see [Set up the Confluence Cloud service for connector ingestion](confluence-cloud-admin-setup).

## Confluence Cloud connector troubleshooting

You might encounter the following errors when you deploy the Confluence Cloud connector or when the connector indexes data.

| Deployment step | Error or error message | Possible reason |
| --- | --- | --- |
| Connection settings | The request is malformed or incorrect. | Incorrect Confluence site URL. |
| Connection settings | Unable to reach the Confluence cloud service for your Confluence site. | Incorrect Confluence site URL. |
| Connection settings | The client doesn't have permission to perform the action. | Invalid API token provided for Basic auth. |
| Select properties | No error message and no preview results. | Verify that your [CQL query](confluence-cloud-admin-setup#set-up-cql-for-advanced-search) is valid. |
