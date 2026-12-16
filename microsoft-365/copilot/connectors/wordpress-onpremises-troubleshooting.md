---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/wordpress-onpremises-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "R/wjsP3+Hw553Dk/Aaxh2OlX2Pc="
last_modified: Sat, 05 Dec 2026 08:29:52 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/wordpress-onpremises-troubleshooting
sha256: d204c2fbb7a9b562c1a22e630038d9fb59aef6e28db2f644a1df3ddd27d801e3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the WordPress.org connector - Microsoft 365 Copilot connectors

With the WordPress.org Microsoft 365 Copilot connector for WordPress.org websites, your organization can index published posts and pages so users can discover that content in Microsoft 365 Copilot and Microsoft Search experiences. After you configure the connector and index content, end users can search for those published posts and pages from Copilot and Microsoft Search clients.

This article provides troubleshooting information for common errors that you might encounter when you deploy the WordPress.org connector.

## WordPress.org connector troubleshooting

The following table lists common errors and how to resolve them.

| Deployment step | Error or error message | Possible reason | Resolution |
| --- | --- | --- | --- |
| Connection settings | Can't authenticate with the data source. | The WordPress.org–built website URL or credentials are incorrect, or application passwords aren’t enabled. | Verify the site URL, confirm **basic authentication** is configured, and use an admin account with a valid **application password** for REST API access. |
| Connection settings | Don't have permission to access this data source. | The account used doesn’t have privileges to create or use application passwords. | Use a WordPress admin account that can create and manage **application passwords**; then reenter credentials for the connector. |
| Graph connector agent | Unable to select or use the Graph connector agent; connection fails. | The **Microsoft Graph connector agent** isn’t installed, configured, or can’t reach the WordPress.org instance. | Install the agent, select the correct configuration in the connector, and ensure network connectivity from the agent host to your WordPress.org site. Restart the agent if needed. |
| Content ingestion filters | Expected pages or posts are missing from results. | Index filters are too restrictive (for example, indexing **posts** only or limiting to certain **categories**). | Review ingestion filters, include both **posts** and **pages** if desired, and expand category selections. Use **Preview results** to validate. |
| Sync schedule | Content isn’t updating on the expected cadence. | Crawl schedules aren’t aligned with business needs. | Check **incremental crawl** (default: every 15 minutes) and **full crawl** (default: every day) and adjust the schedules in **Custom setup**. |
| Throughput and performance | Crawl is slow or throttled. | WordPress REST API rate limits are constraining ingestion. | Increase allowed request rates (for example, &gt;50 requests/second) if server capacity permits, or stagger crawls to reduce contention. |
