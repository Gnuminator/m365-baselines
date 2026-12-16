---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/egnyte-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GL0YgcD/KJfMzatho6i/KrOPTIw="
last_modified: Sat, 05 Dec 2026 08:29:21 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/egnyte-troubleshooting
sha256: 2b629984d81fb12b4c9db583aa0f39e9c4ee4d2c9d0589b0fad33eaf6369a325
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Egnyte connector troubleshooting - Microsoft 365 Copilot connectors

The Egnyte Microsoft 365 Copilot connector integrates your Egnyte content into Microsoft 365 so that Copilot and Microsoft Search can surface files and insights directly within experiences such as Teams, Outlook, and SharePoint. This article provides troubleshooting guidance for common issues you might encounter when you deploy or use the Egnyte connector.

To verify Egnyte configuration settings during troubleshooting, see [Set up the Egnyte service for Egnyte connector ingestion](egnyte-admin-setup).

## Egnyte connector troubleshooting

The following table lists common errors and recommended troubleshooting steps.

| Error | Troubleshooting steps |
| --- | --- |
| **Can't reach this instance URL** | The instance URL is unreachable. Verify that the URL is correct in the Egnyte developer portal and that it’s accessible from your network. |
| **No valid app info found for API key** | The Client ID is incorrect or no longer valid. Copy the correct Client ID from the Egnyte developer portal and update your connector settings. |
| **InvalidConnectionCredentials** | Credentials are rejected due to invalid values. Reenter the Client ID and Secret in the Microsoft 365 admin center and verify that the app has the correct permission scopes in the Egnyte developer portal. |
| **Crawling failed with error code 9009** | This error commonly indicates that your Egnyte API rate limit was reached. Request a rate‑limit increase from Egnyte, then retry the crawl. |
| **Crawling failed with error code 3002** | A file contains annotations that are too large to ingest, resulting in a Request Payload is Too Large error. This is a known platform issue that's being addressed. |
| **Incorrect request type GET for resource owner flow** | This error can occur if the API key is registered under the wrong flow. Ensure the API key is created as a **Publicly Available Application (Implicit Grant Flow)**. Contact Egnyte support if the key needs to be corrected. |
