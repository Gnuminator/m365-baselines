---
source: https://learn.microsoft.com/azure/azure-monitor/fundamentals/resource-manager-samples
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ctCVPRW+VZsMTwNoNZwxhmS0fWc="
last_modified: Tue, 15 Dec 2026 00:12:13 GMT
learn_updated_at: 2026-09-28T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/resource-manager-samples
sha256: 1a1050110635a84429724814b3b51f70c9abe5400a7a94275b0fc773066028e8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Resource Manager Template Samples for Azure Monitor - Azure Monitor

You can deploy and configure Azure Monitor at scale by using [Azure Resource Manager templates](/en-us/azure/azure-resource-manager/templates/syntax). This article lists sample templates for Azure Monitor features. You can modify these samples for your particular requirements and deploy them by using any standard method for deploying Resource Manager templates.

## Deploy the sample templates

The basic steps to use one of the template samples are:

1. Copy the template and save it as a JSON file.
2. Modify the parameters for your environment and save the JSON file.
3. Deploy the template by using [any deployment method for Resource Manager templates](/en-us/azure/azure-resource-manager/templates/deploy-portal).

For the Azure CLI and Azure PowerShell examples, use a local template file and a matching [parameter file](/en-us/azure/azure-resource-manager/templates/parameter-files). For deployment prerequisites, see the guidance for [Azure CLI](/en-us/azure/azure-resource-manager/templates/deploy-cli), [Azure PowerShell](/en-us/azure/azure-resource-manager/templates/deploy-powershell), or [REST](/en-us/azure/azure-resource-manager/templates/deploy-rest).

# [Portal](#tab/portal)
1. In the Azure portal, select **Create a resource**, search for **template**, and then select **Template deployment**.
2. Select **Create**.
3. Select **Build your own template in editor**.
4. Select **Load file** and select your template file.
5. Select **Save**.
6. Fill in parameter values.
7. Select **Review + Create**.

For more information, see [Deploy resources with ARM templates and Azure portal](/en-us/azure/azure-resource-manager/templates/deploy-portal).

# [Azure CLI](#tab/cli)
The following Azure CLI example uses the [`az deployment group create`](/en-us/cli/azure/deployment/group#az-deployment-group-create) command.

```bash
# Set variables
resourceGroupName="<ResourceGroupName>"
deploymentName="<DeploymentName>"
templateFilePath="<TemplateFilePath>"
parametersFilePath="<ParametersFilePath>"

# Deploy the ARM template
az deployment group create \
  --name "$deploymentName" \
  --resource-group "$resourceGroupName" \
  --template-file "$templateFilePath" \
  --parameters "@$parametersFilePath"
```

Note

Azure CLI commands use the Azure Resource Manager endpoint from the current CLI context, so *management.azure.com* doesn't need to be specified in the command syntax.

# [Azure PowerShell](#tab/powershell)
The following Azure PowerShell example uses the [`New-AzResourceGroupDeployment`](/en-us/powershell/module/az.resources/new-azresourcegroupdeployment) cmdlet.

```powershell
# Set variables
$resourceGroupName = "<ResourceGroupName>"
$deploymentName = "<DeploymentName>"
$templateFilePath = "<TemplateFilePath>"
$parametersFilePath = "<ParametersFilePath>"

# Define parameters for New-AzResourceGroupDeployment
$newAzResourceGroupDeploymentParams = @{
    Name                  = $deploymentName
    ResourceGroupName     = $resourceGroupName
    TemplateFile          = $templateFilePath
    TemplateParameterFile = $parametersFilePath
}

# Deploy the ARM template
New-AzResourceGroupDeployment @newAzResourceGroupDeploymentParams
```

Note

Azure PowerShell cmdlets use the Azure Resource Manager endpoint from the current Az context, so *management.azure.com* doesn’t need to be specified in the cmdlet syntax.

# [REST](#tab/rest)
The following REST example uses the [`Deployments - Create Or Update`](azure-monitor-rest-api-index#op-monitor-deployments) REST API operation. It deploys a template and parameter file from URIs that Azure Resource Manager can access.

```REST
PUT https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Resources/deployments/{deploymentName}?api-version={apiVersion}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "properties": {
    "templateLink": {
      "uri": "<TemplateUri>",
      "contentVersion": "<TemplateContentVersion>"
    },
    "parametersLink": {
      "uri": "<ParametersUri>",
      "contentVersion": "<ParametersContentVersion>"
    },
    "mode": "Incremental"
  }
}
```

---

## List of sample templates

- [Agents](../agents/resource-manager-agent): Deploy and configure the Log Analytics agent and a diagnostic extension.
- Alerts:
    - [Log search alert rules](../alerts/resource-manager-alerts-log): Configure alerts from log queries and Azure Activity Log.
    - [Metric alert rules](../alerts/resource-manager-alerts-metric): Configure alerts from metrics that use different kinds of logic.
- [Application Insights](../app/create-workspace-resource)
- [Diagnostic settings](../data-collection/resource-manager-diagnostic-settings): Create diagnostic settings to forward logs and metrics from different resource types.
- [Enable Prometheus metrics](../containers/kubernetes-monitoring-enable?tabs=bicep-arm): Install the Azure Monitor agent on your AKS cluster and send Prometheus metrics to your Azure Monitor workspace.
- [Log queries](../logs/resource-manager-log-queries): Create saved log queries in a Log Analytics workspace.
- [Log Analytics workspace](../logs/quick-create-workspace): Create a Log Analytics workspace and configure a collection of data sources from the Log Analytics agent.
- [Workbooks](../visualize/resource-manager-workbooks): Create workbooks.
- [Azure Monitor for VMs](../vm/vm-enable-monitoring#deploy-a-complete-onboarding-template): Onboard virtual machines to Azure Monitor for VMs.
