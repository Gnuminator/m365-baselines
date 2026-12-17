---
source: https://learn.microsoft.com/azure/azure-monitor/logs/functions
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "qcbBZmls+zJpguITiQxgq4A3s8Q="
last_modified: Wed, 16 Dec 2026 12:27:16 GMT
learn_updated_at: 2026-08-27T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/functions
sha256: 2abe77a2ef924f0137a9fa16032e9166c469d09a148ed4643ed3eca869e85117
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Functions in Azure Monitor log queries - Azure Monitor

A function is a log query in Azure Monitor that can be used in other log queries as though it's a command. You can use functions to provide solutions to different customers and also reuse query logic in your own environment. This article describes how to use functions and how to create your own.

## Permissions required

| Action | Permissions required |
| --- | --- |
| View or use functions | `Microsoft.OperationalInsights/workspaces/query/*/read` permissions to the Log Analytics workspace, as provided by the [Log Analytics Reader built-in role](manage-access#log-analytics-reader), for example. |
| Create or edit functions | `microsoft.operationalinsights/workspaces/savedSearches/write` permissions to the Log Analytics workspace, as provided by the [Log Analytics Contributor built-in role](manage-access#log-analytics-contributor), for example. |

## Types of functions

There are two types of functions in Azure Monitor:

- **Solution functions:** Prebuilt functions are included with Azure Monitor. These functions are available in all Log Analytics workspaces and can't be modified.
- **Workspace functions:** These functions are installed in a particular Log Analytics workspace. They can be modified and controlled by the user.

## View functions

View solution functions and workspace functions in the current workspace by selecting **Functions** in the left pane of a Log Analytics workspace. Expand a category or enter a string in the **Search** box to locate a particular function. Hover over a function to view details about it, including a description and parameters.

[![Screenshot showing Logs selected in the workspace navigation and function details in the Functions pane.](media/functions/view-functions.png)](media/functions/view-functions.png#lightbox)

## Use a function

Use a function in a query by typing its name with values for any parameters the same as you would type in a command. The output of the function can either be returned as results or piped to another command.

Run a function from the **Functions** pane by hovering over its name and selecting **Run**. IntelliSense includes functions in the workspace as you enter a query.

If a query requires parameters, provide them by using the syntax `function_name(param1,param2,...)`.

[![Screenshot that shows using a function.](media/functions/function-use.png)](media/functions/function-use.png#lightbox)

## Create a function

# [Portal](#tab/portal)
To create a function from the current query in the editor, select **Save** &gt; **Save as function**.

[![Screenshot that shows creating a function.](media/functions/function-save.png)](media/functions/function-save.png#lightbox)

Create a function with Log Analytics in the Azure portal by selecting **Save** and then providing the information in the following table:

| Setting | Description |
| --- | --- |
| Function name | Name for the function. The name may not include a space or any special characters. It also may not start with an underscore (\_) because this character is reserved for solution functions. |
| Legacy category | User-defined category to help filter and group functions. |
| Save as computer group | Save the query as a [computer group](computer-groups). |
| Parameters | Add a parameter for each variable in the function that requires a value when it's used. For more information, see Function parameters. |

[![Screenshot that shows function details.](media/functions/function-details.png)](media/functions/function-details.png#lightbox)

# [ARM (JSON)](#tab/arm)
The following sample uses the [Microsoft.OperationalInsights workspaces/savedSearches](/en-us/azure/templates/microsoft.operationalinsights/workspaces/savedsearches?pivots=deployment-language-arm-template) template to create a function. For more information about Azure Resource Manager templates, see [Understand the structure and syntax of ARM templates](/en-us/azure/azure-resource-manager/templates/syntax).

To learn more about how to deploy resources from a custom template, go to [Deploy resources with ARM templates and Azure portal](/en-us/azure/azure-resource-manager/templates/deploy-portal#deploy-resources-from-custom-template).

Note

See [Azure Resource Manager samples](../fundamentals/resource-manager-samples) for Azure Monitor for a list of samples that are available and guidance on deploying them in your Azure subscription.

### Template file

```json
{
    "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
    "contentVersion": "1.0.0.0",
    "resources": [
        {
            "type": "Microsoft.OperationalInsights/workspaces/savedSearches",
            "apiVersion": "2025-07-01",
            "name": "[concat(parameters('workspaceName'), '/', parameters('functionName'))]",
            "location": "[parameters('location')]",
            "properties": {
                "etag": "*",
                "displayName": "[parameters('functionDisplayName')]",
                "category": "[parameters('category')]",
                "query": "[parameters('query')]",
                "functionAlias": "[parameters('functionAlias')]",
                "version": 1
            }
        }
    ],
    "parameters": {
        "workspaceName": {
            "type": "string",
            "metadata": {
                "description": "Name of the Log Analytics workspace"
            }
        },
        "functionName": {
            "type": "string",
            "metadata": {
                "description": "Name of the function"
            }
        },
        "location": {
            "type": "string",
            "metadata": {
                "description": "Location of the Log Analytics workspace"
            }
        },
        "functionDisplayName": {
            "type": "string",
            "metadata": {
                "description": "Display name of the function"
            }
        },
        "category": {
            "type": "string",
            "metadata": {
                "description": "Category of the function"
            }
        },
        "query": {
            "type": "string",
            "metadata": {
                "description": "Kusto query for the function"
            }
        },
        "functionAlias": {
            "type": "string",
            "metadata": {
                "description": "Alias for the function"
            }
        }
    }
}
```

# [Bicep](#tab/bicep)
The following sample uses the [Microsoft.OperationalInsights workspaces/savedSearches](/en-us/azure/templates/microsoft.operationalinsights/workspaces/savedsearches?pivots=deployment-language-arm-template) template to create a function. For more information about Bicep templates, see [Bicep file structure and syntax](/en-us/azure/azure-resource-manager/bicep/file).

```bicep
@description('Name of the Log Analytics workspace')
param workspaceName string

@description('Name of the function')
param functionName string

@description('Location of the Log Analytics workspace')
param location string

@description('Display name of the function')
param functionDisplayName string

@description('Category of the function')
param category string

@description('Kusto query for the function')
param query string

@description('Alias for the function')
param functionAlias string

resource workspaceName_function 'Microsoft.OperationalInsights/workspaces/savedSearches@2025-07-01' = {
    name: '${workspaceName}/${functionName}'
    location: location
    properties: {
        etag: '*'
        displayName: functionDisplayName
        category: category
        query: query
        functionAlias: functionAlias
        version: 1
    }
}
```

---

## Function parameters

You can add parameters to a function so that you can provide values for certain variables when you call it. As a result, the same function can be used in different queries, each providing different values for the parameters. Parameters are defined by the following properties:

| Setting | Description |
| --- | --- |
| Type | Data type for the value. |
| Name | Name for the parameter. This name must be used in the query to replace with the parameter value. |
| Default value | Value to be used for the parameter if a value isn't provided. |

Parameters are ordered as they're created. Parameters that have no default value are positioned in front of parameters that have a default value.

## Work with function code

View the code of a function to understand how it works or reuse it in another function. Switch the editor to **KQL mode**, hover over the function, and select **Load to editor**.

The function code is added to the current query tab.

[![Screenshot that shows loading function code.](media/functions/function-code.png)](media/functions/function-code.png#lightbox)

## Edit a function

To create a modified version of a function, create a new query in **KQL mode**. Hover over the function name and select **Load to editor**. Modify the code, and then select **Save** &gt; **Save as function**. Provide a unique function name, modify the properties and parameters, and select **Save**.

[![Screenshot that shows editing a function.](media/functions/function-edit.png)](media/functions/function-edit.png#lightbox)

## Example

The following sample function returns all events in the Azure activity log since a particular date and that match a particular category.

Start with the following query by using hardcoded values to verify that the query works as expected.

```Kusto
AzureActivity
| where CategoryValue == "Administrative"
| where TimeGenerated > todatetime("2021/04/05 5:40:01.032 PM")
```

[![Screenshot that shows the initial query.](media/functions/example-query.png)](media/functions/example-query.png#lightbox)

Next, replace the hardcoded values with parameter names. Then save the function by selecting **Save** &gt; **Save as function**.

```Kusto
AzureActivity
| where CategoryValue == CategoryParam
| where TimeGenerated > DateParam
```

[![Screenshot that shows saving the function.](media/functions/example-save-function.png)](media/functions/example-save-function.png#lightbox)

Provide the following values for the function properties:

| Property | Value |
| --- | --- |
| Function name | AzureActivityByCategory |
| Legacy category | Demo functions |

Define the following parameters before you save the function:

| Type | Name | Default value |
| --- | --- | --- |
| string | CategoryParam | "Administrative" |
| datetime | DateParam |  |

[![Screenshot that shows function properties.](media/functions/example-function-properties.png)](media/functions/example-function-properties.png#lightbox)

Create a new query and view the new function by hovering over it. Look at the order of the parameters. They must be specified in this order when you use the function.

[![Screenshot that shows viewing details.](media/functions/example-view-details.png)](media/functions/example-view-details.png#lightbox)

Call the new function from a query and provide values for its required parameters. You don't need to specify a value for `CategoryParam` because it has a default value.

[![Screenshot that shows adding values for parameters.](media/functions/example-use-function.png)](media/functions/example-use-function.png#lightbox)
