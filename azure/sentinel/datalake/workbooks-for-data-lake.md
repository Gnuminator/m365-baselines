---
source: https://learn.microsoft.com/azure/sentinel/datalake/workbooks-for-data-lake
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "PPHxTdZwSy1MkCBT9prlvCSQzc0="
last_modified: Sat, 05 Dec 2026 09:20:08 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/workbooks-for-data-lake
sha256: d8367b85eeb0557937dc9098d3498781883d270c94edb1493c6e9744b348d6aa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Workbooks for Microsoft Sentinel Data Lake - Microsoft Security

Microsoft Sentinel workbooks let SOC teams visualize and monitor security data directly from the data lake. Analysts use KQL (Kusto Query Language) to query the lake without duplicating or transforming data. Select Sentinel data lake as the data source in a workbook to run the same queries used for investigations and hunting. Then render results as interactive charts and tables for monitoring and reporting. Running workbook queries directly against the Sentinel data lake keeps analytics consistent across queries, supports longer data retention, and scales with high-volume historical data. Consistent analytics, longer data retention, and high-volume scalability make workbooks ideal for threat hunting, trend analysis, and executive dashboards.

This article walks you through the process of creating workbooks for using Microsoft Sentinel data lake as the data source. For more information on using workbooks with Sentinel, see [Visualize and monitor your data by using workbooks in Microsoft Sentinel](/en-us/azure/sentinel/monitor-your-data?tabs=defender-portal).

Query performance matters because workbook visuals can autorefresh and run many times. Add time filters, summarize results, and project only the columns you need. Adding time filters, summarizing results, and projecting only the required columns prevent queries from scanning too much historical data. Well-scoped queries keep dashboards fast while still using long-term data for analysis.

## Create a workbook with Microsoft Sentinel data lake as the data source

Follow these steps to create a workbook that uses Microsoft Sentinel data lake as its data source:

1. In the Defender portal, go to **Microsoft Sentinel** &gt; **Threat management** &gt; **Workbooks**.
2. Select the cube icon in the top right corner to select the workspaces you want to store your workbooks.
3. Select **Add workbook**.

    [![Screenshot of a workbook in edit mode with the query editor open.](media/workbooks-for-data-lake/add-workbook.png)](media/workbooks-for-data-lake/add-workbook.png#lightbox)

    A new workbook opens with a basic query and a par chart visual.
4. Select the **Edit**.

    [![Screenshot of a new workbook with basic query and chart visual.](media/workbooks-for-data-lake/edit-new-workbook.png)](media/workbooks-for-data-lake/edit-new-workbook.png#lightbox)
5. Under the chart, select **Add**, and then select **Add data source and visualization**.

    [![Screenshot of the Add data source and visualization button in a Microsoft Sentinel workbook.](media/workbooks-for-data-lake/add-data-source-and-visualization.png)](media/workbooks-for-data-lake/add-data-source-and-visualization.png#lightbox)
6. Select **Sentinel data lake** as the data source.
7. Select the workspace containing your SignInLogs table in the data lake.
8. Paste the following KQL into the query editor:

    ```kql
    AWSCloudTrail
    | where isnotempty(ErrorCode)
    | summarize FailedEvents = count()
        by bin(TimeGenerated, 1h), SourceIpAddress, UserIdentityPrincipalid
    | where FailedEvents > 3
    | summarize FailedEvents = sum(FailedEvents) by UserIdentityPrincipalid
    | top 10 by FailedEvents
    ```
9. Under **Visualization** select **Bar chart**.
10. Select **Run query** to visualize the results.
11. Select **Done editing** to exit edit mode and view your visual.

    [![Screenshot showing the editing of a new query and visualization.](media/workbooks-for-data-lake/edit-new-query.png)](media/workbooks-for-data-lake/edit-new-query.png#lightbox)

    This visual shows the top 10 AWS principal identities with the most failed API calls in AWSCloudTrail logs. Failed events are counted and filtered to show identities with repeated errors. Use the failed-events bar chart to spot suspicious or misconfigured identities that produce unusual failure patterns.

    Note

    The **Visualization** type **Set by query** isn't supported.

    Relative time ranges such as `> ago(10d) ` work for up to 90 days. Absolute time ranges follow your data retention policy.
12. On the workbook page, select **Done editing**.
13. Select **Save** to save the workbook to your library, giving your workbook a name and location.
14. You can view your saved workbook in the list of workbooks, and select it to view the visualizations you created. You can also edit the workbook at any time to update the queries or visuals.

[![Screenshot showing the list of saved workbooks in Microsoft Sentinel.](media/workbooks-for-data-lake/saved-workbooks.png)](media/workbooks-for-data-lake/saved-workbooks.png#lightbox)
