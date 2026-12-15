---
source: https://learn.microsoft.com/azure/sentinel/restore
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "xqej17klj2SBILP3n2B13TzpoVE="
last_modified: Sat, 05 Dec 2026 09:20:30 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/restore
sha256: 1c7d1878bdf9a27c9201a6abb237a431e5248a7cd05471db44fedbb387db0848
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Restore archived logs from search - Microsoft Sentinel

When you need to investigate historical security data that has been moved to long-term storage, you can restore archived logs to make them available for high-performance queries and analytics. This article walks you through how to restore archived log data in Microsoft Sentinel, view the restored results, and delete restored tables when you no longer need them.

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](/en-us/defender-xdr/isoc-overview).

## Prerequisites

Restoring archived log data in Microsoft Sentinel relies on the Azure Monitor restore capability. Before you begin, review the requirements and limitations in [Restore in Azure Monitor](/en-us/azure/azure-monitor/logs/restore).

## Restore archived log data

To restore archived log data in Microsoft Sentinel, specify the table and time range for the data you want to restore. Within a few minutes, the log data is available within the Log Analytics workspace. Then you can use the data in high-performance queries that support full Kusto Query Language (KQL).

Restore archived data directly from the **Search** page or from a saved search.

1. In the [Defender portal](https://security.microsoft.com/), the **Search** page is at the Microsoft Sentinel root level. In Microsoft Sentinel, select **Search**. In the [Azure portal](https://portal.azure.com), the **Search** page is listed under **General**.
2. Restore log data using one of the following methods:

    - Select ![](media/restore/restore-button.png)**Restore** at the top of the page. In the **Restoration** pane on the side, select the table and time range you want to restore, and then select **Restore at the bottom of the pane**.
    - Select **Saved searches**, locate the search results you want to restore, and then select **Restore**. If you have multiple tables, select the one you want to restore and then select **Actions &gt; Restore** in the side pane. For example:

        ![Screenshot of restoring a specific site search.](media/restore/restore-azure.png)
3. Wait for the log data to be restored. View the status of your restoration job by selecting on the **Restoration** tab.

## View restored log data

View the status and results of the log data restore by going to the **Restoration** tab. You can view the restored data when the status of the restore job shows **Data Available**.

1. In Microsoft Sentinel, select **Search** &gt; **Restoration**.
2. When your restore job is complete and the status is updated, select the table name and review the results.

    In the [Azure portal](https://portal.azure.com), results are shown in the **Logs** query page. In the [Defender portal](https://security.microsoft.com/), results are shown in the **Advanced hunting** page.

    For example:

    ![Screenshot that shows the logs query pane with the restored table results.](media/restore/restored-data-logs-view.png)

    The **Time range** is set to a custom time range that uses the start and end times of the restored data.

## Delete restored data tables

To save costs, we recommend you delete the restored table when you no longer need it. When you delete a restored table, the underlying source data isn't deleted.

1. In Microsoft Sentinel, select **Search** &gt; **Restoration** and identify the table you want to delete.
2. Select **Delete** for that table row to delete the restored table.
