---
source: https://learn.microsoft.com/azure/sentinel/datalake/sentinel-lake-connectors
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "X+qsmiB4CiDq1hCCElV5jqKUPeQ="
last_modified: Sat, 05 Dec 2026 09:20:04 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-connectors
sha256: 5a79a4c04df177f065f32fab23349211c21777c5c3a5e986ed4bd53176941bcf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set Up Connectors for the Microsoft Sentinel Data Lake - Microsoft Security

The Microsoft Sentinel data lake mirrors data from Microsoft Sentinel workspaces. When you onboard to Microsoft Sentinel data lake, your existing Microsoft Sentinel data connectors are configured to send data to both the analytics tier - your Microsoft Sentinel workspaces, and mirror the data to the data lake tier for longer term storage. After onboarding, configure your connectors to retain data in each tier according to your requirements.

This article explains how to configure retention and data tiering, manage XDR data, custom log tables, auxiliary log tables, and direct ingestion for the Microsoft Sentinel data lake. For more information on onboarding, see [Onboarding to Microsoft Sentinel data lake](sentinel-lake-onboarding).

## Configure retention and data tiering

After onboarding, you can enable new connectors and configure retention for existing connectors. You can choose to send the data to the analytics tier and mirror the data to the data lake tier or send the data only to the data lake tier. You manage retention and tiering from the connector setup pages, or by using the **Table management** page in the Defender portal. For more information on table management and retention, see [Manage data tiers and retention in Microsoft Defender portal](../manage-data-overview).

[![A diagram showing the analytics and data lake tiers.](media/setting-up-sentinel-data-lake/data-tiers.png)](media/setting-up-sentinel-data-lake/data-tiers.png#lightbox)

When you enable a connector, by default the data is sent to the analytics tier and mirrored in the data lake tier. When you enable Microsoft Sentinel data lake, the mirroring is automatically enabled for all the tables from onboarding forward. Mirrored data in the data lake with the same retention as the analytics tier doesn't incur extra billing charges. Preexisting data in the tables isn't mirrored. The retention of the data lake tier is set to the same value as the analytics tier. You can switch to ingest data to data lake tier only. When you configure to ingest only to the data lake tier, ingestion to the analytics tier stops and the existing data in the analytics tier is retained according to the retention settings.

The data retained in the Archive tier is still available and can be restored by using Search and Restore functionality.

To configure retention and tiering for your connectors, see [Configure data connector](../configure-data-connector).

## Microsoft Sentinel XDR data

By default, Microsoft Defender XDR retains threat hunting data in the Analytics tier for 30 days. This data is always available. Some XDR tables can be ingested into the analytics and data lake tiers by increasing the retention time to more than 30 days. You can also ingest XDR data directly into the data lake tier without the analytics tier. For more information, see [Manage XDR data in Microsoft Sentinel](../manage-table-tiers-retention#manage-xdr-data-in-microsoft-sentinel).

## Understand custom log table support for the Microsoft Sentinel data lake

Microsoft Monitoring Agent(MMA) and Log analytics Agent (CLV1) custom tables aren't mirrored to the data lake.

Tables created by using the Logs Ingestion API or Azure Monitor Agent (AMA) and DCR-based custom tables are mirrored. For more information, see [Logs Ingestion API in Azure Monitor](/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview).

## Auxiliary log tables

When you onboard to both Microsoft Defender and Microsoft Sentinel and then onboard to the data lake, you no longer see auxiliary log tables in Microsoft Defender’s Advanced hunting or in the Microsoft Sentinel Azure portal. The auxiliary table data is available in the data lake and you can query it by using KQL queries or Jupyter notebooks. Find KQL queries under **Microsoft Sentinel** &gt; **Data lake exploration** in the Defender portal.

## Direct ingestion to the data lake

You can ingest data directly into the Microsoft Sentinel data lake without routing it through the analytics tier. This approach is useful when you want to store security data for long-term analysis without the associated analytics tier costs. For more information, see [Direct log ingestion to the Microsoft Sentinel data lake](sentinel-lake-log-ingestion-guidance).
