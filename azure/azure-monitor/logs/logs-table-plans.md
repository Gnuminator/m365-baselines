---
source: https://learn.microsoft.com/azure/azure-monitor/logs/logs-table-plans
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "UCQxWfLrXzZ37cedR1QV5JAGFO4="
last_modified: Mon, 14 Dec 2026 18:19:45 GMT
learn_updated_at: 2026-09-21T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-table-plans
sha256: 198d2ac6f9a3530201cf6ea42a17e91439ba188f86fca8a126db9974cafc084b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure a Table Plan in a Log Analytics Workspace - Azure Monitor

Log Analytics workspaces store any type of log for any purpose. They support three types of table plans to accomplish this goal:

| Table plan | Example purpose |
| --- | --- |
| **Analytics** | Continuous monitoring and latency-sensitive analysis |
| **Basic** | Troubleshooting and incident response |
| **Auxiliary / Lake** | High-volume, verbose data for long-term, inexpensive storage and aggregated data trends |

Review the table plan selection criteria in [Table plans](data-platform-logs#table-plans), and then use the following steps to configure the table.

## Permissions required

| Action | Permissions required |
| --- | --- |
| View table plan | `Microsoft.OperationalInsights/workspaces/tables/read` permissions to the Log Analytics workspace, as provided by the [Log Analytics Reader built-in role](manage-access#log-analytics-reader), for example |
| Set table plan | `Microsoft.OperationalInsights/workspaces/write` and `microsoft.operationalinsights/workspaces/tables/write` permissions to the Log Analytics workspace, as provided by the [Log Analytics Contributor built-in role](manage-access#log-analytics-contributor), for example |

## Set the table plan

Set a custom table's plan when you [create it](create-custom-table). Azure tables default to the Analytics plan. Change the plan for any table after it's created based on these criteria:

- All tables support the **Analytics** plan.
- All DCR-based custom tables support all plans.
- Azure table support for **Basic** and **Auxiliary / Lake** plans varies by table. For more information, see [Logs table feature support](../reference/tables-features).

## Change the table plan

Change your table plans to accommodate your data usage and analysis needs. Consider the [feature support of the table plan](data-platform-logs#table-feature-comparison) you switch to and the considerations listed here:

| Original table plan | Table plan change | Considerations |
| --- | --- | --- |
| **Basic** or **Auxiliary / Lake** | **Analytics** | You get the full set of features and capabilities in Azure Monitor Logs but the cost increases. |
| **Analytics** | **Basic** if the table supports those plans | - Extra billing for queries including [summary rule queries](summary-rules#summary-rule-pricing-model).- **Summary rules** break if the rule uses resource query scope. - Total retention period doesn't change, but data older than 30 days is treated as long-term retention. |
| **Analytics** | **Auxiliary / Lake** if the table supports those plans | - **Alerts** stop working for that table. - Extra billing for queries including [summary rule queries](summary-rules#summary-rule-pricing-model).- **Summary rules** break if the rule uses resource query scope. |

Note

Table plan updates are limited to one switch per table per week.

The following examples show how to update a table's plan.

# [Azure portal](#tab/portal)
1. From the **Log Analytics workspaces** menu, select **Tables**.

    The **Tables** screen lists all the tables in the workspace.
2. Select the context menu for the table you want to configure and select **Manage table**.

    [![Screenshot that shows the Manage table button for one of the tables in a workspace.](media/logs-table-plans/manage-common-security-log-table.png)](media/logs-table-plans/manage-common-security-log-table.png#lightbox)
3. From the **Table plan** dropdown on the table configuration screen, select **Analytics**, **Basic**, or **Auxiliary / Lake**.

    The **Table plan** dropdown shows the plans available for the selected table.

    [![Screenshot that shows the table plan update options, including data retention settings for the table configuration screen.](media/logs-table-plans/change-azure-table-plan-portal.png)](media/logs-table-plans/change-azure-table-plan-portal.png#lightbox)
4. Select **Save**.

# [Azure CLI](#tab/cli)
The following Azure CLI example uses the [`az monitor log-analytics workspace table update`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-update) command. It updates the table plan by using the `--plan` parameter, set to `Analytics` or `Basic`.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
tableName="<TableName>"

# Update the table plan
az monitor log-analytics workspace table update \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --name "$tableName" \
  --plan Analytics
```

# [Azure PowerShell](#tab/powershell)
The following Azure PowerShell example uses the [`Update-AzOperationalInsightsTable`](/en-us/powershell/module/az.operationalinsights/update-azoperationalinsightstable) cmdlet. It updates the table plan by using the `Plan` parameter, set to `Analytics` or `Basic`.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"
$tableName = "<TableName>"

# Update the table plan
$updateAzOperationalInsightsTableParams = @{
    ResourceGroupName = $resourceGroupName
    WorkspaceName     = $workspaceName
    TableName         = $tableName
    Plan              = "Basic"
}

Update-AzOperationalInsightsTable @updateAzOperationalInsightsTableParams
```

# [REST](#tab/rest)
The following REST example uses the [`Tables - Update`](../fundamentals/azure-monitor-rest-api-index#logs-management) REST API operation. It sets the table `plan` to `Analytics`, `Basic`, or `Auxiliary`.

```REST
PATCH https://management.azure.com/subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{WorkspaceName}/tables/{TableName}?api-version={ApiVersion}
Authorization: Bearer {AccessToken}
Content-Type: application/json

{
  "properties": {
    "plan": "Auxiliary"
  }
}
```

---

### Data continuity for table plan changes

Changing a table plan requires new access behavior to data ingested after the change. Data ingested before the change is preserved for its retention period. The change doesn't delete or move existing data. How you access the data ingested before the change depends on the table plan before the change.

| Table plan change | Data access behavior |
| --- | --- |
| Analytics to Auxiliary | Data ingested during the Analytics plan before the table plan change is available in the interactive query experience. A single interactive query might get the following warning if it spans the date when Auxiliary / Lake data became available: *"message: Table '{TableName}' has Auxiliary / Lake data starting from {TimeDate}. Query spanning this date may return partial results. Please adjust your query time range to either before or after this date."* |
| Auxiliary to Analytics | Data ingested under the Auxiliary plan before the table plan change isn't available in the interactive query experience. To access the data ingested before the change, run a [search job](search-jobs#run-a-search-job) or use the [`search` REST API](basic-logs-query#run-a-query-that-includes-basic-or-auxiliary-tables). Data ingested after the change is fully available for interactive queries. |
