---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/azure-file-share-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "6Os1vODQI89YkHpYw6ca4MIMYwI="
last_modified: Sat, 05 Dec 2026 08:29:13 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/azure-file-share-troubleshooting
sha256: ca628683277147ad1e64600bc18c4782f5624bc06433ff4b4bd8007fcaf41098
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure File Share connector troubleshooting - Microsoft 365 Copilot connectors

The Azure File Share Microsoft 365 Copilot connector integrates Azure File Share content into Microsoft 365, so Microsoft 365 Copilot and Microsoft Search experiences can surface relevant files and folders directly in apps like Teams, Outlook, and SharePoint. This article provides troubleshooting information for common errors that you might encounter when you deploy the Azure File Share connector.

## Azure File Share connector troubleshooting

The following table lists common issues and troubleshooting steps.

| Issue | Cause | Resolution |
| --- | --- | --- |
| **Files or folders not appearing in Copilot or Microsoft Search** | The Microsoft Graph Connector Agent account lacks New Technology File System (NTFS) read permissions on some directories. | Make sure that the user account used to mount the Azure File Share and run the Microsoft Graph Connector Agent has read access to all directories and files under the source folder paths. |
| **Connector does not index content beyond a certain size** | The connector indexes files up to 100 MB with up to 4 MB of extracted text. Larger files or oversized text extracts are skipped. | Reduce file size or divide content into smaller documents to ensure indexing. |
| **Some file types are not searchable** | Only Office documents, PDFs, text files, and JSON files are supported. Nontext formats (such as images or videos) are excluded by default. | Convert nontext content to supported formats if necessary. |
| **Users see fewer results than expected** | The connector enforces NTFS access control lists (ACLs), so items not accessible to a specific user don’t appear. | Review NTFS permissions, ensure access alignment with Microsoft Entra ID identities, or adjust access trimming (if appropriate). |
| **Slow crawl performance or long delays between updates** | Crawl performance depends on file size, content type, and network conditions of the environment where Microsoft Graph Connector Agent is deployed. | Review network throughput, examine Microsoft Graph Connector Agent host performance, or reduce volume of low-value content. |
| **Agent authentication issues** | The wrong credentials were used for mounting the file share or configuring the agent. | Verify that the same credentials are used for all three operations: mounting the share, running the Microsoft Graph Connector Agent, and configuring the connector in the admin center. |
