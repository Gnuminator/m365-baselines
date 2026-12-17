---
source: https://learn.microsoft.com/azure/azure-monitor/logs/custom-logs-migrate
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "8neFBexw4FFM3HwRHV+VHvgP/H8="
last_modified: Mon, 14 Dec 2026 18:36:56 GMT
learn_updated_at: 2026-11-17T19:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/custom-logs-migrate
sha256: a5c4f49a250a3c3e89bd942ea44ff135eaa6276993b3893435d4516e109269a0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrate From the HTTP Data Collector API to the Logs Ingestion API - Azure Monitor

The [HTTP Data Collector API](/en-us/previous-versions/azure/azure-monitor/logs/data-collector-api) is [deprecated](/en-us/lifecycle/faq/azure-infrastructure#deprecation--previous-gen). [Support ended](/en-us/lifecycle/definitions#end-of-support) for the legacy Data Collector API **September 14, 2026**, although ingestion continues to function. Migrate to the [Logs ingestion API](logs-ingestion-api-overview) which provides more processing power and flexibility in ingesting logs and [managing tables](manage-logs-tables).

This article describes the differences between the two APIs and how to migrate to the Logs ingestion API.

Two dates affect Data Collector API ingestion. On **March 1, 2026**, the API endpoint stopped accepting legacy TLS versions. Clients that don't negotiate TLS 1.2 or later can't ingest data. On **September 14, 2026**, the API [ended support](/en-us/lifecycle/definitions#end-of-support) but ingestion continues for TLS compliant clients. Verify your client's TLS configuration before assuming ingestion is healthy, regardless of your migration timeline.

## Advantages of the Logs ingestion API

The Logs ingestion API provides the following advantages over the Data Collector API:

- Supports [transformations](../data-collection/data-collection-transformations), which enable you to modify the data before you ingest it into the destination table, including filtering and data manipulation.
- Lets you send data to multiple destinations.
- Lets you manage the destination table schema, including column names, and whether to add new columns to the destination table when the source data schema changes.
- Supports [schemaless ingestion (preview)](../data-collection/data-collection-transformations#schemaless-ingestion-preview) to capture undeclared input properties in a `dynamic` column without automatically creating table columns.
- Supports role-based access control (RBAC) to restrict data ingestion by data collection rule and identity.

## Prerequisites

To complete this migration, you need:

- A Log Analytics workspace where you have at least [contributor rights](manage-access#azure-rbac).
- [Permissions to create data collection rules](../data-collection/data-collection-rule-create-edit#permissions) in the Log Analytics workspace.
- [A Microsoft Entra application to authenticate API calls](tutorial-logs-ingestion-portal#create-azure-ad-application) or any other Resource Manager authentication scheme.

## Permissions required

The Logs ingestion API uses OAuth-based authentication through Microsoft Entra (for app registrations or managed identities) and data collection rule (DCR) scoped RBAC. Assign the app permissions to the DCR and use a data collection endpoint (DCE) or the DCR logs ingestion endpoint for ingestion requests.

| Action | Permissions required |
| --- | --- |
| Create a data collection endpoint. | `Microsoft.Insights/dataCollectionEndpoints/write` permissions, for example through the [Monitoring Contributor built-in role](/en-us/azure/role-based-access-control/built-in-roles#monitoring-contributor). |
| Create or modify a data collection rule. | `Microsoft.Insights/DataCollectionRules/Write` permissions, for example through the [Monitoring Contributor built-in role](/en-us/azure/role-based-access-control/built-in-roles#monitoring-contributor). |
| Convert a table that uses the Data Collector API to data collection rules and the Logs ingestion API. | `Microsoft.OperationalInsights/workspaces/tables/migrate/action` permissions, for example through the [Log Analytics Contributor built-in role](manage-access#log-analytics-contributor). |
| Create new tables or modify table schemas. | `microsoft.operationalinsights/workspaces/tables/write` permissions, for example through the [Log Analytics Contributor built-in role](manage-access#log-analytics-contributor). |
| Call the Logs ingestion API. | See [Assign permissions to a DCR](tutorial-logs-ingestion-api#assign-permissions-to-a-dcr). |

## Create new resources required for the Logs ingestion API

The Logs ingestion API requires you to create two new types of resources, which the HTTP Data Collector API doesn't require:

- [Data collection endpoints](../data-collection/data-collection-endpoint-overview), which ingest the data you collect into the pipeline for processing. Optionally use the [DCR ingestion endpoint](../data-collection/data-collection-endpoint-overview#create-a-data-collection-endpoint) for direct ingestion without needing to create a separate DCE.
- [Data collection rules](../data-collection/data-collection-rule-overview), which define [data transformations](../data-collection/data-collection-transformations) and the destination table that receives your ingested data.

## Migrate existing custom tables or create new tables

If you have an existing custom table to which you currently send data by using the Data Collector API, your options are:

- Migrate the table and switch to the Logs ingestion API.
- Maintain the existing table and data and set up a new table into which you ingest data by using the Logs ingestion API. Delete the old table when you're ready.
- (Not recommended) Migrate the table but still use the legacy Data Collector API. Changes to existing data types and multiple schema changes to existing Data Collector API custom tables might lead to errors.

### Identify classic custom tables

To find tables that use the Data Collector API, use the following methods:

- **Table properties (portal):** [View table properties](manage-logs-tables#view-table-properties). Tables that use the Data Collector API or ingest data through the legacy Log Analytics agent (MMA) display **Custom table (classic)** as the **Type** property.
- **Table properties (API):** `properties.schema.tableSubType` is `Classic` in the [Tables - List By Workspace](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) response for a classic table.
- **Query heuristics:** Clues from individual records can help you further investigate legacy API usage. Records with the `SourceSystem` value of `RestAPI` indicate the record was created by the HTTP Data Collector API, so the table was legacy when the record was created. Also, certain column name suffixes indicate the column was created by the legacy API.

Use the following examples to inspect table properties and identify classic tables:

# [Azure CLI](#tab/cli)
The following Azure CLI example uses the [`az monitor log-analytics workspace table list`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-list) command. It filters the results to classic tables.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
query="[?schema.tableSubType=='Classic'].{Name:name, SubType:schema.tableSubType}"

# List classic tables
az monitor log-analytics workspace table list \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --query "$query" --output table
```

Note

Azure CLI commands use the Azure Resource Manager endpoint from the current CLI context, so *management.azure.com* doesn't need to be specified in the command syntax.

# [Azure PowerShell](#tab/powershell)
The following Azure PowerShell example uses the [`Get-AzOperationalInsightsTable`](/en-us/powershell/module/az.operationalinsights/get-azoperationalinsightstable) cmdlet. It filters the results to classic tables.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"

# Define parameters for Get-AzOperationalInsightsTable
$getAzOperationalInsightsTableParams = @{
    ResourceGroupName = $resourceGroupName
    WorkspaceName     = $workspaceName
}

# List classic tables
Get-AzOperationalInsightsTable @getAzOperationalInsightsTableParams |
    Where-Object { $_.Schema.TableSubType -eq "Classic" }
```

Note

Azure PowerShell cmdlets use the Azure Resource Manager endpoint from the current Az context, so *management.azure.com* doesn’t need to be specified in the cmdlet syntax.

# [REST](#tab/rest)
The following REST example uses the [`Tables - List By Workspace`](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation. In the response's `value` array, look for tables whose `properties.schema.tableSubType` is `Classic`.

```REST
GET https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables?api-version={apiVersion}
Authorization: Bearer {accessToken}
```

If the response includes `nextLink`, follow that URL to retrieve the next page of tables.

---

Suffix conventions for columns created by the legacy API:

| Suffix | Data type |
| --- | --- |
| `_s` | string |
| `_d` | double |
| `_t` | datetime |

Warning

Migrate from the Log Analytics agent to the Azure Monitor Agent before converting MMA tables. Otherwise, data stops ingesting into custom fields in these tables after the table conversion.

### Migration considerations

[Microsoft Sentinel connectors are transitioning](https://techcommunity.microsoft.com/blog/microsoft-security-blog/action-required-transition-from-http-data-collector-api-in-microsoft-sentinel/4499777) to Codeless Connector Framework (CCF) connectors available via Content Hub. These CCF connectors use DCRs with the Logs ingestion API. This approach provides DCR-governed schema control, applies transformations for normalization, and improves reliability and scalability compared to the legacy Data Collector API. Migration might introduce new or updated table names and schemas. Old Azure Functions–based connectors that use the legacy HTTP Data Collector API and new CCF connectors might temporarily coexist during the transition period.

When migrating Sentinel connectors, you must update dependent artifacts (analytics rules, hunting queries, workbooks, playbooks, parsers) to reference any new CCF-backed tables or changed schemas. Verify and update KQL queries, alerts, and content packs to prevent ingestion or detection gaps post-migration.

This table summarizes considerations for each option:

| - | Table migration | Side-by-side implementation |
| --- | --- | --- |
| **Table and column naming** | Reuse existing table name. Column naming options: - Use new column names and define a transformation to direct incoming data to the newly named column. - Continue using old names. | Set the new table name freely. Adjust integrations, dashboards, and alerts before switching to the new table. |
| **Migration procedure** | One-off table migration. Not possible to roll back a migrated table. | You can migrate gradually, per table. |
| **Post-migration** | If you continue to ingest data by using the HTTP Data Collector API with existing columns, don't change the schema. Create new columns only if you ingest data by using the Logs ingestion API. | Data in the old table is available until the end of the retention period. When you first set up a new table or make schema changes, data changes can take 10-15 minutes to appear in the destination table. |

Warning

If you're still ingesting through the legacy Data Collector API after you migrate a table, don't use the [Tables API](../fundamentals/azure-monitor-rest-api-index#logs-management) or the **Edit schema** option in the **Tables** UI to introduce schema changes (for example, adding a new column). Doing so breaks legacy ingestion. If you must continue ingesting by using the Data Collector API, don't make schema changes until you fully migrate to the [Logs ingestion API](logs-ingestion-api-overview).

### Convert a table from V1 to V2

To convert a table that uses the Data Collector API (V1) to data collection rules and the Logs ingestion API (V2), run the migrate operation against the table. If the table is already converted, this operation has no effect.

# [Azure CLI](#tab/cli)
The following Azure CLI example uses the [`az monitor log-analytics workspace table migrate`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-migrate) command.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
tableName="<TableName>_CL"

# Migrate the table from V1 to V2
az monitor log-analytics workspace table migrate \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --table-name "$tableName"
```

Note

Azure CLI commands use the Azure Resource Manager endpoint from the current CLI context, so *management.azure.com* doesn't need to be specified in the command syntax.

# [Azure PowerShell](#tab/powershell)
The following Azure PowerShell example uses the [`Invoke-AzOperationalInsightsMigrateTable`](/en-us/powershell/module/az.operationalinsights/invoke-azoperationalinsightsmigratetable) cmdlet.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"
$tableName = "<TableName>_CL"

# Define parameters for Invoke-AzOperationalInsightsMigrateTable
$invokeAzOperationalInsightsMigrateTableParams = @{
    ResourceGroupName = $resourceGroupName
    WorkspaceName     = $workspaceName
    TableName         = $tableName
}

# Migrate the table from V1 to V2
Invoke-AzOperationalInsightsMigrateTable @invokeAzOperationalInsightsMigrateTableParams
```

Note

Azure PowerShell cmdlets use the Azure Resource Manager endpoint from the current Az context, so *management.azure.com* doesn’t need to be specified in the cmdlet syntax.

# [REST](#tab/rest)
The following REST example uses the [`Tables - Migrate`](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

```REST
POST https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}_CL/migrate?api-version={apiVersion}
Authorization: Bearer {accessToken}
```

---

The `migrate` operation enables all DCR-based custom logs features on the table. If the Data Collector API continues to ingest data into existing columns, it doesn't create any new columns. Any previously defined [custom fields](/en-us/previous-versions/azure/azure-monitor/logs/custom-fields) stop getting new data. Don't change the schema to create new columns or the Data Collector API stops ingesting for the entire table. Apply a [workspace transformation](tutorial-workspace-transformations-portal) to migrate a table to DCRs to delay switching to the Logs ingestion API.

Important

- Column names must start with a letter and can consist of up to 45 alphanumeric characters and underscores (`_`).
- `_ResourceId`, `id`, `_SubscriptionId`, `TenantId`, `Type`, `UniqueId`, and `Title` are reserved column names.
- Custom columns you add to an Azure table must have the suffix `_CF`.
- If you update the table schema in your Log Analytics workspace, you must also update the input stream definition in the data collection rule to ingest data into new or modified columns.

If you plan to add a `dynamic` column for schemaless ingestion, add it after you stop sending data to this table through the Data Collector API. Alternatively, create a separate destination table for the Logs Ingestion API. Adding the column is a table schema change and is subject to the migration warning above.

## Reduce data size per call

The Logs ingestion API accepts up to 1 MB of compressed or uncompressed data per call. If you need to send more than 1 MB of data, send multiple calls in parallel. This limit differs from the Data Collector API, which accepts up to 30 MB of data per call.

To call the Logs ingestion API, see [Logs ingestion REST API call](logs-ingestion-api-overview#rest-api-call).

## Handle GUID data type differences

Azure Monitor Logs stores GUIDs as strings. The Tables API accepts `guid` as a column type, but the Logs query and Logs ingestion APIs view and write that data type as `string`. Declare data source GUIDs as `string` in your [DCR](../data-collection/data-collection-rule-structure#data-types) `streamDeclarations`. This behavior is the same for both ingestion APIs, so migrating from the Data Collector API doesn't change how existing GUID values are stored or queried. For more information, see [Table column data types](logs-table-overview#column-data-types).

## Handle source data schema changes

The Data Collector API automatically adjusts a destination legacy table's schema when the source data object schema changes, but the Logs ingestion API doesn't. The Logs ingestion API ensures you don't collect new data into columns that you don't intend to create.

When the source data schema changes, choose one of these options:

- [Modify destination table schemas](create-custom-table) and [data collection rules](../data-collection/data-collection-rule-create-edit) to align with source data schema changes.
- Declare new input properties in the DCR and [define a transformation](../data-collection/data-collection-transformations) to map them into existing destination columns. Without capture, a transformation can't reference input properties that the stream doesn't declare.
- Enable schemaless ingestion (preview) to collect undeclared properties in a `dynamic` column. Once enabled, new bag keys don't require a DCR or table update.
- Leave the destination table and data collection rule unchanged. If schemaless ingestion isn't enabled, new undeclared properties aren't retained. If capture is enabled and projected to the destination, those properties are retained in the bag.

Note

You can't reuse a column name with a data type that differs from the column's original data type.

### Compare schema-change behavior

The HTTP Data Collector API's automatic column creation is different from schemaless ingestion. The latter preserves new attributes as bag keys, not as new typed columns.

| Contract | HTTP Data Collector API | Logs Ingestion API, default | Logs Ingestion API with schemaless ingestion |
| --- | --- | --- | --- |
| Destination table | Can create a legacy custom table from incoming data. | The table must already exist. | The table must already exist and include a compatible column for any bag you retain. |
| New input property | Creates a type-suffixed column, such as `deployment_ring_s`. | Declare it in the DCR before using it in a transformation. No automatic table-column creation. | Captures it as a key such as `deployment_ring` in the overflow bag. No automatic table-column creation. |
| Data types | Uses type suffixes and can create another suffixed column for a different type. | Declared input columns use their specified types; the transformation output must match the table. | Declared columns keep their typed behavior. Undeclared bag entries don't have individual typed column declarations. |
| Transformation input | Doesn't use the DCR custom-stream input contract. | KQL can use the declared input columns. | KQL can use the declared columns and the generated overflow bag. |
| Output | Uses the legacy table's naming and schema behavior. | Project to the existing destination schema, including existing suffixed column names when reusing a migrated table. | Explicitly project the bag or selected attributes into the destination schema. Existing column names don't change automatically. |

### Capture new properties with schemaless ingestion (preview)

Use this option if you previously relied on automatic columns and want to retain evolving attributes without a schema update for each new property. Keep stable fields in typed input columns and capture the rest in a `dynamic` overflow column.

For example, after capture is configured, a new input property `deployment_ring: "canary"` becomes a bag entry rather than a new `deployment_ring_s` table column. A later record can add another key without changing the DCR.

To configure capture:

1. Create or choose a destination table with a `dynamic` column, following the migration schema warning.
2. Declare the core input fields and a `dynamic` overflow column in the DCR.
3. Configure a named transformation with `header.CustomStream`, `dynamicSchema: true`, and `overflowColumn`. Reference it through `dataFlows[].transform` instead of `transformKql`.
4. Project the overflow bag into the destination `dynamic` column. Preserve any existing filtering, casts, timestamp handling, and output column names in the transformation.

Follow [Enable schemaless ingestion](../data-collection/data-collection-transformations-create#enable-schemaless-ingestion-for-a-custom-stream-preview) for the before-and-after configuration and deployment steps, and [Capture undeclared properties in an overflow column](../data-collection/data-collection-rule-samples#capture-undeclared-properties-in-an-overflow-column-preview) for a complete Logs Ingestion API example.

Only fields available to the transformation can be packed or projected. Adding `pack_all()` to an existing transformation doesn't recover undeclared fields that were discarded before KQL. Capturing new fields also changes the data-governance boundary: use explicit declarations and validation for fields that require a fixed type, and review which additional attributes you retain.
