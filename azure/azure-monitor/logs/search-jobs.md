---
source: https://learn.microsoft.com/azure/azure-monitor/logs/search-jobs
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "M9LL64Th1X05jx7pQMs+Vgxtl6A="
last_modified: Mon, 14 Dec 2026 18:34:10 GMT
learn_updated_at: 2026-09-29T06:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/search-jobs
sha256: 3607776b945fe8299fff5d6cbf30179d995bafd2378f47f4d596d0ce15489035
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run Search Jobs in Azure Monitor - Azure Monitor

A search job is an asynchronous query you run on any data in your Log Analytics - in both [analytics and long-term retention](data-retention-configure) - that makes the query results available for interactive queries in a new search table within your workspace. The search job uses parallel processing and can run for hours across large datasets. This article describes how to create a search job and how to query its resulting data.

This video explains when and how to use search jobs:

## Permissions required

| Action | Permissions required |
| --- | --- |
| Run a search job | `Microsoft.OperationalInsights/workspaces/tables/write` and `Microsoft.OperationalInsights/workspaces/searchJobs/write` permissions to the Log Analytics workspace, for example, as provided by the [Log Analytics Contributor built-in role](manage-access#built-in-roles). |

Note

Cross-tenant search jobs aren't supported. Azure Lighthouse delegated access is also not supported for search jobs (or restore) even when a delegated role is assigned which includes the searchJobs/write permission.

## When to use search jobs

Use search jobs to:

- Retrieve records from [long-term retention](data-retention-configure) and from tables with [Basic Logs or Auxiliary Logs](data-platform-logs#table-plans) into a new Analytics Logs table that supports the full analytics capabilities of Azure Monitor Logs.
- Scan through large volumes of data, if the log query time-out of 10 minutes isn't sufficient.

## What does a search job do?

A search job scans data and sends its results to a new table in the same workspace as the source data. The results table is available as soon as the search job begins, but it may take time for results to begin to appear. A cost is incurred based on the pricing model of scanned data and the size of the ingested results. Before a search job is run, a cost estimation is available to help you decide whether to run the job.

![Screenshot showing cost estimation preview.](media/search-job/cost-estimation-preview.png)

The search job results table is an [Analytics Logs table](logs-table-plans) available to log queries and to other Azure Monitor features that use tables in a workspace. The table inherits the [retention value](data-retention-configure) set for the workspace, which remains editable after the table is created.

The search results table schema is based on the source table schema and the specified query. The following other columns help you track the source records:

| Column | Value |
| --- | --- |
| \_OriginalType | *Type* value from source table. |
| \_OriginalItemId | *\_ItemID* value from source table. |
| \_OriginalTimeGenerated | *TimeGenerated* value from source table. |
| TimeGenerated | Time at which the search job ran. |

Queries on the results table appear in [log query auditing](query-audit) but not the initial search job.

## Run a search job

Run a search job to fetch records from large datasets into a new search results table in your workspace.

The following code examples limit the results to 1,500 records. Specify the search window with UTC timestamps, such as `2026-01-01T00:00:00.000Z`. For example, the query `Heartbeat | where ComputerIP has "198.51.100.101"` searches for records from a specific computer IP address.

Tip

You incur charges for running a search job. Write and optimize your query in interactive query mode before running the search job. Use the cost estimation preview to understand the potential costs.

# [Portal](#tab/portal)
To run a search job, in the Azure portal:

1. From the **Log Analytics workspace** menu, select **Logs**.
2. Type a search job query or select the table you want.
3. Select the ellipsis menu on the right side of the screen and select **Search job**.

    [![Screenshot of the Logs screen with the Search job menu item highlighted.](media/search-job/search-job-ellipses-menu.png)](media/search-job/search-job-ellipses-menu.png#lightbox)
4. Or use the **Run** pull-down menu and select **Run as Search job**.

    [![Screenshot of the Logs screen with the Run as Search job menu item highlighted.](media/search-job/search-job-run-menu.png)](media/search-job/search-job-run-menu.png#lightbox)
5. Specify the search job date range using the time picker. Choose any period within the total retention period.

    If your Kusto query also specifies a time range, the union of the time ranges is used for the search job.

    [![Screenshot that shows the search job interface prompting for time range and the search job results table.](media/search-job/search-job-time-selector.png)](media/search-job/search-job-time-selector.png#lightbox)
6. Enter a name for the search job result table and select **Run a search job**.

    Azure Monitor Logs runs the search job and creates a new table in your workspace for your search job results.
7. When the new table is ready, select **View '*&lt;searchtablename&gt;*\_SRCH'** to view the table in Log Analytics.

    Search job results are available as they begin flowing into the newly created search job results table.

    [![Screenshot that shows search job results table with data.](media/search-job/run-as-search-job-processing.png)](media/search-job/run-as-search-job-processing.png#lightbox)

    Azure Monitor Logs shows a **Search job is done** message when it's completed. When you see that message or the progress shows 100%, the results table is now ready with all the records that match the search query.

# [Azure CLI](#tab/cli)
The following Azure CLI example uses the [`az monitor log-analytics workspace table search-job create`](/en-us/cli/azure/monitor/log-analytics/workspace/table/search-job#az-monitor-log-analytics-workspace-table-search-job-create) command. It creates a Log Analytics workspace search results table by running a search job. The name of the results table, which you set by using the `--name` parameter, must end with `_SRCH`.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
tableName="<TableName>_SRCH"
searchQuery="<SearchQuery>"
startSearchTime="<StartSearchTime>"
endSearchTime="<EndSearchTime>"
limit="1500"

# Create the Log Analytics workspace search results table
az monitor log-analytics workspace table search-job create \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --name "$tableName" \
  --search-query "$searchQuery" \
  --limit "$limit" \
  --start-search-time "$startSearchTime" \
  --end-search-time "$endSearchTime" \
  --no-wait
```

Note

Azure CLI commands use the Azure Resource Manager endpoint from the current CLI context, so *management.azure.com* doesn't need to be specified in the command syntax.

# [Azure PowerShell](#tab/powershell)
The following Azure PowerShell example uses the [`New-AzOperationalInsightsSearchTable`](/en-us/powershell/module/az.operationalinsights/new-azoperationalinsightssearchtable) cmdlet. It creates a Log Analytics workspace search results table by running a search job. The name of the results table, which you set by using the `-TableName` parameter, must end with `_SRCH`.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"
$tableName = "<TableName>_SRCH"
$searchQuery = "<SearchQuery>"
$startSearchTime = "<StartSearchTime>"
$endSearchTime = "<EndSearchTime>"
$limit = 1500

# Define parameters for New-AzOperationalInsightsSearchTable
$newAzOperationalInsightsSearchTableParams = @{
    ResourceGroupName = $resourceGroupName
    WorkspaceName     = $workspaceName
    TableName         = $tableName
    SearchQuery       = $searchQuery
    Limit             = $limit
    StartSearchTime   = $startSearchTime
    EndSearchTime     = $endSearchTime
}

# Create the Log Analytics workspace search results table
New-AzOperationalInsightsSearchTable @newAzOperationalInsightsSearchTableParams
```

Note

Azure PowerShell cmdlets use the Azure Resource Manager endpoint from the current Az context, so *management.azure.com* doesn’t need to be specified in the cmdlet syntax.

# [REST](#tab/rest)
The following REST example uses the [`Tables - Create Or Update`](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation. It creates a Log Analytics workspace search results table by running a search job. The name of the results table must end with `_SRCH`.

Include the following values in the body of the request:

| Name | Type | Description |
| --- | --- | --- |
| `properties.searchResults.query` | string | Log query written in KQL to retrieve data. |
| `properties.searchResults.limit` | integer | Maximum number of records in the result set, up to 100 million records. (Optional) |
| `properties.searchResults.startSearchTime` | string | Start of the time range to search. |
| `properties.searchResults.endSearchTime` | string | End of the time range to search. |

**Sample request**

This example creates a search results table for the specified query and time range.

```REST
PUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}_SRCH?api-version={apiVersion}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "properties": {
    "searchResults": {
      "query": "<SearchQuery>",
      "limit": 1500,
      "startSearchTime": "<StartSearchTime>",
      "endSearchTime": "<EndSearchTime>"
    }
  }
}
```

**Response**

Status code: 202 Accepted. The request is accepted, but the search job might still be running. Check the table status to monitor progress.

# [Bicep](#tab/bicep)
Note

Template deployments are create-or-update operations, not partial PATCH updates. Use a new `_SRCH` table name for each search job.

The following Bicep example uses the [`Microsoft.OperationalInsights/workspaces/tables`](/en-us/azure/templates/microsoft.operationalinsights/workspaces/tables?pivots=deployment-language-bicep) resource type. Deploy it to the resource group that contains the workspace.

```bicep
param workspaceName string = '<WorkspaceName>'
param tableName string = '<TableName>_SRCH'
param searchQuery string = '<SearchQuery>'
param startSearchTime string = '<StartSearchTime>'
param endSearchTime string = '<EndSearchTime>'

resource searchTable 'Microsoft.OperationalInsights/workspaces/tables@<ApiVersion>' = {
  name: '${workspaceName}/${tableName}'
  properties: {
    searchResults: {
      query: searchQuery
      limit: 1500
      startSearchTime: startSearchTime
      endSearchTime: endSearchTime
    }
  }
}
```

# [ARM template](#tab/arm)
Note

Template deployments are create-or-update operations, not partial PATCH updates. Use a new `_SRCH` table name for each search job.

The following ARM template example uses the [`Microsoft.OperationalInsights/workspaces/tables`](/en-us/azure/templates/microsoft.operationalinsights/workspaces/tables?pivots=deployment-language-arm-template) resource type. Deploy it to the resource group that contains the workspace.

Create a search results table

```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "workspaceName": {
      "type": "string",
      "defaultValue": "<WorkspaceName>"
    },
    "tableName": {
      "type": "string",
      "defaultValue": "<TableName>_SRCH"
    },
    "searchQuery": {
      "type": "string",
      "defaultValue": "<SearchQuery>"
    },
    "startSearchTime": {
      "type": "string",
      "defaultValue": "<StartSearchTime>"
    },
    "endSearchTime": {
      "type": "string",
      "defaultValue": "<EndSearchTime>"
    }
  },
  "resources": [
    {
      "type": "Microsoft.OperationalInsights/workspaces/tables",
      "apiVersion": "<ApiVersion>",
      "name": "[format('{0}/{1}', parameters('workspaceName'), parameters('tableName'))]",
      "properties": {
        "searchResults": {
          "query": "[parameters('searchQuery')]",
          "limit": 1500,
          "startSearchTime": "[parameters('startSearchTime')]",
          "endSearchTime": "[parameters('endSearchTime')]"
        }
      }
    }
  ]
}
```

---

## Get search job status and details

Check the search results table to track the search job's progress.

# [Portal](#tab/portal-2)
1. From the **Log Analytics workspace** menu, select **Logs**.
2. From **Tables** &gt; **Search results**, hover over your search results table to view the progress.

    The icon on the search job results table displays an update indicator icon until the search job is completed.

    [![Screenshot shows the status of the search table results.](media/search-job/search-job-status-results.png)](media/search-job/search-job-status-results.png#lightbox)

# [Azure CLI](#tab/cli-2)
The following Azure CLI example uses the [`az monitor log-analytics workspace table show`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-show) command. It retrieves the status and details of a search job table.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
tableName="<TableName>_SRCH"

# Get the status and details of the search job table
az monitor log-analytics workspace table show \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --name "$tableName" \
  --output table
```

Note

Azure CLI commands use the Azure Resource Manager endpoint from the current CLI context, so *management.azure.com* doesn't need to be specified in the command syntax.

# [Azure PowerShell](#tab/powershell-2)
The following Azure PowerShell example uses the [`Get-AzOperationalInsightsTable`](/en-us/powershell/module/az.operationalinsights/get-azoperationalinsightstable) cmdlet. It retrieves the status and details of a search job table.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"
$tableName = "<TableName>_SRCH"

# Define parameters for Get-AzOperationalInsightsTable
$getAzOperationalInsightsTableParams = @{
    ResourceGroupName = $resourceGroupName
    WorkspaceName     = $workspaceName
    TableName         = $tableName
}

# Get the status and details of the search job table
Get-AzOperationalInsightsTable @getAzOperationalInsightsTableParams
```

When you don't provide `-TableName`, the cmdlet lists all tables associated with a workspace.

Note

Azure PowerShell cmdlets use the Azure Resource Manager endpoint from the current Az context, so *management.azure.com* doesn’t need to be specified in the cmdlet syntax.

# [REST](#tab/rest-2)
The following REST example uses the [`Tables - Get`](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation. It retrieves the status and details of a search job table.

**Search job table status**

The `provisioningState` property indicates the current state of the search job. The API returns this property when you start the search job, and you retrieve this property later by using a `GET` operation on the table. The `provisioningState` property has one of the following values:

| Value | Description |
| --- | --- |
| Updating | Populating the table and its schema. |
| InProgress | Search job is running, fetching data. |
| Succeeded | Search job completed. |
| Deleting | Deleting the search job table. |

**Sample request**

This example retrieves the table status for the search job in the previous example.

```REST
GET https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}_SRCH?api-version={apiVersion}
Authorization: Bearer {accessToken}
```

**Response**

The following example response shows a completed search for the Heartbeat query. It is abbreviated to focus on search job properties.

```json
{
  "properties": {
    "retentionInDays": 30,
    "totalRetentionInDays": 30,
    "archiveRetentionInDays": 0,
    "plan": "Analytics",
    "lastPlanModifiedDate": "Thu, 08 Jan 2026 00:00:00 GMT",
    "schema": {
      "name": "HeartbeatByIp_SRCH",
      "tableType": "SearchResults",
      "description": "This table was created using a Search Job with the following query: 'Heartbeat | where ComputerIP has \"198.51.100.101\"'.",
      "columns": [],
      "standardColumns": [],
      "solutions": [
        "LogManagement"
      ]
    },
    "searchResults": {
      "query": "Heartbeat | where ComputerIP has \"198.51.100.101\"",
      "limit": 1500,
      "startSearchTime": "2026-01-01T00:00:00.000Z",
      "endSearchTime": "2026-01-08T00:00:00.000Z",
      "sourceTable": "Heartbeat"
    },
    "provisioningState": "Succeeded"
  },
  "id": "/subscriptions/aaaa0a0a-bb1b-cc2c-dd3d-eeeeee4e4e4e/resourceGroups/ContosoRG/providers/Microsoft.OperationalInsights/workspaces/ContosoWorkspace/tables/HeartbeatByIp_SRCH",
  "name": "HeartbeatByIp_SRCH"
}
```

---

## Delete a search job table

[Delete the search job table](create-custom-table#delete-a-table) when you're done querying the table. This best practice reduces workspace clutter and extra charges for data retention.

## Considerations

Search jobs are subject to the following considerations:

- Optimized to query one table at a time
- Search date range is any period within the total retention
- Supports long running searches up to a 24-hour time-out
- Results are limited to 100 million records in the record set - if limit is surpassed, Azure Monitor aborts the job with a status of *partial success*, and the table contains only records ingested up to that point
- Concurrent execution is limited to ten search jobs per workspace.
- Limited to 200 search results tables per workspace
- Limited to 200 search job executions per day per workspace
- Cross-tenant search jobs aren't supported
- Azure Lighthouse delegated access isn't supported for search jobs even if the delegation contains the proper searchJobs/write permission - fails with error message:

*User* &lt;managing-tenant-userId&gt; *does not maintain access to action Microsoft.OperationalInsights/workspaces/searchJobs/write at scope* &lt;delegated-workspace-resourceID&gt;.

### KQL query considerations

Search jobs scan large volumes of data in a specific table, so search job queries must always start with a table name. To enable asynchronous execution through distribution and segmentation, the query supports a subset of KQL, including these tabular operators:

- [`where`](/en-us/azure/data-explorer/kusto/query/whereoperator)
- [`extend`](/en-us/azure/data-explorer/kusto/query/extendoperator)
- [`project`](/en-us/azure/data-explorer/kusto/query/projectoperator)
- [`project-away`](/en-us/azure/data-explorer/kusto/query/projectawayoperator)
- [`project-keep`](/en-us/azure/data-explorer/kusto/query/project-keep-operator)
- [`project-rename`](/en-us/azure/data-explorer/kusto/query/projectrenameoperator)
- [`project-reorder`](/en-us/azure/data-explorer/kusto/query/projectreorderoperator)
- [`parse`](/en-us/azure/data-explorer/kusto/query/parse-operator)
- [`parse-where`](/en-us/azure/data-explorer/kusto/query/parse-where-operator)

All functions and binary operators within these operators are usable.

The [`contains`](/en-us/azure/data-explorer/kusto/query/contains-operator) string operator is blocked from use in search jobs since advanced text matches have significant impact on performance. Instead, use the [`has`](/en-us/azure/data-explorer/kusto/query/has-operator) string operator. For more information on performance considerations, see [Optimize log queries in Azure Monitor](query-optimization#use-effective-aggregation-commands-and-dimensions-in-summarize-and-join).

## Pricing model

The search job charge is based on:

- **Search job execution**

    - **Analytics Logs** - The amount of data the search job scans that's in long-term retention.

        Note

        For Analytics Logs, there's no charge for scanning data that's in analytics retention.
    - **Basic or Auxiliary plans** - All data the search job scans within the queried time range.

    The data scanned is defined as the volume of data in the table that you run the search job on, within the time range you specified. For more information about analytics and long-term retention, see [Manage data retention in a Log Analytics workspace](data-retention-configure).
- **Search job results** - The amount of data the search job finds and ingests into the results table, based on the data ingestion rate for Analytics Logs.

### Pricing examples

If a search on a table that contains Analytics Logs spans 60 days and the table ingests 500 GB of data per day, but the table's analytics retention period is set to 30 days, you're charged for 15,000 GB of scanned data - only the 30 days of data in long-term retention. There's no charge for scanning the 30 days of data in analytics retention. If the search job returns 1,000 records, you're charged for ingesting these 1,000 records into the results table.

If a search on a table that contains Basic or Auxiliary Logs spans 60 days and the table ingests 500 GB of data per day, you're charged for 30,000 GB of scanned data. If the search job returns 1,000 records, you're charged for ingesting these 1,000 records into the results table.

For more information, see [Azure Monitor pricing](https://azure.microsoft.com/pricing/details/monitor/).
