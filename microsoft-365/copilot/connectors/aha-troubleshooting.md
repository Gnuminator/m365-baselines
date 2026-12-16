---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/aha-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Co/xq//F3d3KzHhmI37MP7wOuik="
last_modified: Sat, 05 Dec 2026 08:29:09 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/aha-troubleshooting
sha256: 09a85606070bf26de6614ba0894ebd459ffd044de1d0ac1e71f680ca7b0e1838
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Aha! connector - Microsoft 365 Copilot connectors

The Aha! Features and Ideas Microsoft 365 Copilot connectors empower your organization to index and search Aha! features and ideas across your enterprise. This article provides troubleshooting information for common errors that you might encounter when you deploy the Aha! connector.

To verify Aha! configuration information to help troubleshoot errors, see [Set up the Aha! service for connector ingestion](aha-admin-setup).

## Aha! connector troubleshooting

The following table lists common issues and steps to resolve them.

| Issue | Possible cause | Resolution |
| --- | --- | --- |
| Authentication fails during setup | Incorrect client ID or client secret | Verify that the client ID and client secret match the values generated in the Aha! OAuth application. Make sure that the redirect URI is correct for your environment (Enterprise or Government). |
| Connector can't access Aha! data | Network restrictions or IP allow list not configured | Confirm that Microsoft 365 Copilot Connector IP addresses are added to the allow list in Aha! under **Account** &gt; **Security and single sign-on** &gt; **IP address–based access control**. |
| Data not indexing after deployment | Crawl frequency settings or authorization incomplete | Check that the connector is authorized in the Microsoft 365 admin center. Review sync settings for incremental and full crawl intervals. |
| Limited or missing properties in search results | Schema not configured or properties removed | Verify property mappings in **Custom setup**. Make sure that required properties (such as `name`, `description`, and `status`) are included and correctly labeled. |
| OAuth authorization errors | Redirect URI mismatch | Confirm that the redirect URI entered in Aha! matches the Microsoft 365 environment: `https://gcs.office.com/v1.0/admin/oauth/callback` (Enterprise) or `https://gcsgcc.office.com/v1.0/admin/oauth/callback` (Government). |
