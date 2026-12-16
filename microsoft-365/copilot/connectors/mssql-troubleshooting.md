---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/mssql-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "NHmNlYRpx6Ar7KzUjSnbYUuPqLI="
last_modified: Sat, 05 Dec 2026 08:29:38 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/mssql-troubleshooting
sha256: 00f1bf1a0be94cb1f390ea7aec20d13994c50a137912a5fc12c135e46ae06c98
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the Azure SQL and Microsoft SQL Server connectors - Microsoft 365 Copilot connectors

The Azure SQL and Microsoft SQL Server connectors index database records from on-premises SQL Server databases and Azure SQL instances into Microsoft 365 Copilot and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when you deploy the Azure SQL and Microsoft SQL Server connectors.

To verify Azure SQL or Microsoft SQL Server configuration information to help troubleshoot errors, see [Set up the Azure SQL and Microsoft SQL Server services](mssql-admin-setup).

## Azure SQL and Microsoft SQL Server connector troubleshooting

| Configuration step | Error message | Possible reasons |
| --- | --- | --- |
| Full crawl | `Error from database server: A transport-level error has occurred when receiving results from the server.` | Arises due to network issues. Check network logs by using [Microsoft Network Monitor](https://www.microsoft.com/download/details.aspx?id=4865) and contact Microsoft customer support. |
| Full crawl | `Column column_name returned from full crawl SQL query contains non-alphanumeric character` | The SELECT clause column names can't contain nonalphanumeric characters, such as underscores. Use aliases to rename columns and remove nonalphanumeric characters (Example: `SELECT column_name AS columnName`). |
