---
source: https://learn.microsoft.com/azure/lighthouse/how-to/monitor-at-scale
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "TLxHRltfT3oxrtY1S+ExVk+ny9I="
last_modified: Fri, 04 Dec 2026 16:38:41 GMT
learn_updated_at: 2026-01-17T06:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/lighthouse/how-to/monitor-at-scale
sha256: bdbadc63869fa165686f3158303e455220dd7dbe7988b5d331e70104e167f708
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Monitor delegated resources at scale - Azure Lighthouse

As a service provider, you can onboard customer tenants to [Azure Lighthouse](../overview). By using Azure Lighthouse, service providers can perform operations at scale across several tenants at once, making management tasks more efficient.

This article shows you how to use [Azure Monitor Logs](/en-us/azure/azure-monitor/logs/data-platform-logs) in a scalable way across the customer tenants you're managing. While this article refers to service providers and customers, this guidance also applies to [enterprises using Azure Lighthouse to manage multiple tenants](../concepts/enterprise).

Note

Make sure users in your managing tenant have the [necessary roles for managing Log Analytics workspaces](/en-us/azure/azure-monitor/logs/manage-access#azure-rbac) on your delegated customer subscriptions.

## Create Log Analytics workspaces

To collect data, you need to create Log Analytics workspaces. These workspaces are unique environments for data collected by Azure Monitor. Each workspace has its own data repository and configuration. You configure data sources and solutions to store their data in a particular workspace.

We recommend creating these workspaces directly in the customer tenants, so that their data stays in their tenants instead of being exported to yours. When you create workspaces in customer tenants, you can centrally monitor any resources or services supported by Log Analytics. This approach gives you more flexibility on what types of data you monitor. To collect information from [diagnostic settings](/en-us/azure/azure-monitor/essentials/diagnostic-settings), workspaces must be created in the customer tenants.

Tip

Any automation account that accesses data from a Log Analytics workspace must be created in the same tenant as the workspace.

You can [create a Log Analytics workspace](/en-us/azure/azure-monitor/logs/quick-create-workspace) by using the Azure portal, PowerShell, Azure CLI, Bicep, or ARM templates.

Important

If you only create workspaces in customer tenants, you must also [register](/en-us/azure/azure-resource-manager/management/resource-providers-and-types#register-resource-provider) the Microsoft.Insights resource providers on a subscription in the managing tenant. If your managing tenant doesn't have an existing Azure subscription, you can register the resource provider manually by using the following PowerShell commands:

```powershell
$ManagingTenantId = "your-managing-Azure-AD-tenant-id"

# Authenticate as a user with admin rights on the managing tenant
Connect-AzAccount -Tenant $ManagingTenantId

# Register the Microsoft.Insights resource providers Application Ids
New-AzADServicePrincipal -ApplicationId 1215fb39-1d15-4c05-b2e3-d519ac3feab4 -Role Contributor
New-AzADServicePrincipal -ApplicationId 6da94f3c-0d67-4092-a408-bb5d1cb08d2d -Role Contributor
New-AzADServicePrincipal -ApplicationId ca7f3f0b-7d91-482c-8e09-c5d840d0eac5 -Role Contributor
```

## Deploy policies that log data

After you create your Log Analytics workspaces, use [Azure Policy](/en-us/azure/governance/policy/overview) across your customer hierarchies to send diagnostic data to the appropriate workspace in each tenant. The exact policies you deploy might vary, depending on the resource types that you want to monitor.

For more information about creating policies, see [Tutorial: Create and manage policies to enforce compliance](/en-us/azure/governance/policy/tutorials/create-and-manage). For a script to help you create policies to monitor the specific resource types that you choose, try this [community tool](https://github.com/Azure/Azure-Lighthouse-samples/tree/master/tools/azure-diagnostics-policy-generator).

Once you determine which policies to deploy, [deploy them to your delegated subscriptions at scale](policy-at-scale).

## Analyze the gathered data

After you deploy your policies, the Log Analytics workspaces you created in each customer tenant start logging data. For insights across all managed customers, use tools such as [Azure Workbooks](/en-us/azure/azure-monitor/visualize/workbooks-overview) that gather and analyze information from multiple data sources.

## Query data across customer workspaces

Use [log queries](/en-us/azure/azure-monitor/logs/log-query-overview) to retrieve data across Log Analytics workspaces in different customer tenants by creating a union that includes multiple workspaces. By including the TenantID column, you can see which results belong to which tenants.

The following example query creates a union on the AzureDiagnostics table across workspaces in two separate customer tenants. The results show the Category, ResourceGroup, and TenantID columns.

```Kusto
union AzureDiagnostics,
workspace("WS-customer-tenant-1").AzureDiagnostics,
workspace("WS-customer-tenant-2").AzureDiagnostics
| project Category, ResourceGroup, TenantId
```

For more examples of queries across multiple Log Analytics workspaces, see [Query data across Log Analytics workspaces, applications, and resources in Azure Monitor](/en-us/azure/azure-monitor/logs/cross-workspace-query).

Important

If you use an automation account to query data from a Log Analytics workspace, that automation account must be in the same tenant as the workspace.

## View alerts across customers

You can view [alerts](/en-us/azure/azure-monitor/alerts/alerts-overview) for delegated subscriptions in the customer tenants that you manage. From your managing tenant, you can [create, view, and manage activity log alerts](/en-us/azure/azure-monitor/alerts/alerts-activity-log) in the Azure portal or through APIs and management tools.

To refresh alerts automatically across multiple customers, use an [Azure Resource Graph](/en-us/azure/governance/resource-graph/overview) query to filter for alerts. You can pin the query to your dashboard and select all of the appropriate customers and subscriptions.

For example, the following query displays alerts with severity 0 and 1, refreshing every 60 minutes.

```kusto
alertsmanagementresources
| where type == "microsoft.alertsmanagement/alerts"
| where properties.essentials.severity =~ "Sev0" or properties.essentials.severity =~ "Sev1"
| where properties.essentials.monitorCondition == "Fired"
| where properties.essentials.startDateTime > ago(60m)
| project StartTime=properties.essentials.startDateTime,name,Description=properties.essentials.description, Severity=properties.essentials.severity, subscriptionId
| sort by tostring(StartTime)
```
