---
source: https://learn.microsoft.com/azure/defender-for-cloud/defender-for-sql-introduction
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "RLNOPOdw4Hxub/3OjLpTzZRKwco="
last_modified: Sat, 05 Dec 2026 09:18:40 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-sql-introduction
sha256: 81c312f23b9361f60aaecdfc253ab7d2634d281d5330f16e45d8b66d074f6ac7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Benefits and Features of Defender for Azure SQL Databases - Microsoft Defender for Cloud

In Microsoft Defender for Cloud, the *Defender for Azure SQL Databases* plan within Defender for Databases helps you discover and mitigate potential [database vulnerabilities](sql-azure-vulnerability-assessment-overview). It alerts you to anomalous activities that might indicate a threat to your databases.

When you enable Defender for Azure SQL Databases, all supported resources within the subscription are protected. Future resources that you create on the same subscription will also be protected. For information about billing, see the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/). You can also [estimate costs with the Defender for Cloud cost calculator](cost-calculator).

Defender for Azure SQL Databases helps protect read/write replicas of:

- Azure SQL [single databases](/en-us/azure/azure-sql/database/single-database-overview) and [elastic pools](/en-us/azure/azure-sql/database/elastic-pool-overview).
- [Azure SQL managed instances](/en-us/azure/azure-sql/managed-instance/sql-managed-instance-paas-overview).
- [Azure Synapse Analytics (formerly Azure SQL Data Warehouse) dedicated SQL pools](/en-us/azure/synapse-analytics/sql-data-warehouse/sql-data-warehouse-overview-what-is).

Defender for Azure SQL Databases helps protect the following SQL Server products:

- SQL Server version 2012, 2014, 2016, 2017, 2019, and 2022
- [SQL Server on Azure Virtual Machines](/en-us/azure/azure-sql/virtual-machines/windows/sql-server-on-azure-vm-iaas-what-is-overview)
- [SQL Server enabled by Azure Arc](/en-us/sql/sql-server/azure-arc/overview)

## Benefits

### Vulnerability assessment

Defender for Azure SQL Databases discovers, tracks, and helps you fix potential database vulnerabilities. These vulnerability assessment scans provide an overview of your SQL machines' security state and details of any security findings, including anomalous activities that could indicate threats to your databases. [Learn more about the vulnerability assessment](sql-azure-vulnerability-assessment-overview).

### Threat protection

Defender for Azure SQL Databases uses [Advanced Threat Protection](/en-us/azure/azure-sql/database/threat-detection-overview) to continuously monitor your SQL servers for threats like:

- **Potential SQL injection attacks**: For example, vulnerabilities detected when applications generate a faulty SQL statement in the database.
- **Anomalous database access and query patterns**: For example, an abnormally high number of failed sign-in attempts with different credentials (a brute force attack).
- **Suspicious database activity**: For example, a legitimate user accessing a SQL server from a breached computer that communicated with a crypto-mining command and control (C&C) server.

Defender for Azure SQL Databases provides action-oriented security alerts in Defender for Databases. These alerts include details of the suspicious activity, guidance on how to mitigate the threats, and options for continuing your investigations by using Microsoft Sentinel. [Learn more about the security alerts for SQL servers](alerts-sql-database-and-azure-synapse-analytics).
