---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/coda-enterprise-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "va0cb5KnKLVe4EtwkJ9My7tiZ18="
last_modified: Sat, 05 Dec 2026 04:16:50 GMT
learn_updated_at: 2026-10-16T14:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/coda-enterprise-troubleshooting
sha256: adcf6601089dd4a3f64b702bb5ee5ac75841e1da1d610ecaa27d01dd5aa67c46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Superhuman Docs Enterprise connector troubleshooting - Microsoft 365 Copilot connectors

The Superhuman Docs Enterprise connector enables your organization to index documents and pages from Superhuman Docs Enterprise. This article provides troubleshooting information for common issues you might encounter when you deploy or use the Superhuman Docs Enterprise connector.

## Superhuman Docs Enterprise connector troubleshooting

The following table lists common issues and recommended troubleshooting steps.

| Issue | Explanation | Recommended steps |
| --- | --- | --- |
| Unsupported Superhuman Docs edition | The connector supports only the Superhuman Docs Enterprise edition. Free, Pro, and Team editions aren't supported due to Superhuman Docs API limitations. | Verify that your Superhuman Docs environment is licensed for the Enterprise edition. Confirm with your Superhuman Docs admin or Superhuman support. |
| API token errors | API tokens might be missing, invalid, or associated with insufficient permissions. | Ensure a Superhuman Docs Org Admin generated the API token. Confirm the token was created under **Account settings** &gt; **API settings**. Use the default token scopes (Doc or table, Read and write). |
| Large documents not indexed | Documents over 125 MB can't be exported through the Superhuman Docs API. | Reduce document size to under 125 MB or split large documents into multiple smaller files. |
| High API usage or rate limiting | Superhuman Docs imposes API limits per user/IP, which might affect large indexing operations. | Apply a content filter to limit the time range of indexed items. Consider setting up multiple connections to distribute the load. |
| Missing or incomplete search results | Content might be excluded due to time range settings, permissions, or sync intervals. | Verify content filters under **Custom setup** &gt; **Data** &gt; **Content filter**. Confirm permissions and identity mapping settings. Review incremental and full crawl frequency settings. |
| Incorrect user access in search results | Users might see content they should or shouldn't have access to. | Review Access permissions settings. Confirm identity mapping alignment between Superhuman Docs email IDs and Microsoft Entra UPNs. Provide a custom mapping formula if needed. |
| Slow indexing or delayed updates | Full and incremental crawl settings might affect how quickly updates appear. | Check **Custom setup &gt; Crawl**. Adjust incremental crawl frequency if freshness is a priority. |
