---
source: https://learn.microsoft.com/azure/azure-monitor/data-collection/data-collection-rule-create-edit
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ba/Z+sAHr5V4K6/Gg5MzvokytM8="
last_modified: Mon, 14 Dec 2026 18:47:48 GMT
learn_updated_at: 2026-10-13T22:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-create-edit
sha256: 68c888d69e9a6e10a42e98fbe0e5172b2d676c5241efdd4587fd106ef0c184f6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create data collection rules (DCRs) using JSON - Azure Monitor

There are multiple methods for creating a [data collection rule (DCR)](data-collection-rule-overview) in Azure Monitor. For many scenarios, you can [use the Azure portal](data-collection-rule-create-portal) to create a DCR without understanding the structure of the DCR definition. For other scenarios though, you may need to create your own DCRs or edit existing ones by directly working with their definition in JSON. This may be for using advanced features like [transformations](data-collection-transformations) or for using command line tools to create and manage DCRs.

Warning

If you edit an existing data collection rule (DCR) [using the Azure portal](/en-us/azure/azure-monitor/data-collection/data-collection-rule-create-edit#create-or-edit-a-dcr-using-the-azure-portal), it will overwrite any changes that were made by [editing the JSON of the DCR](/en-us/azure/azure-monitor/data-collection/data-collection-rule-create-edit#create-or-edit-a-dcr-using-json) directly if those features aren't supported in the portal. For example, if you add a [transformation](/en-us/azure/azure-monitor/data-collection/data-collection-transformations) to a DCR for a data source that doesn't allow a transformation to be created in the portal, then that transformation will be removed if you subsequently edit the DCR in the portal. In this case, you must continue to make any changes to the DCR by editing the JSON directly.

## Permissions

You require the following permissions to create DCRs:

| Built-in role | Scopes | Reason |
| --- | --- | --- |
| [Monitoring Contributor](/en-us/azure/role-based-access-control/built-in-roles#monitoring-contributor) | - Subscription and/or<br>- Resource group and/or<br>- An existing DCR | Create or edit DCRs, assign rules to the machine, deploy associations. |
| Any role that includes the action *Microsoft.Resources/deployments/*\* | - Subscription and/or<br>- Resource group and/or<br>- An existing DCR | Deploy Azure Resource Manager templates. |

Important

Create your DCR in the same region as your destination Log Analytics workspace or Azure Monitor workspace. You can associate the DCR to machines or containers from any subscription or resource group in the tenant. To send data across tenants, you must first enable [Azure Lighthouse](/en-us/azure/lighthouse/overview).

## DCR definition

Instead of creating a DCR definition from scratch, start with a DCR that you created in the Azure portal and download its JSON definition to modify. Or you can use one of the [sample DCRs](data-collection-rule-samples) that provide the JSON for several common scenarios. Use information in [Structure of a data collection rule in Azure Monitor](data-collection-rule-structure) to modify the JSON file for your particular environment and requirements.

>
> To view the JSON definition of a DCR, see [View DCR definition](data-collection-rule-view#view-dcr-definition).

## Create or edit a DCR

Once you have the definition of your DCR, you can deploy it to Azure Monitor using any of the following methods. It's the same method to create a new DCR or to edit an existing one.

# [CLI](#tab/cli)
### Create or edit DCR with CLI

Use the [az monitor data-collection rule create](/en-us/cli/azure/monitor/data-collection/rule) command to create a DCR from your JSON file.

```azurecli
az monitor data-collection rule create --location 'eastus' --resource-group 'my-resource-group' --name 'my-dcr' --rule-file 'C:\MyNewDCR.json' --description 'This is my new DCR'
```

# [PowerShell](#tab/powershell)
### Create or edit DCR with PowerShell

Use the [New-AzDataCollectionRule](/en-us/powershell/module/az.monitor/new-azdatacollectionrule) cmdlet to create a DCR from your JSON file.

```powershell
New-AzDataCollectionRule -Name 'my-dcr' -ResourceGroupName 'my-resource-group' -JsonFilePath 'C:\MyNewDCR.json'
```

# [API](#tab/api)
### Create or edit DCR with API

Use the [DCR create API](/en-us/rest/api/monitor/data-collection-rules/create) to create the DCR from your JSON file. You can use any method to call a REST API as shown in the following examples.

```powershell
$ResourceId = "/subscriptions/a0a0a0a0-bbbb-cccc-dddd-e1e1e1e1e1e1/resourceGroups/my-resource-group/providers/Microsoft.Insights/dataCollectionRules/my-dcr"
$FilePath = ".\my-dcr.json"
$DCRContent = Get-Content $FilePath -Raw
Invoke-AzRestMethod -Path ("$ResourceId"+"?api-version=2022-06-01") -Method PUT -Payload $DCRContent
```

```azurecli
ResourceId="/subscriptions/a0a0a0a0-bbbb-cccc-dddd-e1e1e1e1e1e1/resourceGroups/my-resource-group/providers/Microsoft.Insights/dataCollectionRules/my-dcr"
FilePath="my-dcr.json"
az rest --method put --url $ResourceId"?api-version=2022-06-01" --body @$FilePath
```

# [ARM &amp; Bicep templates](#tab/arm)
Use the following templates to create a DCR, replacing `<dcr-properties>` with the properties for your DCR. You can use this template to create a new DCR or update an existing one.

**ARM (JSON)**

```json
{
    "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
    "contentVersion": "1.0.0.0",
    "parameters": {
        "dataCollectionRuleName": {
            "type": "string",
            "metadata": {
                "description": "Specifies the name of the Data Collection Rule to create."
            }
        },
        "location": {
            "type": "string",
            "metadata": {
                "description": "Specifies the location in which to create the Data Collection Rule."
            }
        }
    },
    "resources": [
        {
            "type": "Microsoft.Insights/dataCollectionRules",
            "name": "[parameters('dataCollectionRuleName')]",
            "location": "[parameters('location')]",
            "apiVersion": "2024-03-11",
            "properties": {
                "<dcr-properties>"
            }
        }
    ]
}
```

**Bicep**

```bicep
@description('Specifies the name of the Data Collection Rule to create.')
param dataCollectionRuleName string

@description('Specifies the location in which to create the Data Collection Rule.')
param location string

resource dataCollectionRule 'Microsoft.Insights/dataCollectionRules@2024-03-11' = {
    name: dataCollectionRuleName
    location: location
    properties: {
        <dcr-properties>
    }
}
```

---

Note

While you may choose to use the PowerShell or CLI commands to create and edit a DCR, the API and ARM methods will provide more detailed error messages if there are compile errors.

In the following example, the DCR specifies a table name that doesn't exist in the destination Log Analytics workspace. The PowerShell command returns a generic error message, but the API call will return a detailed error message that specifies the exact error.

[![Screenshot that shows an error message for a DCR when using a PowerShell command.](media/data-collection-rule-create-edit/dcr-error-powershell.png)](media/data-collection-rule-create-edit/dcr-error-powershell.png#lightbox)

[![Screenshot that shows an error message for a DCR when using the API.](media/data-collection-rule-create-edit/dcr-error-api.png)](media/data-collection-rule-create-edit/dcr-error-api.png#lightbox)

## Strategies to edit and test a DCR

When you create or edit a DCR using its JSON definition, you'll often need to make multiple updates to achieve the functionality you want. You need an efficient method to update the DCR, troubleshoot it if you don't get the results you expect, and then make additional updates. This is especially true if you're adding a [transformation](data-collection-transformations) to the DCR since you'll need to validate that the query is working as expected. Since you can't edit the JSON directly in the Azure portal, following are some strategies that you can use.

### Use local file as source of DCR

If you use a local JSON file as the source of the DCRs that you create and edit, you're assured that you always have access to the latest version of the DCR definition. This is ideal if you want to use version control tools such as GitHub or Azure DevOps to manage your changes. You can also use an editor such as VS Code to make changes to the DCR and then use command line tools to update the DCR in Azure Monitor as described above.

Following is a sample PowerShell script you can use to push changes to a DCR from a source file. This validates that the source file is valid JSON before sending it to Azure Monitor.

```powershell
param (
    [Parameter(Mandatory = $true)][string]$ResourceId,  # Resource ID of the DCR
    [Parameter(Mandatory = $true)][string]$FilePath  # Path to the DCR JSON file to upload
)

# Read the DCR content from the file
Write-Host "Reading new DCR content from: $FilePath" -ForegroundColor Green
$DCRContent = Get-Content $FilePath -Raw

# Ensure the DCR content is valid JSON
try {
    $ParsedDCRContent = $DCRContent | ConvertFrom-Json
} catch {
    Write-Host "Invalid JSON content in file: $FilePath" -ForegroundColor Red
    exit 1
}

# Create or update the DCR in the specified resource group
Write-Host "Deploying DCR $ResourceId ..." -ForegroundColor Green
Invoke-AzRestMethod -Path ("$ResourceId"+"?api-version=2023-03-11") -Method PUT -Payload $DCRContent
```

### Save DCR content to temporary file

If you don't have the DCR definition in a local file, you can retrieve the definition from Azure Monitor and save it to a temporary file. You can then edit the file using an editor such as VS Code before pushing the updates to Azure Monitor.

Following is a sample PowerShell script you can use to edit an existing DCR in Azure Monitor. The script will retrieve the DCR definition and save it to a temporary file before launching VS Code. Once you indicate to the script that you've saved your changes, the DCR is updated with the new content and the temporary file is deleted.

```powershell
param ([Parameter(Mandatory=$true)] $ResourceId)

# Get DCR content and save it to a local file
$FilePath = "temp.dcr"
$DCR = Invoke-AzRestMethod -Path ("$ResourceId"+"?api-version=2023-03-11") -Method GET
$DCR.Content | ConvertFrom-Json | ConvertTo-Json -Depth 20 | Out-File $FilePath

# Open DCR in code editor
code $FilePath | Wait-Process

{
	#write DCR content back from the file
	$DCRContent = Get-Content $FilePath -Raw
	Invoke-AzRestMethod -Path ("$ResourceId"+"?api-version=2023-03-11") -Method PUT -Payload $DCRContent
}

#Delete temporary file
Remove-Item $FilePath
```

### Use ARM template to edit a DCR in place

If you want to perform your edits completely in the Azure portal, you can use the [Export template](/en-us/azure/azure-resource-manager/templates/export-template-portal) feature to retrieve the ARM template for a DCR. You can then modify the definition in JSON and redeploy it in the Azure portal.

1. Select the DCR you want to modify in the Azure portal, and select **Export template**. Then click **Deploy** to redeploy the same template.

    [![Screenshot that shows the Export template option for a data collection rule in the Azure portal.](media/data-collection-rule-create-edit/export-template.png)](media/data-collection-rule-create-edit/export-template.png#lightbox)
2. Click **Edit template** to open up an editable version of the JSON for the DCR. Don't change the parameter values.

    [![Screenshot that shows the Edit template option for a data collection rule in the Azure portal.](media/data-collection-rule-create-edit/edit-template-option.png)](media/data-collection-rule-create-edit/edit-template-option.png#lightbox)
3. Make any required changes to the DCR and then click **Save**.

    [![Screenshot that shows the editable JSON for a data collection rule in the Azure portal.](media/data-collection-rule-create-edit/edit-template.png)](media/data-collection-rule-create-edit/edit-template.png#lightbox)
4. If you want to create a new DCR, then change the name parameter. Otherwise, leave the parameters unchanged. Click **Review + create** to deploy the modified template and **Create** to create the new DCR.

    [![Screenshot that shows the review + create option for a data collection rule in the Azure portal.](media/data-collection-rule-create-edit/review-create-option.png)](media/data-collection-rule-create-edit/review-create-option.png#lightbox)
5. If the DCR is valid with no errors, the deployment will succeed and the DCR will be updated with the new configuration. Click **Go to resource** to open the modified DCR.

    [![Screenshot that shows a successful deployment for a data collection rule in the Azure portal.](media/data-collection-rule-create-edit/deployment-complete.png)](media/data-collection-rule-create-edit/deployment-complete.png#lightbox)
6. If the DCR has compile errors, then you'll receive a message that your deployment failed. Click **Error details** and **Operation details** to view details of the error. Click **Redeploy** and then **Edit template** again to make the necessary changes to the DCR and then save and deploy it again.

    [![Screenshot that shows a failed deployment for a data collection rule in the Azure portal.](media/data-collection-rule-create-edit/deployment-error.png)](media/data-collection-rule-create-edit/deployment-error.png#lightbox)

## Verify and troubleshoot data collection

Once you install the DCR, it may take several minutes for the changes to take effect and data to be collected with the updated DCR. If you don't see any data being collected, use the [DCR monitoring](data-collection-monitor) features, which include metrics and logs to help troubleshooting.

[DCR metrics](data-collection-monitor#dcr-metrics) are collected automatically for all DCRs, and you can analyze them using metrics explorer like the platform metrics for other Azure resources. Enable [DCR error logs](data-collection-monitor#enable-dcr-error-logs) to get detailed error information when data processing isn't successful.

- Check metrics such as `Logs Ingestion Bytes per Min` and `Logs Rows Received per Min` to ensure that the data is reaching Azure Monitor. If not, then check your data source to ensure that it's sending data as expected.
- Check `Logs Rows Dropped per Min` to see if any rows are being dropped. This may not indicate an error since the rows could be dropped by a transformation. If the rows dropped is the same as `Logs Rows Dropped per Min` though, then no data gets ingested in the workspace. Examine the `Logs Transformation Errors per Min` to see if there are any transformation errors.
- Check `Logs Transformation Errors per Min` to determine if there are any errors from transformations applied to the incoming data. This could be due to changes in the data structure or the transformation itself.
- Check the `DCRLogErrors` table for any ingestion errors that may have been logged. This can provide additional detail in identifying the root cause of the issue.
