---
source: https://learn.microsoft.com/azure/azure-monitor/visualize/tutorial-logs-dashboards
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "EaKHQJyTOvnZtSrICaWYP0CkXfE="
last_modified: Mon, 14 Dec 2026 23:48:45 GMT
learn_updated_at: 2026-04-02T22:17:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/visualize/tutorial-logs-dashboards
sha256: 2551f5658051bb2f1647f1faeb5a0e3995d6cb13885a7df9c87d5af328119360
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and share dashboards that visualize data in Azure Monitor Logs - Azure Monitor

Log Analytics dashboards can visualize all of your saved log queries. Visualizations let you find, correlate, and share IT operational data in your organization. This tutorial shows how to create a shared dashboard, based on log query, which can to be accessed by your IT operations support team. You learn how to:

- Create a shared dashboard in the Azure portal.
- Visualize a performance log query.
- Add a log query to a shared dashboard.
- Customize a tile in a shared dashboard.

To complete the example in this tutorial, you must have an existing virtual machine [connected to the Log Analytics workspace](../vm/monitor-virtual-machine).

Tip

In this tutorial, you create a dashboard based on a simple query on the `Perf` table. For more complex queries on large data sets or long time ranges, use [summary rules](../logs/summary-rules) to aggregate the data you want to visualize. Summary rules aggregate data from one or more tables as the data arrives at your Log Analytics workspace. Visualizing the aggregated data directly from a custom table of summarized data, instead of querying raw data from one or more tables, improves query performance and reduces query errors and timeouts.

## Sign in to the Azure portal

Sign in to the [Azure portal](https://portal.azure.com).

## Create a shared dashboard

Select **Dashboard** to open your default [dashboard](/en-us/azure/azure-portal/azure-portal-dashboards). Your dashboard will look different from the following example.

[![Screenshot that shows an Azure portal dashboard.](media/tutorial-logs-dashboards/log-analytics-portal-dashboard.png)](media/tutorial-logs-dashboards/log-analytics-portal-dashboard.png#lightbox)

Here you can bring together operational data that's most important to IT across all your Azure resources, including telemetry from Azure Log Analytics. Before we visualize a log query, let's first create a dashboard and share it. We can then focus on our example performance log query, which will render as a line chart, and add it to the dashboard.

Note

The following chart types are supported in Azure dashboards by using log queries:

- `areachart`
- `columnchart`
- `piechart` (will render in dashboard as a donut)
- `scatterchart`
- `timechart`

To create a dashboard, select **New dashboard**.

[![Screenshot that shows creating a new dashboard in the Azure portal.](media/tutorial-logs-dashboards/log-analytics-create-dashboard-01.png)](media/tutorial-logs-dashboards/log-analytics-create-dashboard-01.png#lightbox)

This action creates a new, empty, private dashboard. It opens in a customization mode where you can name your dashboard and add or rearrange tiles. Edit the name of the dashboard and specify **Sample Dashboard** for this tutorial. Then select **Done customizing**.[![Screenshot that shows saving a customized Azure dashboard.](media/tutorial-logs-dashboards/log-analytics-create-dashboard-02.png)](media/tutorial-logs-dashboards/log-analytics-create-dashboard-02.png#lightbox)

When you create a dashboard, it's private by default, so you're the only person who can see it. To make it visible to others, select **Share**.

[![Screenshot that shows sharing a new dashboard in the Azure portal.](media/tutorial-logs-dashboards/log-analytics-share-dashboard.png)](media/tutorial-logs-dashboards/log-analytics-share-dashboard.png#lightbox)

Choose a subscription and resource group for your dashboard to be published to. For convenience, you're guided toward a pattern where you place dashboards in a resource group called **dashboards**. Verify the subscription selected and then select **Publish**. Access to the information displayed in the dashboard is controlled with [Azure role-based access control](/en-us/azure/role-based-access-control/role-assignments-portal).

## Visualize a log query

[Log Analytics](../logs/log-analytics-overview) is a dedicated portal used to work with log queries and their results. Features include the ability to edit a query on multiple lines and selectively execute code. Log Analytics also uses context-sensitive IntelliSense and Smart Analytics.

In this tutorial, you'll use Log Analytics to create a performance view in graphical form and save it for a future query. Then you'll pin it to the shared dashboard you created earlier.

Open Log Analytics by selecting **Logs** on the Azure Monitor menu. It starts with a new blank query.

[![Screenshot that shows the home page.](media/tutorial-logs-dashboards/homepage.png)](media/tutorial-logs-dashboards/homepage.png#lightbox)

Enter the following query to return processor utilization records for both Windows and Linux computers. The records are grouped by `Computer` and `TimeGenerated` and displayed in a visual chart. Select **Run** to run the query and view the resulting chart.

```Kusto
Perf
| where CounterName == "% Processor Time" and ObjectName == "Processor" and InstanceName == "_Total"
| summarize AggregatedValue = avg(CounterValue) by bin(TimeGenerated, 1hr), Computer
| render timechart
```

Save the query by selecting **Save**.

[![Screenshot that shows how to save a query and pin it to a dashboard.](media/tutorial-logs-dashboards/save-query.png)](media/tutorial-logs-dashboards/save-query.png#lightbox)

In the **Save Query** control panel, provide a name such as **Azure VMs - Processor Utilization** and a category such as **Dashboards**. Select **Save**. This way you can create a library of common queries that you can use and modify. Finally, pin this query to the shared dashboard you created earlier. Select the **Pin to dashboard** button in the upper-right corner of the page and then select the dashboard name.

Note

**Multi-scope pinning**: You can pin queries to a dashboard from multiple resources, but only if they are of the *same resource type*.

**Edit mode limitation**: Changing the query scope while the dashboard tile is in **Edit** mode is *not supported*.

Now that we have a query pinned to the dashboard, you'll notice that it has a generic title and comment underneath it.

[![Screenshot that shows an Azure dashboard sample.](media/tutorial-logs-dashboards/log-analytics-modify-dashboard-01.png)](media/tutorial-logs-dashboards/log-analytics-modify-dashboard-01.png#lightbox)

Rename the query with a meaningful name that can be easily understood by anyone who views it. Select **Edit** to customize the title and subtitle for the tile, and then select **Update**. A banner appears that asks you to publish changes or discard. Select **Save a copy**.

[![Screenshot that shows a completed configuration of a sample dashboard.](media/tutorial-logs-dashboards/log-analytics-modify-dashboard-02.png)](media/tutorial-logs-dashboards/log-analytics-modify-dashboard-02.png#lightbox)

Tip

To learn more about using Log Analytics, see [Log Analytics tutorial](../logs/log-analytics-tutorial).
