---
source: https://learn.microsoft.com/entra/id-governance/custom-entitlement-report-with-other-sources
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jZv4GeMlluprPXVQHPUW6XivVVk="
last_modified: Sat, 05 Dec 2026 09:51:03 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/custom-entitlement-report-with-other-sources
sha256: ce4eb24ce1c30ad28ffae57b01129f28fff05e1dbc5cebd02722a7ff6c579888
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create Custom Reports Using Application Data - Microsoft Entra ID Governance

The tutorial [Create customized reports in Azure Data Explorer by using data from Microsoft Entra](custom-entitlement-report-with-adx-and-entra-id) shows how to create customized reports in [Azure Data Explorer](/en-us/azure/data-explorer/data-explorer-overview) by using data from Microsoft Entra ID and Microsoft Entra ID Governance services.

You can also bring in data to Azure Data Explorer from sources beyond Microsoft Entra. Scenarios for this capability include:

- An admin wants to view events in the audit log with additional details about users, access packages, or other objects which aren't part of the audit record itself.
- An admin wants to view all users added to an application from Microsoft Entra ID and their access rights in the application's own repository, such as a SQL database.

These types of reports aren't built into Microsoft Entra ID. However, you can create these reports yourself by extracting data from Microsoft Entra ID and combining data by using custom queries in Azure Data Explorer.

## Query data in Azure Monitor

If you're sending the audit, sign-in, or other Microsoft Entra logs to Azure Monitor, you can incorporate those logs from that Azure Monitor Log Analytics workspace in your queries, without needing to copy the data into Azure Data Explorer. For more information on the relationship between Azure Monitor and Azure Data Explorer, see [Query data in Azure Monitor using Azure Data Explorer](/en-us/azure/data-explorer/query-monitor-data).

This example builds upon the tutorial to [populate Azure Data Explorer from Microsoft Entra ID Governance](custom-entitlement-report-with-adx-and-entra-id), and shows joining the Microsoft Entra audit log stored in Azure Monitor as `AuditLogs` with the Microsoft Entra access packages stored in Azure Data Explorer as `EntraAccessPackages`.

1. Sign in to the Microsoft Entra admin center.
2. Select [Diagnostic settings](https://entra.microsoft.com/#view/Microsoft_AAD_IAM/DiagnosticSettingsMenuBlade/%7E/General).
3. Select the Log Analytics workspace where you're sending your logs.
4. On the Log Analytics workspace overview, record the subscription ID, the name of the resource, and the name of the workspace.
5. Sign in to the Azure portal.
6. Go to the [Azure Data Explorer web UI](https://dataexplorer.azure.com/home).
7. Ensure that your Azure Data Explorer cluster is listed.
8. Select **+ Add** &gt; **Connection**.
9. In the **Add Connection** window, enter the URL in the Log Analytics workspace. The URL is formed from the cloud-specific host name, subscription ID, resource group name, and workspace name of the Azure Monitor Log Analytics workspace, as described in [Add a Log Analytics workspace](/en-us/azure/data-explorer/query-monitor-data#add-a-log-analytics-workspaceapplication-insights-resource-to-azure-data-explorer-client-tools).
10. After the connection is established, your Log Analytics workspace appears on the left pane with your native Azure Data Explorer cluster.

    Select **Query**, and then select your Azure Data Explorer cluster.
11. On the query pane, refer to the Azure Monitor tables that contain the Microsoft Entra logs in your Azure Data Explorer queries. For example:

    ```kusto
    let CL1 = 'https://ade.loganalytics.io/subscriptions/*subscriptionid*/resourcegroups/*resourcegroupname*/providers/microsoft.operationalinsights/workspaces/*workspacename*';
    cluster(CL1).database('*workspacename*').AuditLogs | where Category == "EntitlementManagement"  and OperationName == "Fulfill access package assignment request"
    | mv-expand TargetResources | where TargetResources.type == 'AccessPackage' | project ActivityDateTime,APID = toguid(TargetResources.id)
    | join EntraAccessPackages on $left.APID == $right.Id
    | limit 100
    ```

## Bring in data from other sources

You can [create additional tables](/en-us/azure/data-explorer/create-table-wizard) in Azure Data Explorer to ingest data from other sources. If the data is in a JSON file (similar to the preceding examples) or a CSV file, you can create the table at the time that you first [get data from the file](/en-us/azure/data-explorer/get-data-file). After the table is created, you can also [use LightIngest to ingest data into Azure Data Explorer](/en-us/azure/data-explorer/lightingest) from a JSON or CSV file.

For more information on data ingestion, see [Azure Data Explorer data ingestion overview](/en-us/azure/data-explorer/ingest-data-overview).

### Example: Combine app assignments from Microsoft Entra and a second source to create a report of all users who had access to an application between two dates

This report illustrates how you can combine data from two separate systems to create custom reports in Azure Data Explorer. It aggregates data about users, their roles, and other attributes from two systems into a unified format for analysis or reporting.

The following example assumes that a table named `salesforceAssignments` was populated with data that came from another application. The table has the columns `UserName`, `Name`, `EmployeeId`, `Department`, `JobTitle`, `AppName`, `Role`, and `CreatedDateTime`.

```kusto
// Define the date range and service principal ID for the query

let startDate = datetime("2023-06-01");
let endDate = datetime("2024-03-13");
let servicePrincipalId = "<your service principal-id>";

// Pre-process AppRoleAssignments with specific filters and projections
let processedAppRoleAssignments = AppRoleAssignments
    | where ResourceId == servicePrincipalId and todatetime(CreatedDateTime) between (startDate .. endDate)
    | extend AppRoleId = tostring(AppRoleId)
    | project PrincipalId, AppRoleId, CreatedDateTime, ResourceDisplayName; // Exclude DeletedDateTime and keep ResourceDisplayName

// Pre-process AppRoles to get RoleDisplayName for each role
let processedAppRoles = AppRoles
    | mvexpand AppRoles
    | project AppRoleId = tostring(AppRoles.Id), RoleDisplayName = tostring(AppRoles.DisplayName);

// Main query: Process EntraUsers by joining with processed role assignments and roles
EntraUsers
    | join kind=inner processedAppRoleAssignments on $left.ObjectID == $right.PrincipalId // Join with role assignments
    | join kind=inner processedAppRoles on $left.AppRoleId == $right.AppRoleId // Join with roles to get display names

    // Summarize to get the latest record for each unique combination of user and role attributes
    | summarize arg_max(AccountEnabled, *) by UserPrincipalName, DisplayName, tostring(EmployeeId), Department, JobTitle, ResourceDisplayName, RoleDisplayName, CreatedDateTime

    // Final projection of relevant fields, including source indicator and report date
    | project UserPrincipalName, DisplayName, EmployeeId=tostring(EmployeeId), Department, JobTitle, AccountEnabled=tostring(AccountEnabled), ResourceDisplayName, RoleDisplayName, CreatedDateTime, Source="EntraUsers", ReportDate = now()

// Union with processed salesforceAssignments to create a combined report
| union (
    salesforceAssignments

    // Project fields from salesforceAssignments to align with the EntraUsers data structure
    | project UserPrincipalName = UserName, DisplayName = Name, EmployeeId = tostring(EmployeeId), Department, JobTitle, AccountEnabled = "N/A", ResourceDisplayName = AppName, RoleDisplayName = Role, CreatedDateTime, Source = "salesforceAssignments", ReportDate = now()
)
```
