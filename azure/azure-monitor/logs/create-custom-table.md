---
source: https://learn.microsoft.com/azure/azure-monitor/logs/create-custom-table
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "xoGHdE6x2/+ANc1IsaD1ozCJuwc="
last_modified: Mon, 14 Dec 2026 20:14:30 GMT
learn_updated_at: 2026-10-22T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/create-custom-table
sha256: d84aa1530774927338307af8edce8a9586dbb624dd0ee82f71828c273a02a51b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add or Delete Tables and Columns in Azure Monitor Logs - Azure Monitor

This article explains how to create a custom table by using an example data collection rule (DCR) and how to manage table schemas with custom columns.

[Data collection rules (DCRs)](../data-collection/data-collection-rule-overview) control how Azure Monitor collects data. They let you filter and [transform](../data-collection/data-collection-transformations) log data before it reaches an [Azure or custom table](logs-table-overview#table-types).

Custom columns extend the schema of a table to accommodate changes in the data source or your organization's analysis requirements. When you update a table schema, update any DCRs that send data to that table.

## Prerequisites

| Action | Permission required |
| --- | --- |
| Manage a table | `Microsoft.OperationalInsights/workspaces/*` permission at the Log Analytics workspace scope or higher. For example, as provided by the privileged built-in role, [Log Analytics contributor](manage-access#log-analytics-contributor). |
| Create a data collection rule (DCR) | `Microsoft.Insights/dataCollectionRules/write` permission at the resource group scope where you create the DCR. For example, as provided by the [Monitoring Contributor](/en-us/azure/role-based-access-control/built-in-roles/monitor#monitoring-contributor) built-in role. |

To ingest data into the table, you might need the following items:

- Data collection endpoint (DCE). For more information, see [DCE](../data-collection/data-collection-endpoint-overview).
- A sample of at least one record of the source data in a JSON file. Use this sample to create custom tables in the portal, such as when you collect [text and JSON data sources from VMs](../vm/data-collection#add-data-sources).

Consider these additional requirements:

- All tables in a Log Analytics workspace must have a `TimeGenerated` column, which identifies the ingestion time of the record. If the column is missing, Azure Monitor automatically adds it to the transformation in your DCR for the table. For more information, see [supported datetime formats](/en-us/azure/data-explorer/kusto/query/scalar-data-types/datetime#supported-formats).
- Auxiliary / Lake table plans only support the `TimeGenerated` column in the ISO 8601 format with six decimal places for precision (microseconds). For more information, see [supported ISO 8601 datetime format](/en-us/azure/data-explorer/kusto/query/scalar-data-types/datetime#iso-8601).

## Create a custom table

Azure tables have predefined schemas. To store log data in a different schema, use data collection rules to define how to collect, transform, and send the data to a custom table in your Log Analytics workspace. When you create a custom table, choose a [table plan](data-platform-logs#table-plans) (**Analytics** (default), **Basic**, or **Auxiliary / Lake**) based on your data usage and cost requirements.

Custom tables have a suffix of **\_CL**; for example, *tablename\_CL*. The Azure portal adds the **\_CL** suffix to the table name automatically. When you create a custom table by using a different method, you need to add the **\_CL** suffix yourself. The *tablename\_CL* in the [DataFlows Streams](../data-collection/data-collection-rule-structure#data-flows) properties in your data collection rules must match the *tablename\_CL* name in the Log Analytics workspace.

Warning

Azure uses table names for billing, so don't include sensitive information in the name.

# [Portal](#tab/portal)
To create a custom table by using the Azure portal:

1. From the **Log Analytics workspaces** menu, select **Tables**.
2. Select **Create**.
3. Enter a name and, optionally, a description for the table. You don't need to add the *\_CL* suffix to the custom table's name. The portal adds the suffix automatically to the name you specify.
4. Under **Table plan**, select **Analytics** (default), **Basic**, or **Auxiliary / Lake**.
5. Select an existing data collection rule from the **Data collection rule** dropdown, or select **Create a new data collection rule** and specify the **Subscription**, **Resource group**, and **Name** for the new data collection rule.

    [![Screenshot showing new data collection rule.](media/tutorial-logs-ingestion-portal/create-custom-table-portal.png)](media/tutorial-logs-ingestion-portal/create-custom-table-portal.png#lightbox)
6. Select a [data collection endpoint](../data-collection/data-collection-endpoint-overview#create-a-data-collection-endpoint) and select **Next**. If you selected a DCR that's already associated with a DCE, this dropdown is unavailable.
7. Select **Browse for files** and locate the JSON file with the sample data for your new table. The following screenshot uses a sample JSON file from the script in the [Tutorial: Send data to Azure Monitor Logs](tutorial-logs-ingestion-portal#generate-sample-data).

    [![Screenshot showing custom log browse for files.](media/tutorial-logs-ingestion-portal/custom-log-browse-files.png)](media/tutorial-logs-ingestion-portal/custom-log-browse-files.png#lightbox)

    If your sample data doesn't include a `TimeGenerated` column, you receive a message that the portal creates a transformation with this column.
8. If you want to [transform log data before ingestion](../data-collection/data-collection-transformations) into your table:

    1. Select **Transformation editor**.

        The transformation editor lets you create a transformation for the incoming data stream. The transformation is a Kusto Query Language (KQL) query that runs against each incoming record. Azure Monitor Logs stores the results of the query in the destination table.

        [![Screenshot showing custom log data preview.](media/tutorial-logs-ingestion-portal/custom-log-data-preview.png)](media/tutorial-logs-ingestion-portal/custom-log-data-preview.png#lightbox)
    2. Select **Run** to view the results.

        [![Screenshot showing initial custom log data query.](media/tutorial-logs-ingestion-portal/custom-log-query-01.png)](media/tutorial-logs-ingestion-portal/custom-log-query-01.png#lightbox)
9. Select **Apply** to save the transformation and view the schema of the new table. Select **Next**.

    [![Screenshot showing custom log final schema.](media/tutorial-logs-ingestion-portal/custom-log-final-schema.png)](media/tutorial-logs-ingestion-portal/custom-log-final-schema.png#lightbox)
10. Verify the final details and select **Create** to save the custom log.

    [![Screenshot showing custom log create.](media/tutorial-logs-ingestion-portal/custom-log-create.png)](media/tutorial-logs-ingestion-portal/custom-log-create.png#lightbox)

# [Azure CLI](#tab/cli)
The following Azure CLI examples use the [`az monitor log-analytics workspace table create`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-create) and [`az monitor data-collection rule create`](/en-us/cli/azure/monitor/data-collection/rule) commands. The Auxiliary plan example uses [az rest](/en-us/cli/azure/reference-index#az-rest) to call the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

1. Create the custom table. This example creates a custom table with the `Analytics` plan. Then it creates a DCR that defines how to collect data from your data source and send it to the custom table.

    ```bash
    # Set variables
    resourceGroupName="<ResourceGroupName>"
    workspaceName="<WorkspaceName>"
    tableName="<TableName>_CL"

    # Create the custom table
    az monitor log-analytics workspace table create \
      --resource-group "$resourceGroupName" \
      --workspace-name "$workspaceName" \
      --name "$tableName" \
      --plan Analytics \
      --columns TimeGenerated=datetime RawData=string
    ```

    To create a custom table with the `Auxiliary` plan, use the `az rest` command to send a `PUT` request to the Logs management REST API. The request body specifies the table schema and the table plan.

    ```bash
    # Set variables
    resourceGroupName="<ResourceGroupName>"
    workspaceName="<WorkspaceName>"
    tableName="<TableName>_CL"
    apiVersion="<ApiVersion>"
    payloadFile="./my-table.json"

    # Get the subscription ID from the current Azure CLI context
    subscriptionId=$(az account show --query id --output tsv)

    # Build the request URL
    path="/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
    provider="Microsoft.OperationalInsights/workspaces/$workspaceName/tables/$tableName"
    url="$path/providers/$provider"

    # Create the custom table
    az rest \
      --method put \
      --url "$url?api-version=$apiVersion" \
      --body @"$payloadFile"
    ```

    Note

    This sample lists all the supported column data types except `guid`. Log Analytics stores and queries GUIDs as `string` types even if you define the column as `guid`.

Define the Auxiliary table schema and retention settings

    ```json
    {
      "properties": {
        "schema": {
          "name": "<TableName>_CL",
          "columns": [
            {
              "name": "TimeGenerated",
              "type": "dateTime"
            },
            {
              "name": "StringProperty",
              "type": "string"
            },
            {
              "name": "IntProperty",
              "type": "int"
            },
            {
              "name": "LongProperty",
              "type": "long"
            },
            {
              "name": "RealProperty",
              "type": "real"
            },
            {
              "name": "BooleanProperty",
              "type": "boolean"
            },
            {
              "name": "DateTimeProperty",
              "type": "dateTime"
            },
            {
              "name": "DynamicProperty",
              "type": "dynamic"
            }
          ]
        },
        "totalRetentionInDays": 365,
        "plan": "Auxiliary"
      }
    }
    ```
2. Create a data collection rule that routes data sent through the Logs Ingestion API to the custom table. This example uses the [az monitor data-collection rule](/en-us/cli/azure/monitor/data-collection/rule) command group to create a Direct DCR.

    ```bash
    # Set variables
    resourceGroupName="<ResourceGroupName>"
    dataCollectionRuleName="<DataCollectionRuleName>"
    ruleFile="./my-dcr.json"

    # Add the extension that provides the data collection commands
    az extension add --name monitor-control-service

    # Create the data collection rule
    az monitor data-collection rule create \
      --resource-group "$resourceGroupName" \
      --name "$dataCollectionRuleName" \
      --rule-file "$ruleFile"
    ```

    Note

    Azure CLI commands use the Azure Resource Manager endpoint from the current CLI context, so *management.azure.com* doesn't need to be specified in the command syntax.

    The `my-dcr.json` file is a resource request body for the preceding command, not an ARM deployment template. When adapting an existing DCR:

    - Add the table's stream declaration under `properties.streamDeclarations` and its route under `properties.dataFlows`.
    - Reuse or add the workspace destination under `properties.destinations.logAnalytics`. Keep all other streams, destination entries, data flows, and resource settings.

Define the ingestion stream, workspace destination, and data flow

    ```json
    {
      "location": "<Location>",
      "kind": "Direct",
      "properties": {
        "streamDeclarations": {
          "Custom-<TableName>_CL": {
            "columns": [
              {
                "name": "TimeGenerated",
                "type": "datetime"
              },
              {
                "name": "StringProperty",
                "type": "string"
              },
              {
                "name": "IntProperty",
                "type": "int"
              },
              {
                "name": "LongProperty",
                "type": "long"
              },
              {
                "name": "RealProperty",
                "type": "real"
              },
              {
                "name": "BooleanProperty",
                "type": "boolean"
              },
              {
                "name": "DateTimeProperty",
                "type": "datetime"
              },
              {
                "name": "DynamicProperty",
                "type": "dynamic"
              }
            ]
          }
        },
        "destinations": {
          "logAnalytics": [
            {
              "workspaceResourceId": "/subscriptions/<SubscriptionId>/resourceGroups/<ResourceGroupName>/providers/Microsoft.OperationalInsights/workspaces/<WorkspaceName>",
              "name": "<WorkspaceName>"
            }
          ]
        },
        "dataFlows": [
          {
            "streams": [
              "Custom-<TableName>_CL"
            ],
            "transformKql": "source",
            "destinations": [
              "<WorkspaceName>"
            ],
            "outputStream": "Custom-<TableName>_CL"
          }
        ]
      }
    }
    ```

# [Azure PowerShell](#tab/powershell)
The following Azure PowerShell examples use the [`New-AzOperationalInsightsTable`](/en-us/powershell/module/az.operationalinsights/new-azoperationalinsightstable) cmdlet. The Auxiliary plan example uses [Invoke-AzRestMethod](/en-us/powershell/module/az.accounts/invoke-azrestmethod) to call the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

1. Create the table. This example creates a custom table with the `Analytics` plan.

    ```powershell
    # Set variables
    $resourceGroupName = "<ResourceGroupName>"
    $workspaceName = "<WorkspaceName>"
    $tableName = "<TableName>_CL"

    # Define parameters for New-AzOperationalInsightsTable
    $newAzOperationalInsightsTableParams = @{
        ResourceGroupName = $resourceGroupName
        WorkspaceName = $workspaceName
        TableName = $tableName
        RetentionInDays = 31
        TotalRetentionInDays = 365
        Plan = 'Analytics'
        Description = 'My custom table created with PowerShell'
        Column = @{'TimeGenerated'='DateTime'; 'RawData'='String'}
    }

    New-AzOperationalInsightsTable @newAzOperationalInsightsTableParams
    ```

    To create a custom table with the `Auxiliary` plan, use the `Invoke-AzRestMethod` command to send a `PUT` request to the Logs management REST API. The request body specifies the table schema and the table plan.

    ```powershell
    # Set variables
    $resourceGroupName = "<ResourceGroupName>"
    $workspaceName = "<WorkspaceName>"
    $tableName = "<TableName>_CL"
    $apiVersion = "<ApiVersion>"
    $payloadFile = ".\my-table.json"

    # Get the subscription ID from the current Azure PowerShell context
    $subscriptionId = (Get-AzContext).Subscription.Id

    # Build the request URL
    $path = "/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
    $provider = "Microsoft.OperationalInsights/workspaces/$workspaceName/tables/$tableName"
    $url = "$path/providers/$provider"

    # Define parameters for Invoke-AzRestMethod
    $invokeAzRestMethodParams = @{
        Method  = "PUT"
        Path    = "${url}?api-version=$apiVersion"
        Payload = Get-Content -Raw -Path $payloadFile
    }

    # Create the custom table
    Invoke-AzRestMethod @invokeAzRestMethodParams
    ```

    Note

    This sample lists all the supported column data types except `guid`. Log Analytics stores and queries GUIDs as `string` types even if you define the column as `guid`.

Define the Auxiliary table schema and retention settings

    ```json
    {
      "properties": {
        "schema": {
          "name": "<TableName>_CL",
          "columns": [
            {
              "name": "TimeGenerated",
              "type": "dateTime"
            },
            {
              "name": "StringProperty",
              "type": "string"
            },
            {
              "name": "IntProperty",
              "type": "int"
            },
            {
              "name": "LongProperty",
              "type": "long"
            },
            {
              "name": "RealProperty",
              "type": "real"
            },
            {
              "name": "BooleanProperty",
              "type": "boolean"
            },
            {
              "name": "DateTimeProperty",
              "type": "dateTime"
            },
            {
              "name": "DynamicProperty",
              "type": "dynamic"
            }
          ]
        },
        "totalRetentionInDays": 365,
        "plan": "Auxiliary"
      }
    }
    ```
2. Create a data collection rule that routes data sent through the Logs Ingestion API to the custom table. This PowerShell example uses the [New-AzDataCollectionRule](/en-us/powershell/module/az.monitor/new-azdatacollectionrule) cmdlet to create a Direct DCR.

    Save the JSON request body shown later in this step as `my-dcr.json` in your current directory before running the command.

    ```powershell
    # Set variables
    $resourceGroupName = "<ResourceGroupName>"
    $dataCollectionRuleName = "<DataCollectionRuleName>"
    $jsonFilePath = Join-Path -Path (Get-Location) -ChildPath "my-dcr.json"

    $newAzDataCollectionRuleParams = @{
        Name              = $dataCollectionRuleName
        ResourceGroupName = $resourceGroupName
        JsonFilePath      = $jsonFilePath
    }

    New-AzDataCollectionRule @newAzDataCollectionRuleParams
    ```

    Note

    Azure PowerShell cmdlets use the Azure Resource Manager endpoint from the current Az context, so *management.azure.com* doesn’t need to be specified in the cmdlet syntax.

    The `my-dcr.json` file is a resource request body for the preceding command, not an ARM deployment template. When adapting an existing DCR:

    - Add the table's stream declaration under `properties.streamDeclarations` and its route under `properties.dataFlows`.
    - Reuse or add the workspace destination under `properties.destinations.logAnalytics`. Keep all other streams, destination entries, data flows, and resource settings.

Define the ingestion stream, workspace destination, and data flow

    ```json
    {
      "location": "<Location>",
      "kind": "Direct",
      "properties": {
        "streamDeclarations": {
          "Custom-<TableName>_CL": {
            "columns": [
              {
                "name": "TimeGenerated",
                "type": "datetime"
              },
              {
                "name": "StringProperty",
                "type": "string"
              },
              {
                "name": "IntProperty",
                "type": "int"
              },
              {
                "name": "LongProperty",
                "type": "long"
              },
              {
                "name": "RealProperty",
                "type": "real"
              },
              {
                "name": "BooleanProperty",
                "type": "boolean"
              },
              {
                "name": "DateTimeProperty",
                "type": "datetime"
              },
              {
                "name": "DynamicProperty",
                "type": "dynamic"
              }
            ]
          }
        },
        "destinations": {
          "logAnalytics": [
            {
              "workspaceResourceId": "/subscriptions/<SubscriptionId>/resourceGroups/<ResourceGroupName>/providers/Microsoft.OperationalInsights/workspaces/<WorkspaceName>",
              "name": "<WorkspaceName>"
            }
          ]
        },
        "dataFlows": [
          {
            "streams": [
              "Custom-<TableName>_CL"
            ],
            "transformKql": "source",
            "destinations": [
              "<WorkspaceName>"
            ],
            "outputStream": "Custom-<TableName>_CL"
          }
        ]
      }
    }
    ```

# [REST](#tab/rest)
The following REST examples use the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) and [Data collection rules](../fundamentals/azure-monitor-rest-api-index#op-monitor-data-collection-rules) REST API operations.

1. Create the table. This example creates a custom table with `"plan": "Auxiliary"` in the request payload.

    Note

    This sample lists all the supported column data types except `guid`. Log Analytics stores and queries GUIDs as `string` types even if you define the column as `guid`.

    ```REST
    PUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}_CL?api-version={apiVersion}
    Authorization: Bearer {accessToken}
    Content-Type: application/json

    {
      "properties": {
        "schema": {
          "name": "<TableName>_CL",
          "columns": [
            {"name": "TimeGenerated",
              "type": "dateTime"},
            {"name": "StringProperty",
              "type": "string"},
            {"name": "IntProperty",
              "type": "int"},
            {"name": "LongProperty",
              "type": "long"},
            {"name": "RealProperty",
              "type": "real"},
            {"name": "BooleanProperty",
              "type": "boolean"},
            {"name": "DateTimeProperty",
              "type": "dateTime"},
            {"name": "DynamicProperty",
              "type": "dynamic"}
          ]
        },
        "totalRetentionInDays": 365,
        "plan": "Auxiliary"
      }
    }
    ```
2. [Create a data collection rule](tutorial-logs-ingestion-api#create-data-collection-rule). Here's a sample with `kind` set to `Direct`. This DCR type doesn't require a data collection endpoint (DCE) because it creates its own `logsIngestion` endpoint.

    - `<WorkspaceName>` is the name of your Log Analytics workspace.
    - `<TableName>_CL` is the name of your table.
    - `columns` includes the same columns you defined when you created the table.

Create a DCR to route Logs Ingestion API data to the table

    ```REST
    PUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionRules/{dataCollectionRuleName}?api-version={apiVersion}
    Authorization: Bearer {accessToken}
    Content-Type: application/json

    {
      "location": "<Location>",
      "kind": "Direct",
      "properties": {
        "streamDeclarations": {
          "Custom-<TableName>_CL": {
            "columns": [
              {
                "name": "TimeGenerated",
                "type": "datetime"
              },
              {
                "name": "StringProperty",
                "type": "string"
              },
              {
                "name": "IntProperty",
                "type": "int"
              },
              {
                "name": "LongProperty",
                "type": "long"
              },
              {
                "name": "RealProperty",
                "type": "real"
              },
              {
                "name": "BooleanProperty",
                "type": "boolean"
              },
              {
                "name": "DateTimeProperty",
                "type": "datetime"
              },
              {
                "name": "DynamicProperty",
                "type": "dynamic"
              }
            ]
          }
        },
        "destinations": {
          "logAnalytics": [
            {
              "workspaceResourceId": "/subscriptions/<SubscriptionId>/resourceGroups/<ResourceGroupName>/providers/Microsoft.OperationalInsights/workspaces/<WorkspaceName>",
              "name": "<WorkspaceName>"
            }
          ]
        },
        "dataFlows": [
          {
            "streams": [
              "Custom-<TableName>_CL"
            ],
            "transformKql": "source",
            "destinations": [
              "<WorkspaceName>"
            ],
            "outputStream": "Custom-<TableName>_CL"
          }
        ]
      }
    }
    ```

# [Bicep](#tab/bicep)
1. Create the table by using the following Bicep example. The example uses the [Microsoft.OperationalInsights workspaces/tables](/en-us/azure/templates/microsoft.operationalinsights/workspaces/tables?pivots=deployment-language-bicep) resource type to create an Auxiliary table with a custom schema.

    The sample lists all supported column data types except `guid`. Log Analytics stores and queries GUIDs as `string` types even if you define the column as `guid`.

Create an Auxiliary table with a custom column schema

    ```bicep
    param workspaceName string = '<WorkspaceName>'
    param tableName string = '<TableName>_CL'

    resource workspace 'Microsoft.OperationalInsights/workspaces@<ApiVersion>' existing = {
      name: workspaceName
    }

    resource table 'Microsoft.OperationalInsights/workspaces/tables@<ApiVersion>' = {
      parent: workspace
      name: tableName
      properties: {
        schema: {
          name: tableName
          columns: [
            {
              name: 'TimeGenerated'
              type: 'dateTime'
            }
            {
              name: 'StringProperty'
              type: 'string'
            }
            {
              name: 'IntProperty'
              type: 'int'
            }
            {
              name: 'LongProperty'
              type: 'long'
            }
            {
              name: 'RealProperty'
              type: 'real'
            }
            {
              name: 'BooleanProperty'
              type: 'boolean'
            }
            {
              name: 'DateTimeProperty'
              type: 'dateTime'
            }
            {
              name: 'DynamicProperty'
              type: 'dynamic'
            }
          ]
        }
        totalRetentionInDays: 365
        plan: 'Auxiliary'
      }
    }
    ```
2. Create a DCR by using the following Bicep example, which uses the [Microsoft.Insights dataCollectionRules](/en-us/azure/templates/microsoft.insights/datacollectionrules?pivots=deployment-language-bicep) resource type.

Create a DCR to route Logs Ingestion API data to the table

    ```bicep
    @description('Specifies the name of the data collection rule to create.')
    param dataCollectionRuleName string = '<DataCollectionRuleName>'

    @description('Specifies the region in which to create the data collection rule. It must be the same region as the destination Log Analytics workspace.')
    param location string = '<Location>'

    @description('Specifies the ID of the subscription that contains the Log Analytics workspace.')
    param subscriptionId string = '<SubscriptionId>'

    @description('Specifies the name of the resource group that contains the Log Analytics workspace.')
    param resourceGroupName string = '<ResourceGroupName>'

    @description('Specifies the name of the Log Analytics workspace in which you created a custom table with the Auxiliary plan.')
    param workspaceName string = '<WorkspaceName>'

    var workspaceResourceId = resourceId(
      subscriptionId,
      resourceGroupName,
      'Microsoft.OperationalInsights/workspaces',
      workspaceName
    )

    resource dataCollectionRule 'Microsoft.Insights/dataCollectionRules@<ApiVersion>' = {
      name: dataCollectionRuleName
      location: location
      kind: 'Direct'
      properties: {
        streamDeclarations: {
          'Custom-<TableName>_CL': {
            columns: [
              {
                name: 'TimeGenerated'
                type: 'datetime'
              }
              {
                name: 'StringProperty'
                type: 'string'
              }
              {
                name: 'IntProperty'
                type: 'int'
              }
              {
                name: 'LongProperty'
                type: 'long'
              }
              {
                name: 'RealProperty'
                type: 'real'
              }
              {
                name: 'BooleanProperty'
                type: 'boolean'
              }
              {
                name: 'DateTimeProperty'
                type: 'datetime'
              }
              {
                name: 'DynamicProperty'
                type: 'dynamic'
              }
            ]
          }
        }
        destinations: {
          logAnalytics: [
            {
              workspaceResourceId: workspaceResourceId
              name: workspaceName
            }
          ]
        }
        dataFlows: [
          {
            streams: [
              'Custom-<TableName>_CL'
            ]
            transformKql: 'source'
            destinations: [
              workspaceName
            ]
            outputStream: 'Custom-<TableName>_CL'
          }
        ]
      }
    }

    output dataCollectionRuleId string = dataCollectionRule.id
    ```

# [ARM template](#tab/arm)
1. Create the table by using the following example Azure Resource Manager template (ARM template). This JSON example uses the [Microsoft.OperationalInsights workspaces/tables](/en-us/azure/templates/microsoft.operationalinsights/workspaces/tables?pivots=deployment-language-arm-template) resource type to create an **Auxiliary / Lake** table with a custom schema.

    Note

    This sample lists all the supported column data types except `guid`. Log Analytics stores and queries GUIDs as `string` types even if you define the column as `guid`.

Create an Auxiliary table with a custom column schema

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
          "defaultValue": "<TableName>_CL"
        }
      },
      "resources": [
        {
          "type": "Microsoft.OperationalInsights/workspaces/tables",
          "apiVersion": "<ApiVersion>",
          "name": "[format('{0}/{1}', parameters('workspaceName'), parameters('tableName'))]",
          "properties": {
            "schema": {
              "name": "[parameters('tableName')]",
              "columns": [
                {
                  "name": "TimeGenerated",
                  "type": "dateTime"
                },
                {
                  "name": "StringProperty",
                  "type": "string"
                },
                {
                  "name": "IntProperty",
                  "type": "int"
                },
                {
                  "name": "LongProperty",
                  "type": "long"
                },
                {
                  "name": "RealProperty",
                  "type": "real"
                },
                {
                  "name": "BooleanProperty",
                  "type": "boolean"
                },
                {
                  "name": "DateTimeProperty",
                  "type": "dateTime"
                },
                {
                  "name": "DynamicProperty",
                  "type": "dynamic"
                }
              ]
            },
            "totalRetentionInDays": 365,
            "plan": "Auxiliary"
          }
        }
      ]
    }
    ```
2. Create a data collection rule that collects data from your data source and sends it to the custom table. The following ARM template example uses the [Microsoft.Insights dataCollectionRules](/en-us/azure/templates/microsoft.insights/datacollectionrules?pivots=deployment-language-arm-template) resource type.

Create a DCR to route Logs Ingestion API data to the table

    ```json
    {
      "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
      "contentVersion": "1.0.0.0",
      "parameters": {
        "dataCollectionRuleName": {
          "type": "string",
          "defaultValue": "<DataCollectionRuleName>",
          "metadata": {
            "description": "Specifies the name of the data collection rule to create."
          }
        },
        "location": {
          "type": "string",
          "defaultValue": "<Location>",
          "metadata": {
            "description": "Specifies the region in which to create the data collection rule. It must be the same region as the destination Log Analytics workspace."
          }
        },
        "subscriptionId": {
          "type": "string",
          "defaultValue": "<SubscriptionId>",
          "metadata": {
            "description": "Specifies the ID of the subscription that contains the Log Analytics workspace."
          }
        },
        "resourceGroupName": {
          "type": "string",
          "defaultValue": "<ResourceGroupName>",
          "metadata": {
            "description": "Specifies the name of the resource group that contains the Log Analytics workspace."
          }
        },
        "workspaceName": {
          "type": "string",
          "defaultValue": "<WorkspaceName>",
          "metadata": {
            "description": "Specifies the name of the Log Analytics workspace in which you created a custom table with the Auxiliary plan."
          }
        }
      },
      "variables": {
        "workspaceResourceId": "[resourceId(parameters('subscriptionId'), parameters('resourceGroupName'), 'Microsoft.OperationalInsights/workspaces', parameters('workspaceName'))]"
      },
      "resources": [
        {
          "type": "Microsoft.Insights/dataCollectionRules",
          "name": "[parameters('dataCollectionRuleName')]",
          "location": "[parameters('location')]",
          "apiVersion": "<ApiVersion>",
          "kind": "Direct",
          "properties": {
            "streamDeclarations": {
              "Custom-<TableName>_CL": {
                "columns": [
                  {
                    "name": "TimeGenerated",
                    "type": "datetime"
                  },
                  {
                    "name": "StringProperty",
                    "type": "string"
                  },
                  {
                    "name": "IntProperty",
                    "type": "int"
                  },
                  {
                    "name": "LongProperty",
                    "type": "long"
                  },
                  {
                    "name": "RealProperty",
                    "type": "real"
                  },
                  {
                    "name": "BooleanProperty",
                    "type": "boolean"
                  },
                  {
                    "name": "DateTimeProperty",
                    "type": "datetime"
                  },
                  {
                    "name": "DynamicProperty",
                    "type": "dynamic"
                  }
                ]
              }
            },
            "destinations": {
              "logAnalytics": [
                {
                  "workspaceResourceId": "[variables('workspaceResourceId')]",
                  "name": "[parameters('workspaceName')]"
                }
              ]
            },
            "dataFlows": [
              {
                "streams": [
                  "Custom-<TableName>_CL"
                ],
                "transformKql": "source",
                "destinations": [
                  "[parameters('workspaceName')]"
                ],
                "outputStream": "Custom-<TableName>_CL"
              }
            ]
          }
        }
      ],
      "outputs": {
        "dataCollectionRuleId": {
          "type": "string",
          "value": "[resourceId('Microsoft.Insights/dataCollectionRules', parameters('dataCollectionRuleName'))]"
        }
      }
    }
    ```

---

## Delete a table

You can't delete Azure tables. How Azure removes data when you delete any other table depends on the table type.

For more information, see [What happens to data when you delete a table in a Log Analytics workspace](data-retention-configure#what-happens-to-data-when-you-delete-a-table-in-a-log-analytics-workspace).

# [Portal](#tab/portal-1)
To delete a table from the Azure portal:

1. From the Log Analytics workspace menu, select **Tables**.
2. Search for the tables you want to delete by name, or by selecting **Search results** in the **Type** field.

    [![Screenshot that shows the Tables screen for a Log Analytics workspace with the Filter by name and Type fields highlighted.](media/search-job/search-results-on-log-analytics-tables-screen.png)](media/search-job/search-results-on-log-analytics-tables-screen.png#lightbox)
3. Select the table you want to delete, select the ellipsis ( **...** ) to the right of the table, select **Delete**, and confirm the deletion by typing **yes**.

    [![Screenshot that shows the Delete Table screen for a table in a Log Analytics workspace.](media/search-job/delete-table.png)](media/search-job/delete-table.png#lightbox)

# [Azure CLI](#tab/cli-1)
The following Azure CLI example uses the [`az monitor log-analytics workspace table delete`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-delete) command.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
tableName="<TableName>_CL"

# Delete the table
az monitor log-analytics workspace table delete \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --name "$tableName" \
  --yes
```

# [Azure PowerShell](#tab/powershell-1)
The following Azure PowerShell example uses [Invoke-AzRestMethod](/en-us/powershell/module/az.accounts/invoke-azrestmethod) to call the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"
$tableName = "<TableName>_CL"
$apiVersion = "<ApiVersion>"

# Get the subscription ID from the current Azure PowerShell context
$subscriptionId = (Get-AzContext).Subscription.Id

# Build the request URL
$path = "/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
$provider = "Microsoft.OperationalInsights/workspaces/$workspaceName/tables/$tableName"
$url = "$path/providers/$provider"

# Define parameters for Invoke-AzRestMethod
$invokeAzRestMethodParams = @{
    Method = "DELETE"
    Path   = "${url}?api-version=$apiVersion"
}

# Delete the table
Invoke-AzRestMethod @invokeAzRestMethodParams
```

# [REST](#tab/rest-1)
The following REST example uses the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

```REST
DELETE https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}_CL?api-version={apiVersion}
Authorization: Bearer {accessToken}
```

---

## Add or delete a custom column

Custom tables let you modify the schema by adding or deleting columns after you create the table. In Azure tables, you can only add and delete custom columns.

Important

Whenever you update a table schema, be sure to [update any data collection rules](../data-collection/data-collection-rule-overview) that send data to the table. The table schema you define in your data collection rule determines how Azure Monitor streams data to the destination table. Azure Monitor doesn't update data collection rules automatically when you make table schema changes.

Use these rules when defining column names for custom tables:

- Column names must start with a letter (A-Z or a-z).
- After the first character, use only letters, digits, or underscores.
- Don't use spaces, dots, dashes, or other punctuation in column names.
- Non-ASCII letters (for example, Æ, É, Ö) aren't supported in column names.
- Column names are only case sensitive for Analytics and Basic tables. Auxiliary log table ingestion drops data with duplicate column names when the only difference is case.
- Column names must be 2 to 45 characters long.
- Custom column names in Azure tables must end in `_CF`.
- The **GUID** type is a logical annotation, but the values are stored and queried as strings. For more information, see [Column data types in Azure Monitor Logs](logs-table-overview#column-data-types).
- Don't use names that conflict with system or reserved columns, including `id`, `BilledSize`, `IsBillable`, `InvalidTimeGenerated`, `TenantId`, `Title`, `Type`, `UniqueId`, `_ItemId`, `_ResourceGroup`, `_ResourceId`, `_SubscriptionId`, `_TimeReceived`.

These schema rules are stricter than [general Kusto identifier rules](/en-us/kusto/query/schema-entities/entity-names). Kusto can reference unusual property names with quoting in queries, but the custom table schema accepts only letters, digits, and underscores for column names.

# [Portal](#tab/portal-1)
To add a custom column to a table in your Log Analytics workspace, or delete a column:

1. From the **Log Analytics workspaces** menu, select **Tables**.
2. Select the ellipsis ( **...** ) to the right of the table you want to edit and select **Edit schema**.

    This action opens the **Schema Editor** screen.
3. Scroll down to the **Custom Columns** section of the **Schema Editor** screen.

    [![Screenshot showing the Schema Editor screen with the Add a column and Delete buttons highlighted.](media/create-custom-table/add-or-delete-column-azure-monitor-logs.png)](media/create-custom-table/add-or-delete-column-azure-monitor-logs.png#lightbox)
4. To add a new column:

    1. Select **Add a column**.
    2. Set the column name and description (optional), and select the expected value type from the **Type** dropdown.
    3. Select **Save** to save the new column.
5. To delete a column, select the **Delete** icon to the left of the column you want to delete.

# [Azure CLI](#tab/cli-1)
The following Azure CLI example uses the [`az monitor log-analytics workspace table update`](/en-us/cli/azure/monitor/log-analytics/workspace/table#az-monitor-log-analytics-workspace-table-update) command.

The `--columns` argument replaces the custom column set rather than adding to it. List every custom column you want the table to keep. Any column you omit is deleted, so the same command both adds and deletes columns. To delete all custom columns, use the REST or Azure PowerShell example with an empty `columns` array.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
workspaceName="<WorkspaceName>"
tableName="<TableName>"

# Replace the custom column set
az monitor log-analytics workspace table update \
  --resource-group "$resourceGroupName" \
  --workspace-name "$workspaceName" \
  --name "$tableName" \
  --columns Custom1_CF=string
```

# [Azure PowerShell](#tab/powershell-1)
The following Azure PowerShell examples use [Invoke-AzRestMethod](/en-us/powershell/module/az.accounts/invoke-azrestmethod) to call the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

**Add a custom column**

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$workspaceName = "<WorkspaceName>"
$tableName = "<TableName>"
$apiVersion = "<ApiVersion>"
$payloadFile = ".\add-column.json"

# Get the subscription ID from the current Azure PowerShell context
$subscriptionId = (Get-AzContext).Subscription.Id

# Build the request URL
$path = "/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
$provider = "Microsoft.OperationalInsights/workspaces/$workspaceName/tables/$tableName"
$url = "$path/providers/$provider"

# Define parameters for Invoke-AzRestMethod
$invokeAzRestMethodParams = @{
    Method  = "PUT"
    Path    = "${url}?api-version=$apiVersion"
    Payload = Get-Content -Raw -Path $payloadFile
}

# Add the custom column
Invoke-AzRestMethod @invokeAzRestMethodParams
```

```json
{
  "properties": {
    "schema": {
      "name": "<TableName>",
      "columns": [
        {
          "name": "Custom1_CF",
          "type": "string",
          "description": "First custom column"
        }
      ]
    }
  }
}
```

The `PUT` call returns the updated table properties, which include the newly added column.

**Replace a custom column**

To delete a column and add another one, send a `PUT` request that includes only the columns you want to keep. The following example replaces `Custom1_CF` with `Custom2_CF`:

```json
{
  "properties": {
    "schema": {
      "name": "<TableName>",
      "columns": [
        {
          "name": "Custom2_CF",
          "type": "datetime",
          "description": "Replacement custom column"
        }
      ]
    }
  }
}
```

**Delete all custom columns**

To delete all custom columns from a table, send a `PUT` request with an empty `columns` array:

```json
{
  "properties": {
    "schema": {
      "name": "<TableName>",
      "columns": []
    }
  }
}
```

# [REST](#tab/rest-1)
The following REST examples use the [Tables](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

To add a custom column, send a `PUT` request with the updated schema. Include the new column in the `columns` array. The request returns the updated table properties.

To delete a custom column, send the same `PUT` request but omit the column from the `columns` array. To delete all custom columns, send an empty `columns` array.

```REST
PUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/tables/{tableName}?api-version={apiVersion}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "properties": {
    "schema": {
      "name": "<TableName>",
      "columns": [
        {"name": "<ColumnName>",
          "type": "string",
          "description": "Custom column description"}
      ]
    }
  }
}
```

---
