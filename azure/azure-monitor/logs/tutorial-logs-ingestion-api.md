---
source: https://learn.microsoft.com/azure/azure-monitor/logs/tutorial-logs-ingestion-api
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "kMtwYnENsfahrvgpxbsVsVcSF4E="
last_modified: Mon, 14 Dec 2026 19:26:10 GMT
learn_updated_at: 2026-10-15T06:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/tutorial-logs-ingestion-api
sha256: 790f3c767a1826ffaacb5a14731f69ebecc9439da585019140fbf37dea9cec5d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Send data to Azure Monitor Logs with Logs ingestion API (Resource Manager templates) - Azure Monitor

The [Logs Ingestion API](logs-ingestion-api-overview) in Azure Monitor allows you to send custom data to a Log Analytics workspace. This tutorial uses Azure Resource Manager templates (ARM templates) to walk through configuration of the components required to support the API and then provides a sample application using both the REST API and client libraries for [.NET](/en-us/dotnet/api/overview/azure/Monitor.Ingestion-readme), [Go](https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/monitor/ingestion/azlogs), [Java](/en-us/java/api/overview/azure/monitor-ingestion-readme), [JavaScript](/en-us/javascript/api/overview/azure/monitor-ingestion-readme), and [Python](/en-us/python/api/overview/azure/monitor-ingestion-readme).

Note

This tutorial uses ARM templates to configure the components required to support the Logs ingestion API. See [Tutorial: Send data to Azure Monitor Logs with Logs ingestion API (Azure portal)](tutorial-logs-ingestion-portal) for a similar tutorial that uses the Azure portal UI to configure these components.

The steps required to configure the Logs ingestion API are as follows:

1. Create a Microsoft Entra application to authenticate against the API.
2. Create a custom table in a Log Analytics workspace. This is the table you'll be sending data to.
3. Create a data collection rule (DCR) to direct the data to the target table.
4. Give the Microsoft Entra application access to the DCR.
5. See [Sample code to send data to Azure Monitor using Logs ingestion API](tutorial-logs-ingestion-code) for sample code to send data to using the Logs ingestion API.

Note

This article includes options for using a DCR ingestion endpoint or a data collection endpoint (DCE). Choose either one, but a DCE is required with Logs ingestion API if private link is used. See [When is a DCE required?](../data-collection/data-collection-endpoint-overview#when-is-a-dce-required).

## Prerequisites

To complete this tutorial, you need:

- A Log Analytics workspace where you have at least [contributor rights](manage-access#azure-rbac).
- [Permissions to create DCR objects](../data-collection/data-collection-rule-create-edit#permissions) in the workspace.

## Collect workspace details

Start by gathering information that you'll need from your workspace.

Go to your workspace in the **Log Analytics workspaces** menu in the Azure portal. On the **Properties** page, copy the **Resource ID** and save it for later use. Record the subscription ID, resource group name, workspace name, and workspace region.

Note

The templates use those individual values to construct the workspace resource ID.

[![Screenshot that shows the workspace resource ID.](media/tutorial-logs-ingestion-api/workspace-resource-id.png)](media/tutorial-logs-ingestion-api/workspace-resource-id.png#lightbox)

## Create Microsoft Entra application

Start by registering a Microsoft Entra application to authenticate against the API.

Note

Any Resource Manager authentication scheme is supported, but this tutorial follows the [Client Credential Grant Flow scheme](/en-us/azure/active-directory/develop/v2-oauth2-client-creds-grant-flow).

1. On the **Microsoft Entra ID** menu in the Azure portal, select **App registrations** &gt; **New registration**.

    [![Screenshot that shows the app registration screen.](media/tutorial-logs-ingestion-portal/new-app-registration.png)](media/tutorial-logs-ingestion-portal/new-app-registration.png#lightbox)
2. Give the application a name and change the tenancy scope if the default isn't appropriate for your environment. A **Redirect URI** isn't required.

    [![Screenshot that shows app details.](media/tutorial-logs-ingestion-portal/new-app-name.png)](media/tutorial-logs-ingestion-portal/new-app-name.png#lightbox)
3. After registration, you can view the details of the application. Note the **Application (client) ID** and the **Directory (tenant) ID**. You'll need these values later in the process.

    [![Screenshot that shows the app ID.](media/tutorial-logs-ingestion-portal/new-app-id.png)](media/tutorial-logs-ingestion-portal/new-app-id.png#lightbox)
4. Generate an application client secret, which is similar to creating a password to use with a username. Select **Certificates & secrets** &gt; **New client secret**. Give the secret a name to identify its purpose and select an **Expires** duration.

    Note

    The option **12 months** is selected here. For a production implementation, follow best practices for a secret rotation procedure or use a more secure authentication mode, such as a certificate.

    [![Screenshot that shows the secret for the new app.](media/tutorial-logs-ingestion-portal/new-app-secret.png)](media/tutorial-logs-ingestion-portal/new-app-secret.png#lightbox)
5. Select **Add** to save the secret and then note the **Value**. Ensure that you record this value because you can't recover it after you leave this page. Use the same security measures as you would for safekeeping a password because it's the functional equivalent.

    [![Screenshot that shows the secret value for the new app.](media/tutorial-logs-ingestion-portal/new-app-secret-value.png)](media/tutorial-logs-ingestion-portal/new-app-secret-value.png#lightbox)

## Create data collection endpoint

A [DCE](../data-collection/data-collection-endpoint-overview) provides an ingestion endpoint for data sent to Azure Monitor. Skip this section if you use the DCR ingestion endpoint without private link. If you use a DCE, configure it, link it to the DCR, and use its ingestion endpoint in your application. The DCE must be in the same region as the DCR and the destination Log Analytics workspace.

1. In the Azure portal's search box, enter **template** and then select **Deploy a custom template**.

    [![Screenshot that shows how to deploy a custom template.](media/tutorial-workspace-transformations-api/deploy-custom-template.png)](media/tutorial-workspace-transformations-api/deploy-custom-template.png#lightbox)
2. Select **Build your own template in the editor**.

    [![Screenshot that shows how to build a template in the editor.](media/tutorial-workspace-transformations-api/build-custom-template.png)](media/tutorial-workspace-transformations-api/build-custom-template.png#lightbox)
3. For the portal procedure, use the **ARM template** tab, configure the template in the editor, and select **Save**. You can instead use the Bicep equivalent with the [Bicep deployment commands](/en-us/azure/azure-resource-manager/bicep/deploy-to-resource-group).

    [![Screenshot that shows how to edit an ARM template.](media/tutorial-workspace-transformations-api/edit-template.png)](media/tutorial-workspace-transformations-api/edit-template.png#lightbox)

    Note

    The following templates create a DCE for this tutorial:

    - Use the same region as the workspace and DCR.
    - The sample enables public network access. For private-link ingestion, follow [Azure Monitor Private Link configuration](../fundamentals/private-link-configure) and retain the required network settings.

    Template deployments create or update resources; they aren't partial PATCH operations. If you reuse an existing DCE, preserve its network access, identity, tags, and other required configuration.

# [Bicep](#tab/bicep)
The following Bicep example uses the [`Microsoft.Insights/dataCollectionEndpoints`](/en-us/azure/templates/microsoft.insights/datacollectionendpoints?pivots=deployment-language-bicep) resource type.

    ```bicep
    @description('Specifies the name of the data collection endpoint to create.')
    param dataCollectionEndpointName string = '<DataCollectionEndpointName>'

    @description('Specifies the region for the data collection endpoint.')
    param azureRegion string = '<AzureRegion>'

    resource dataCollectionEndpoint 'Microsoft.Insights/dataCollectionEndpoints@<ApiVersion>' = {
      name: dataCollectionEndpointName
      location: azureRegion
      properties: {
        networkAcls: {
          publicNetworkAccess: 'Enabled'
        }
      }
    }

    output dataCollectionEndpointId string = dataCollectionEndpoint.id
    ```

# [ARM template](#tab/arm)
The following ARM template example uses the [`Microsoft.Insights/dataCollectionEndpoints`](/en-us/azure/templates/microsoft.insights/datacollectionendpoints?pivots=deployment-language-arm-template) resource type.

    ```json
    {
      "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
      "contentVersion": "1.0.0.0",
      "parameters": {
        "dataCollectionEndpointName": {
          "type": "string",
          "defaultValue": "<DataCollectionEndpointName>",
          "metadata": {
            "description": "Specifies the name of the data collection endpoint to create."
          }
        },
        "azureRegion": {
          "type": "string",
          "defaultValue": "<AzureRegion>",
          "metadata": {
            "description": "Specifies the region for the data collection endpoint."
          }
        }
      },
      "resources": [
        {
          "type": "Microsoft.Insights/dataCollectionEndpoints",
          "apiVersion": "<ApiVersion>",
          "name": "[parameters('dataCollectionEndpointName')]",
          "location": "[parameters('azureRegion')]",
          "properties": {
            "networkAcls": {
              "publicNetworkAccess": "Enabled"
            }
          }
        }
      ],
      "outputs": {
        "dataCollectionEndpointId": {
          "type": "string",
          "value": "[resourceId('Microsoft.Insights/dataCollectionEndpoints', parameters('dataCollectionEndpointName'))]"
        }
      }
    }
    ```

---
4. On the **Custom deployment** screen, specify a **Subscription** and **Resource group** to store the DCE, and provide the template parameters. Set `azureRegion` to the workspace's region.

    [![Screenshot to edit custom deployment values.](media/tutorial-logs-ingestion-api/data-collection-endpoint-custom-deploy.png)](media/tutorial-logs-ingestion-api/data-collection-endpoint-custom-deploy.png#lightbox)
5. Select **Review + create** and then select **Create** after you review the details.
6. Select **JSON View** to view other details for the DCE. Copy the **Resource ID** and the **logsIngestion endpoint** which you'll need in a later step.

    [![Screenshot that shows the DCE resource ID.](media/tutorial-logs-ingestion-api/data-collection-endpoint-json.png)](media/tutorial-logs-ingestion-api/data-collection-endpoint-json.png#lightbox)

## Create new table in Log Analytics workspace

A custom table must be created before you can send data to it. Consider these constraints when you create the table:

- Each column requires the `name`, `type`, and `description` properties.
- The properties `isHidden` and `isDefaultDisplay` both default to `false` if you don't specify them.
- Possible data types are `string`, `int`, `long`, `real`, `boolean`, `dateTime`, and `dynamic`. The API and portal UI accept `guid` as a column type, but GUIDs are stored and queried as `string` type. When you define the stream in your data collection rule, declare GUID columns as `string`. For more information, see [GUID columns and data type differences](logs-table-overview#column-data-types).
- Custom tables must use a suffix of `_CL`.

Note

This tutorial uses PowerShell from Azure Cloud Shell to make REST API calls by using the Azure Monitor **Tables** API. You can use any other valid method to make these calls.

Use a new `MyTable_CL` table for this tutorial. Before applying the request to an existing table, preserve its other columns and its plan and retention settings.

1. Select the **Cloud Shell** button in the Azure portal and ensure the environment is set to **PowerShell**.

    [![Screenshot that shows opening Cloud Shell.](media/tutorial-workspace-transformations-api/open-cloud-shell.png)](media/tutorial-workspace-transformations-api/open-cloud-shell.png#lightbox)
2. Run the following code in Cloud Shell to create the tutorial's `MyTable_CL` table.

    Note

    The table name matches the DCR output stream and the linked application samples.

    The following Azure PowerShell example uses [Invoke-AzRestMethod](/en-us/powershell/module/az.accounts/invoke-azrestmethod) to call the [`Tables - Create Or Update`](../fundamentals/azure-monitor-rest-api-index#op-logs-tables) REST API operation.

Create new table in Log Analytics workspace

    ```powershell
    # Set variables
    $resourceGroupName = "<ResourceGroupName>"
    $workspaceName = "<WorkspaceName>"
    $tableName = "MyTable_CL"
    $apiVersion = "<ApiVersion>"

    # Get the subscription ID from the current Azure PowerShell context
    $subscriptionId = (Get-AzContext).Subscription.Id

    # Build request URL
    $apiEndpoint = "https://management.azure.com"
    $path = "/subscriptions/$subscriptionId/resourceGroups/$resourceGroupName"
    $provider = "Microsoft.OperationalInsights/workspaces/$workspaceName"
    $queryString = "?api-version=$apiVersion"
    $url = "$apiEndpoint$path/providers/$provider/tables/$tableName$queryString"

    # Build request body
    $tableParams = @'
    {
      "properties": {
        "schema": {
          "name": "MyTable_CL",
          "columns": [
            {
              "name": "TimeGenerated",
              "type": "dateTime",
              "description": "The time at which the data was generated"
            },
            {
              "name": "Computer",
              "type": "string",
              "description": "The computer that generated the data"
            },
            {
              "name": "AdditionalContext",
              "type": "dynamic",
              "description": "Additional message properties"
            },
            {
              "name": "CounterName",
              "type": "string",
              "description": "Name of the counter"
            },
            {
              "name": "CounterValue",
              "type": "real",
              "description": "Value collected for the counter"
            }
          ]
        }
      }
    }
    '@

    # Define parameters for Invoke-AzRestMethod
    $invokeAzRestMethodParams = @{
      Uri = $url
      Method = "PUT"
      Payload = $tableParams
    }

    # Create the table
    Invoke-AzRestMethod @invokeAzRestMethodParams
    ```

## Create data collection rule

The [DCR](../data-collection/data-collection-rule-overview) defines how the data will be handled once it's received. This includes:

- Schema of data that's sent to the endpoint.
- [Transformation](../data-collection/data-collection-transformations) that's applied to the data before it's sent to the workspace.
- Destination workspace and table for the transformed data.

Note

Before you deploy either DCR template:

- Create the `MyTable_CL` table in the destination workspace with the schema from the preceding section.
- Use the same Azure region for the DCR, workspace, and DCE when applicable.
- Choose the DCR ingestion endpoint variant, or use the DCE variant with an existing DCE and its subscription, resource group, and resource name.
- When you reuse an existing DCR, retain the streams, destinations, data flows, identity, and other settings that it still requires.

Template deployments create or update resources; they aren't partial PATCH operations. When reusing a DCR, preserve its existing streams, destinations, data flows, identity, and other required settings.

1. In the Azure portal's search box, enter **template** and then select **Deploy a custom template**.

    [![Screenshot that shows how to deploy a custom template.](media/tutorial-workspace-transformations-api/deploy-custom-template.png)](media/tutorial-workspace-transformations-api/deploy-custom-template.png#lightbox)
2. Select **Build your own template in the editor**.

    [![Screenshot that shows how to build a template in the editor.](media/tutorial-workspace-transformations-api/build-custom-template.png)](media/tutorial-workspace-transformations-api/build-custom-template.png#lightbox)
3. Choose the endpoint variant that you need. For the portal procedure, configure the template from its **ARM template** tab in the editor and then select **Save**. Alternatively, deploy its Bicep counterpart with the [Bicep deployment commands](/en-us/azure/azure-resource-manager/bicep/deploy-to-resource-group).

    [![Screenshot that shows how to edit an ARM template.](media/tutorial-workspace-transformations-api/edit-template.png)](media/tutorial-workspace-transformations-api/edit-template.png#lightbox)

### DCR ingestion endpoint

    Note

    Notice the following details in the DCR defined in this template:

    - `streamDeclarations`: Column definitions of the incoming data.
    - `destinations`: Destination workspace.
    - `dataFlows`: Matches the stream with the destination workspace and specifies the transformation query and the destination table. The output of the destination query is what gets sent to the destination table.

# [Bicep](#tab/bicep)
The following Bicep example uses the [`Microsoft.Insights/dataCollectionRules`](/en-us/azure/templates/microsoft.insights/datacollectionrules?pivots=deployment-language-bicep) resource type.

Create a DCR with a direct ingestion endpoint

    ```bicep
    @description('Specifies the name of the data collection rule to create.')
    param dataCollectionRuleName string = '<DataCollectionRuleName>'

    @description('Specifies the region for the data collection rule.')
    param azureRegion string = '<AzureRegion>'

    @description('Specifies the subscription that contains the workspace.')
    param workspaceSubscriptionId string = '<WorkspaceSubscriptionId>'

    @description('Specifies the resource group that contains the workspace.')
    param workspaceResourceGroupName string = '<WorkspaceResourceGroupName>'

    @description('Specifies the name of the existing Log Analytics workspace.')
    param workspaceName string = '<WorkspaceName>'

    var workspaceResourceId = resourceId(
      workspaceSubscriptionId,
      workspaceResourceGroupName,
      'Microsoft.OperationalInsights/workspaces',
      workspaceName
    )

    resource dataCollectionRule 'Microsoft.Insights/dataCollectionRules@<ApiVersion>' = {
      name: dataCollectionRuleName
      location: azureRegion
      kind: 'Direct'
      properties: {
        streamDeclarations: {
          'Custom-MyTable': {
            columns: [
              {
                name: 'Time'
                type: 'datetime'
              }
              {
                name: 'Computer'
                type: 'string'
              }
              {
                name: 'AdditionalContext'
                type: 'string'
              }
              {
                name: 'CounterName'
                type: 'string'
              }
              {
                name: 'CounterValue'
                type: 'real'
              }
            ]
          }
        }
        destinations: {
          logAnalytics: [
            {
              workspaceResourceId: workspaceResourceId
              name: 'myworkspace'
            }
          ]
        }
        dataFlows: [
          {
            streams: [
              'Custom-MyTable'
            ]
            destinations: [
              'myworkspace'
            ]
            transformKql: 'source | extend jsonContext = parse_json(AdditionalContext) | project TimeGenerated = Time, Computer, AdditionalContext = jsonContext, CounterName=tostring(jsonContext.CounterName), CounterValue=toreal(jsonContext.CounterValue)'
            outputStream: 'Custom-MyTable_CL'
          }
        ]
      }
    }

    output dataCollectionRuleId string = dataCollectionRule.id
    ```

# [ARM template](#tab/arm)
The following ARM template example uses the [`Microsoft.Insights/dataCollectionRules`](/en-us/azure/templates/microsoft.insights/datacollectionrules?pivots=deployment-language-arm-template) resource type.

Create a DCR with a direct ingestion endpoint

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
        "azureRegion": {
          "type": "string",
          "defaultValue": "<AzureRegion>",
          "metadata": {
            "description": "Specifies the region for the data collection rule."
          }
        },
        "workspaceSubscriptionId": {
          "type": "string",
          "defaultValue": "<WorkspaceSubscriptionId>",
          "metadata": {
            "description": "Specifies the subscription that contains the workspace."
          }
        },
        "workspaceResourceGroupName": {
          "type": "string",
          "defaultValue": "<WorkspaceResourceGroupName>",
          "metadata": {
            "description": "Specifies the resource group that contains the workspace."
          }
        },
        "workspaceName": {
          "type": "string",
          "defaultValue": "<WorkspaceName>",
          "metadata": {
            "description": "Specifies the name of the existing Log Analytics workspace."
          }
        }
      },
      "variables": {
        "workspaceResourceId": "[resourceId(parameters('workspaceSubscriptionId'), parameters('workspaceResourceGroupName'), 'Microsoft.OperationalInsights/workspaces', parameters('workspaceName'))]"
      },
      "resources": [
        {
          "type": "Microsoft.Insights/dataCollectionRules",
          "apiVersion": "<ApiVersion>",
          "name": "[parameters('dataCollectionRuleName')]",
          "location": "[parameters('azureRegion')]",
          "kind": "Direct",
          "properties": {
            "streamDeclarations": {
              "Custom-MyTable": {
                "columns": [
                  {
                    "name": "Time",
                    "type": "datetime"
                  },
                  {
                    "name": "Computer",
                    "type": "string"
                  },
                  {
                    "name": "AdditionalContext",
                    "type": "string"
                  },
                  {
                    "name": "CounterName",
                    "type": "string"
                  },
                  {
                    "name": "CounterValue",
                    "type": "real"
                  }
                ]
              }
            },
            "destinations": {
              "logAnalytics": [
                {
                  "workspaceResourceId": "[variables('workspaceResourceId')]",
                  "name": "myworkspace"
                }
              ]
            },
            "dataFlows": [
              {
                "streams": [
                  "Custom-MyTable"
                ],
                "destinations": [
                  "myworkspace"
                ],
                "transformKql": "source | extend jsonContext = parse_json(AdditionalContext) | project TimeGenerated = Time, Computer, AdditionalContext = jsonContext, CounterName=tostring(jsonContext.CounterName), CounterValue=toreal(jsonContext.CounterValue)",
                "outputStream": "Custom-MyTable_CL"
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

### Data collection endpoint

    Note

    Notice the following details in the DCR defined in this template:

    - `dataCollectionEndpointId`: Resource ID of the data collection endpoint.
    - `streamDeclarations`: Column definitions of the incoming data.
    - `destinations`: Destination workspace.
    - `dataFlows`: Matches the stream with the destination workspace and specifies the transformation query and the destination table. The output of the destination query is what gets sent to the destination table.

# [Bicep](#tab/bicep)
The following Bicep example uses the [`Microsoft.Insights/dataCollectionRules`](/en-us/azure/templates/microsoft.insights/datacollectionrules?pivots=deployment-language-bicep) resource type.

Create a DCR that uses a data collection endpoint

    ```bicep
    @description('Specifies the name of the data collection rule to create.')
    param dataCollectionRuleName string = '<DataCollectionRuleName>'

    @description('Specifies the region for the data collection rule.')
    param azureRegion string = '<AzureRegion>'

    @description('Specifies the subscription that contains the workspace.')
    param workspaceSubscriptionId string = '<WorkspaceSubscriptionId>'

    @description('Specifies the resource group that contains the workspace.')
    param workspaceResourceGroupName string = '<WorkspaceResourceGroupName>'

    @description('Specifies the name of the existing Log Analytics workspace.')
    param workspaceName string = '<WorkspaceName>'

    @description('Specifies the subscription that contains the data collection endpoint.')
    param endpointSubscriptionId string = '<EndpointSubscriptionId>'

    @description('Specifies the resource group that contains the data collection endpoint.')
    param endpointResourceGroupName string = '<EndpointResourceGroupName>'

    @description('Specifies the name of the existing data collection endpoint.')
    param dataCollectionEndpointName string = '<DataCollectionEndpointName>'

    var workspaceResourceId = resourceId(
      workspaceSubscriptionId,
      workspaceResourceGroupName,
      'Microsoft.OperationalInsights/workspaces',
      workspaceName
    )
    var endpointResourceId = resourceId(
      endpointSubscriptionId,
      endpointResourceGroupName,
      'Microsoft.Insights/dataCollectionEndpoints',
      dataCollectionEndpointName
    )

    resource dataCollectionRule 'Microsoft.Insights/dataCollectionRules@<ApiVersion>' = {
      name: dataCollectionRuleName
      location: azureRegion
      kind: 'Direct'
      properties: {
        dataCollectionEndpointId: endpointResourceId
        streamDeclarations: {
          'Custom-MyTable': {
            columns: [
              {
                name: 'Time'
                type: 'datetime'
              }
              {
                name: 'Computer'
                type: 'string'
              }
              {
                name: 'AdditionalContext'
                type: 'string'
              }
              {
                name: 'CounterName'
                type: 'string'
              }
              {
                name: 'CounterValue'
                type: 'real'
              }
            ]
          }
        }
        destinations: {
          logAnalytics: [
            {
              workspaceResourceId: workspaceResourceId
              name: 'myworkspace'
            }
          ]
        }
        dataFlows: [
          {
            streams: [
              'Custom-MyTable'
            ]
            destinations: [
              'myworkspace'
            ]
            transformKql: 'source | extend jsonContext = parse_json(AdditionalContext) | project TimeGenerated = Time, Computer, AdditionalContext = jsonContext, CounterName=tostring(jsonContext.CounterName), CounterValue=toreal(jsonContext.CounterValue)'
            outputStream: 'Custom-MyTable_CL'
          }
        ]
      }
    }

    output dataCollectionRuleId string = dataCollectionRule.id
    ```

# [ARM template](#tab/arm)
The following ARM template example uses the [`Microsoft.Insights/dataCollectionRules`](/en-us/azure/templates/microsoft.insights/datacollectionrules?pivots=deployment-language-arm-template) resource type.

Create a DCR that uses a data collection endpoint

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
        "azureRegion": {
          "type": "string",
          "defaultValue": "<AzureRegion>",
          "metadata": {
            "description": "Specifies the region for the data collection rule."
          }
        },
        "workspaceSubscriptionId": {
          "type": "string",
          "defaultValue": "<WorkspaceSubscriptionId>",
          "metadata": {
            "description": "Specifies the subscription that contains the workspace."
          }
        },
        "workspaceResourceGroupName": {
          "type": "string",
          "defaultValue": "<WorkspaceResourceGroupName>",
          "metadata": {
            "description": "Specifies the resource group that contains the workspace."
          }
        },
        "workspaceName": {
          "type": "string",
          "defaultValue": "<WorkspaceName>",
          "metadata": {
            "description": "Specifies the name of the existing Log Analytics workspace."
          }
        },
        "endpointSubscriptionId": {
          "type": "string",
          "defaultValue": "<EndpointSubscriptionId>",
          "metadata": {
            "description": "Specifies the subscription that contains the data collection endpoint."
          }
        },
        "endpointResourceGroupName": {
          "type": "string",
          "defaultValue": "<EndpointResourceGroupName>",
          "metadata": {
            "description": "Specifies the resource group that contains the data collection endpoint."
          }
        },
        "dataCollectionEndpointName": {
          "type": "string",
          "defaultValue": "<DataCollectionEndpointName>",
          "metadata": {
            "description": "Specifies the name of the existing data collection endpoint."
          }
        }
      },
      "variables": {
        "workspaceResourceId": "[resourceId(parameters('workspaceSubscriptionId'), parameters('workspaceResourceGroupName'), 'Microsoft.OperationalInsights/workspaces', parameters('workspaceName'))]",
        "endpointResourceId": "[resourceId(parameters('endpointSubscriptionId'), parameters('endpointResourceGroupName'), 'Microsoft.Insights/dataCollectionEndpoints', parameters('dataCollectionEndpointName'))]"
      },
      "resources": [
        {
          "type": "Microsoft.Insights/dataCollectionRules",
          "apiVersion": "<ApiVersion>",
          "name": "[parameters('dataCollectionRuleName')]",
          "location": "[parameters('azureRegion')]",
          "kind": "Direct",
          "properties": {
            "dataCollectionEndpointId": "[variables('endpointResourceId')]",
            "streamDeclarations": {
              "Custom-MyTable": {
                "columns": [
                  {
                    "name": "Time",
                    "type": "datetime"
                  },
                  {
                    "name": "Computer",
                    "type": "string"
                  },
                  {
                    "name": "AdditionalContext",
                    "type": "string"
                  },
                  {
                    "name": "CounterName",
                    "type": "string"
                  },
                  {
                    "name": "CounterValue",
                    "type": "real"
                  }
                ]
              }
            },
            "destinations": {
              "logAnalytics": [
                {
                  "workspaceResourceId": "[variables('workspaceResourceId')]",
                  "name": "myworkspace"
                }
              ]
            },
            "dataFlows": [
              {
                "streams": [
                  "Custom-MyTable"
                ],
                "destinations": [
                  "myworkspace"
                ],
                "transformKql": "source | extend jsonContext = parse_json(AdditionalContext) | project TimeGenerated = Time, Computer, AdditionalContext = jsonContext, CounterName=tostring(jsonContext.CounterName), CounterValue=toreal(jsonContext.CounterValue)",
                "outputStream": "Custom-MyTable_CL"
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
4. On the **Custom deployment** screen, specify a **Subscription** and **Resource group** to store the DCR. Provide `dataCollectionRuleName`, `azureRegion`, `workspaceSubscriptionId`, `workspaceResourceGroupName`, and `workspaceName`. For the DCE variant, also provide `endpointSubscriptionId`, `endpointResourceGroupName`, and `dataCollectionEndpointName`. Set `azureRegion` to the workspace's region.

    [![Screenshot that shows how to edit custom deployment values.](media/tutorial-workspace-transformations-api/custom-deployment-values.png)](media/tutorial-workspace-transformations-api/custom-deployment-values.png#lightbox)
5. Select **Review + create** and then select **Create** after you review the details.
6. When the deployment is complete, expand the **Deployment details** box and select your DCR to view its details. Select **JSON View**.

    [![Screenshot that shows DCR details.](media/tutorial-workspace-transformations-api/data-collection-rule-details.png)](media/tutorial-workspace-transformations-api/data-collection-rule-details.png#lightbox)
7. Copy the **Immutable ID** and **Logs ingestion URI** for the DCR. You'll use these when you [send data to Azure Monitor using the API](tutorial-logs-ingestion-code).

    [![Screenshot that shows DCR JSON view.](media/tutorial-logs-ingestion-api/data-collection-rule-json-view.png)](media/tutorial-logs-ingestion-api/data-collection-rule-json-view.png#lightbox)

## Assign permissions to a DCR

After the DCR has been created, the application needs to be given permission to it. Permission will allow any application using the correct application ID and application key to send data to the new DCR.

1. From the DCR in the Azure portal, select **Access Control (IAM)** &gt; **Add role assignment**.

    [![Screenshot that shows adding a custom role assignment to DCR.](media/tutorial-logs-ingestion-portal/add-role-assignment.png)](media/tutorial-logs-ingestion-portal/custom-log-create.png#lightbox)
2. Select **Monitoring Metrics Publisher** and select **Next**. You could instead create a custom action with the `Microsoft.Insights/Telemetry/Write` data action.

    [![Screenshot that shows selecting a role for DCR role assignment.](media/tutorial-logs-ingestion-portal/add-role-assignment-select-role.png)](media/tutorial-logs-ingestion-portal/add-role-assignment-select-role.png#lightbox)
3. Select **User, group, or service principal** for **Assign access to** and choose **Select members**. Select the application that you created and choose **Select**.

    [![Screenshot that shows selecting members for the DCR role assignment.](media/tutorial-logs-ingestion-portal/add-role-assignment-select-member.png)](media/tutorial-logs-ingestion-portal/add-role-assignment-select-member.png#lightbox)
4. Select **Review + assign** and verify the details before you save your role assignment.

    [![Screenshot that shows saving the DCR role assignment.](media/tutorial-logs-ingestion-portal/add-role-assignment-save.png)](media/tutorial-logs-ingestion-portal/add-role-assignment-save.png#lightbox)

## Sample code

See [Sample code to send data to Azure Monitor using Logs ingestion API](tutorial-logs-ingestion-code) for sample code using the components created in this tutorial.
