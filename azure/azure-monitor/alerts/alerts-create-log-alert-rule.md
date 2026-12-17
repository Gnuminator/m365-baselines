---
source: https://learn.microsoft.com/azure/azure-monitor/alerts/alerts-create-log-alert-rule
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "ZyH5g+t+vQ6tDHxsdMloqnIev8s="
last_modified: Mon, 14 Dec 2026 18:15:04 GMT
learn_updated_at: 2026-09-22T06:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-log-alert-rule
sha256: f07ea8a44399ade3d4d8a7d05e8ac8666a41f1ae815c9576e9378441117c8346
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create Azure Monitor log search alert rules - Azure Monitor

This article shows you how to create a new log search alert rule or edit an existing log search alert rule in Azure Monitor. To learn more about alerts, see the [alerts overview](alerts-overview).

Alert rules combine the resources to be monitored, the monitoring data from the resource, and the conditions that you want to trigger the alert. You can then define [action groups](action-groups) and [alert processing rules](alerts-action-rules) to determine what happens when an alert is triggered.

Alerts triggered by these alert rules contain a payload that uses the [common alert schema](alerts-common-schema).

## Prerequisites

To create or edit an alert rule, you must have the following permissions:

- Read permission on the target resource of the alert rule.
- Write permission on the resource group in which the alert rule is created. If you're creating the alert rule from the Azure portal, the alert rule is created by default in the same resource group in which the target resource resides.
- Read permission on any action group associated to the alert rule, if applicable.

## Access the alert rule wizard in the Azure portal

There are multiple ways to create or edit an alert rule.

### Create or edit an alert rule from the portal home page

1. In the [Azure portal](https://portal.azure.com/), select **Monitor**.
2. On the left pane, select **Alerts**.
3. Select **+ Create** &gt; **Alert rule**.

![Screenshot that shows steps to create an alert rule from the portal home page.](media/alerts-create-new-alert-rule/alerts-create-new-alert-rule.png)

### Create or edit an alert rule from a specific resource

1. In the [Azure portal](https://portal.azure.com/), go to the resource.
2. On the left pane, select **Alerts**.
3. Select **+ Create** &gt; **Alert rule**.
4. The scope of the alert rule is set to the resource you selected. Continue with setting the conditions for the alert rule.

![Screenshot that shows steps to create an alert rule from a selected resource.](media/alerts-create-new-alert-rule/alerts-create-new-alert-rule-2.png)

### Edit an existing alert rule

1. In the [Azure portal](https://portal.azure.com/), either from the home page or from a specific resource, select **Alerts** on the left pane.
2. Select **Alert rules**.
3. Select the alert rule that you want to edit, and then select **Edit**.

    ![Screenshot that shows steps to edit an existing log search alert rule.](media/alerts-create-log-alert-rule/alerts-edit-log-search-alert-rule.png)
4. Select any of the tabs for the alert rule to edit the settings.

## Configure the scope of the alert rule

1. On the **Select a resource** pane, set the scope for your alert rule. You can filter by subscription, resource type, or resource location.

    ![Screenshot that shows the pane for selecting a resource during the creation of a new alert rule.](media/alerts-create-new-alert-rule/alerts-select-resource.png)
2. Select **Apply**.

## Configure alert rule conditions

1. On the **Condition** tab, when you select the **Signal name** field, select **Custom log search**. Or select **See all signals** if you want to choose a different signal for the condition.
2. (Optional) If you selected **See all signals** in the previous step, use the **Select a signal** pane to search for the signal name or filter the list of signals. Filter by:

    - **Signal type**: Select **Log search**.
    - **Signal source**: The service that sends the **Custom log search** and **Log (saved query)** signals. Select the signal name, and then select **Apply**.
3. On the **Logs** pane, write a query that returns the log events for which you want to create an alert. To use one of the predefined alert rule queries, expand the **Schema and filter** pane next to the **Logs** pane. Then select the **Queries** tab, and select one of the queries.

    Be aware of these limitations for log search alert rule queries:

    - Log search alert rule queries don't support `bag_unpack()`, `pivot()`, and `narrow()`.
    - Log search alert rule queries support [ago()](/en-us/azure/data-explorer/kusto/query/ago-function) with [timespan literals](/en-us/azure/data-explorer/kusto/query/scalar-data-types/timespan#timespan-literals) only.
    - `AggregatedValue` is a reserved word. You can't use it in the query on log search alert rules.
    - The combined size of all data in the properties of the log search alert rules can't exceed 64 KB.
    - When defining custom functions in the KQL query for log search alerts, it is important to be cautious with function code that includes relative time clauses (e.g., now()). Custom functions with relative time clauses that are not defined within the log search alert KQL query itself can introduce inconsistencies in query results, potentially impacting the accuracy and reliability of alert evaluations. Therefore:
        - To ensure accurate and timely alerting, always define relative time clauses directly within the log search alert KQL query.
        - If time ranges are needed inside the function, they should be passed as parameters and used in the function.

    ![Screenshot that shows the query pane during the creation of a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-log-rule-query-pane.png)
4. (Optional) If you're querying an Azure Data Explorer or Azure Resource Graph cluster, the Log Analytics workspace can't automatically identify the column with the event time stamp. We recommend that you add a time range filter to the query. For example:

    ```KQL
        adx('https://help.kusto.windows.net/Samples').table
        | where MyTS >= ago(5m) and MyTS <= now()
    ```

    ```KQL
        arg("").Resources
        | where type =~ 'Microsoft.Compute/virtualMachines'
        | project _ResourceId=tolower(id), tags
    ```

    ![Screenshot that shows the Condition tab for creating a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-logs-conditions-tab.png)

    Note

    - You must use a managed identity when using Azure resource graph queries in log search alerts.
    - Each managed identity supports a maximum of 50 log search alert rules using Azure resource graph queries.
    - Ensure that the alerting configuration doesn't exceed this limit to maintain proper functionality.

    Important

    When a log search alert rule is scoped to an Azure Data Explorer cluster or database, you must use the `adx()` cross-service function to reference Azure Data Explorer tables, even when the rule is scoped to the Azure Data Explorer resource itself.

    [Sample log search alert queries](alerts-log-alert-query-samples) are available for Azure Data Explorer and Resource Graph.

    Cross-service queries aren't supported in government clouds. For more information about limitations, see [Cross-service query limitations](../logs/azure-monitor-data-explorer-proxy#implementation-considerations) and [Combine Azure Resource Graph tables with a Log Analytics workspace](../logs/azure-monitor-data-explorer-proxy#combine-azure-resource-graph-tables-with-a-log-analytics-workspace).
5. Select **Run** to run the alert.
6. The **Preview** section shows you the query results. When you finish editing your query, select **Continue Editing Alert**.
7. The **Condition** tab opens and is populated with your log query. By default, the rule counts the number of results in the last five minutes. If the system detects summarized query results, the rule is automatically updated with that information.
8. In the **Measurement** section, select values for these fields:

    | Field | Description |
    | --- | --- |
    | **Measure** | Log search alerts can measure two things that you can use for various monitoring scenarios: **Table rows**: You can use the number of returned rows to work with events such as Windows event logs, Syslog, and application exceptions. **Calculation of a numeric column**: You can use calculations based on any numeric column to include any number of resources. An example is CPU percentage. |
    | **Aggregation type** | The calculation performed on multiple records to aggregate them to one numeric value by using the aggregation granularity. Examples are **Total**, **Average**, **Minimum**, and **Maximum**. |
    | **Aggregation granularity** (Window size) | The interval for aggregating multiple records to one numeric value. |

    ![Screenshot that shows the measurement options during the creation of a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-log-measurements.png)
9. (Optional) In the **Split by dimensions** section, you can use dimensions to help provide context for the triggered alert.

    Dimensions are columns from your query results that contain additional data. When you use dimensions, the alert rule groups the query results by the dimension values and evaluates the results of each group separately. If the condition is met, the rule fires an alert for that group. The alert payload includes the combination that triggered the alert.

    Avoid using changing metric values, timestamps, GUIDs, or other high-cardinality or volatile values as split-by dimensions. Azure Monitor evaluates each unique dimension combination as a separate alert. If a dimension value changes on every evaluation, Azure Monitor treats each result as a new alert instance, and features such as mute actions don't suppress notifications across those instances.

    You can apply up to six dimensions per alert rule. Dimensions can be only string or numeric columns. If you want to use a column that isn't a number or string type as a dimension, you must convert it to a string or numeric value in your query. If you select more than one dimension value, each time series that results from the combination triggers its own alert and is charged separately.

    For example:

    - You could use dimensions to monitor CPU usage on multiple instances that run your website or app. Each instance is monitored individually, and notifications are sent for each instance where the CPU usage exceeds the configured value.
    - You could decide not to split by dimensions when you want a condition applied to multiple resources in the scope. For example, you wouldn't use dimensions if you want to fire an alert if at least five machines in the resource group scope have CPU usage above the configured value.

    In general, if your alert rule scope is a workspace, the alerts are fired on the workspace. If you want a separate alert for each affected Azure resource, you can:

    - Use the Azure Resource Manager **Azure Resource ID** column as a dimension. When you use this option, the alert is fired on the workspace with the **Azure Resource ID** column as a dimension.
    - Specify the alert as a dimension in the **Azure Resource ID** property. This option makes the resource that your query returns the target of the alert. Alerts are then fired on the resource that your query returns, such as a virtual machine or a storage account, as opposed to the workspace.

    When you use this option, if the workspace gets data from resources in more than one subscription, alerts can be triggered on resources from a subscription that's different from the alert rule subscription.

    Select values for these fields:

    | Field | Description |
    | --- | --- |
    | **Dimension name** | Dimensions can be either number or string columns. Dimensions are used to monitor specific time series and provide context to a fired alert. |
    | **Operator** | The operator that's used on the dimension name and value. |
    | **Dimension values** | The dimension values are based on data from the last 48 hours. Select **Add custom value** to add custom dimension values. |
    | **Include all future values** | Select this field to include any future values added to the selected dimension. |

    ![Screenshot that shows the section for splitting by dimensions in a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-create-log-rule-dimensions.png)
10. In the **Alert logic** section, select values for these fields:

    | Field | Description |
    | --- | --- |
    | **Threshold** | Select if the threshold should be evaluated based on a static value or a dynamic value. A **static threshold** evaluates the rule by using the threshold value that you configure. **Dynamic thresholds** use machine learning algorithms to continuously learn the query result behavior patterns and calculate the appropriate thresholds for unexpected behavior. Learn more about using [dynamic thresholds](alerts-dynamic-thresholds). |
    | **Operator** | Select the operator for comparing the query result value against the threshold. If you're using dynamic thresholds, alert rules can use tailored thresholds based on data behavior for both upper and lower bounds in the same alert rule. Select one of these operators: • Greater than the upper threshold or lower than the lower threshold (default) • Greater than the upper threshold • Lower than the lower threshold |
    | **Threshold value** | If you selected a **static** threshold, enter the threshold value for the condition logic. |
    | **Threshold sensitivity** | If you selected a **dynamic** threshold, enter the sensitivity level. The sensitivity level affects the amount of deviation from the query results pattern that's required to trigger an alert. • **High**: Thresholds are tight and close to the query result series pattern. An alert rule is triggered on the smallest deviation, resulting in more alerts. • **Medium**: Thresholds are less tight and more balanced. There are fewer alerts than with high sensitivity (default). • **Low**: Thresholds are loose, allowing greater deviation from the query results pattern. Alert rules are only triggered on large deviations, resulting in fewer alerts. |
    | **Frequency of evaluation** | How often the query is run. You can set it anywhere from one minute to one day (24 hours). |

    ![Screenshot that shows the section for alert logic in a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-create-log-rule-logic.png)

    Note

    The frequency is not a specific time that the alert runs every day. It's how often the alert rule runs.

    There are some limitations to using an alert rule frequency of one minute. When you set the alert rule frequency to one minute, an internal manipulation is performed to optimize the query. This manipulation can cause the query to fail if it contains unsupported operations. The most common reasons why a query isn't supported are:

    - The table referenced in the query contains no data. Data must be ingested into the table before one-minute frequency can be selected.
    - The query contains the `search`, `union`, or `take` (limit) operation.
    - The query contains the `ingestion_time()` function.
    - The query uses the `adx` pattern.
    - The query calls a function that calls other tables.
    - The query uses the `AzureDiagnostics` table and filters on a `Category` value that has an equivalent resource-specific table – for example, `AzureDiagnostics | where Category == "AZFWThreatIntel"`. Query the resource-specific table directly instead, such as `AZFWThreatIntel`. For more information, see [Azure diagnostics mode](../logs/resource-logs?tabs=log-analytics#azure-diagnostics-mode).

    [Sample log search alert queries](alerts-log-alert-query-samples) are available for Azure Data Explorer and Resource Graph.
11. (Optional) In the **Advanced options** section, you can specify the number of failures and the alert evaluation period that's required to trigger an alert. For example, if you set **Aggregation granularity** to 5 minutes, you can specify that you want to trigger an alert only if three failures (15 minutes) happened in the last hour. Your application's business policy determines this setting.

    Select values for these fields under **Number of violations to trigger the alert**:

    | Field | Description |
    | --- | --- |
    | **Number of violations** | The number of violations that trigger the alert. Notice that in order to use this the query should include 'datetime' column in the query results. |
    | **Evaluation period** | The time period within which the number of violations occur. |
    | **Override query time range** | If you want the alert evaluation period to be different from the query time range, enter a time range here. The alert time range is limited to a maximum of two days. Even if the query contains an `ago` command with a time range of longer than two days, the two-day maximum time range is applied. For example, even if the query text contains `ago(7d)`, the query only scans up to two days of data. If the query requires more data than the alert evaluation, you can change the time range manually. If the query contains an `ago` command, it changes automatically to two days (48 hours). |

    ![Screenshot that shows the section for advanced options in a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-rule-preview-advanced-options.png)

    Note

    If you or your administrator assigned the Azure policy **Azure Log Search Alerts over Log Analytics workspaces should use customer-managed keys**, you must select **Check workspace linked storage**. If you don't, the rule creation will fail because it won't meet the policy requirements.
12. The **Preview** chart shows the results of query evaluations over time. You can change the chart period or select different time series that resulted from a unique alert splitting by dimensions.

    ![Screenshot that shows a preview of a new alert rule.](media/alerts-create-new-alert-rule/alerts-create-alert-rule-preview.png)
13. Select **Done**. Once you have configured the alert rule conditions, you can configure the alert rule details to complete creation of the alert, or optionally, you can also add actions and tags to the alert rule.

## Configure alert rule actions

On the **Actions** tab, you can optionally select or create [action groups](action-groups) for your alert rule.

![Screenshot that shows the Actions tab for creating a new alert rule.](media/alerts-create-new-alert-rule/alerts-rule-actions-tab.png)

You can optionally set a custom email subject for notifications. For more information, see [Customize log search alert email subjects](alerts-customize-email-subject-how-to).

## Configure alert rule details

1. On the **Details** tab, under **Project details**, select the **Subscription** and **Resource group** values.
2. Under **Alert rule details**:

    1. Select the **Severity** value.
    2. Enter values for **Alert rule name** and **Alert rule description**.

        Note

        A rule that uses an identity can't have the semicolon (;) character in the **Alert rule name** value.
    3. Select the **Region** value.
3. In the **Identity** section, select which identity the log search alert rule uses for authentication when it sends the log query.

    Keep these points in mind when you're selecting an identity:

    - A managed identity is required if you're sending a query to Azure Data Explorer or Resource Graph.
    - Use a managed identity if you want to be able to view or edit the permissions associated with the alert rule.
    - If you don't use a managed identity, the alert rule will inherit the permissions of the last user or service principal who edited it, based on their permissions at the time of that edit.
    - Use a managed identity to help you avoid a case where the rule doesn't work as expected because the user who last edited the rule didn't have permissions for all the resources added to the scope of the rule.

    The identity associated with the rule must have these roles:

    - If the query is accessing a Log Analytics workspace, the identity must be assigned a *reader* role for all workspaces that the query accesses. If you're creating resource-centric log search alerts (scoped to a subscription or resource group), if the alert rule is scoped to a subscription for example, the identity must have reader access to all Log Analytics workspaces containing data for any resource within that subscription, even if those workspaces are in different subscriptions. This requirement also applies when a managed identity is not used and the alert is relying on the permissions of the user or service principal that last edited it.

        **Example:**

        Suppose you have a subscription called *Subscription-A*. Within *Subscription-A*, there are resources (such as virtual machines) that send their logs to different Log Analytics workspaces:

        - Workspace-1 (located in Subscription-A)
        - Workspace-2 (located in Subscription-B)
        - Workspace-3 (located in Subscription-C)

        You create a resource-centric log search alert rule scoped to *Subscription-A* that is designed to monitor all resources within that subscription. The identity assigned to the alert must have Reader access to *Workspace-1*, *Workspace-2*, and *Workspace-3*, even though *Workspace-2* and *Workspace-3* are in different subscriptions. This is because the alert may need to query logs for any resource in Subscription-A, and those logs could be stored in any of these workspaces.

        If the identity doesn't have Reader access to any one of these workspaces, the alert may not be able to query logs for the corresponding resources, and as a result, the alert may not fire as expected.
    - If you're querying an Azure Data Explorer or Resource Graph cluster, you must add the *reader* role for all data sources that the query accesses. For example, if the query is resource centric, it needs a reader role on that resource.
    - If the query is [accessing a remote Azure Data Explorer cluster](../logs/azure-monitor-data-explorer-proxy), the identity must be assigned:

        - A *reader* role for all data sources that the query accesses. For example, if the query is calling a remote Azure Data Explorer cluster by using the `adx()` function, it needs a reader role on that Azure Data Explorer cluster.
        - A *database viewer* role for all databases that the query accesses.

    For detailed information on managed identities, see [Managed identities for Azure resources](/en-us/azure/active-directory/managed-identities-azure-resources/overview).

    Select one of the following options for the identity that the alert rule uses:

    | Identity option | Description |
    | --- | --- |
    | **None** | Alert rule permissions are based on the permissions of the last user who edited the rule, at the time that the rule was edited. |
    | **Enable system assigned managed identity** | Azure creates a new, dedicated identity for this alert rule. This identity has no permissions and is automatically deleted when the rule is deleted. After you create the rule, you must assign permissions to this identity to access the necessary workspace and data sources for the query. For more information about assigning permissions, see [Assign Azure roles using the Azure portal](/en-us/azure/role-based-access-control/role-assignments-portal). Log search alert rules that use linked storage are not supported. |
    | **Enable user assigned managed identity** | Before you create the alert rule, you [create an identity](/en-us/azure/active-directory/managed-identities-azure-resources/how-manage-user-assigned-managed-identities#create-a-user-assigned-managed-identity) and assign it appropriate permissions for the log query. This is a regular Azure identity. You can use one identity in multiple alert rules. The identity isn't deleted when the rule is deleted. When you select this type of identity, a pane opens for you to select the associated identity for the rule. |

    ![Screenshot that shows the Details tab for creating a new log search alert rule.](media/alerts-create-new-alert-rule/alerts-log-rule-details-tab.png)
4. (Optional) In the **Advanced options** section, you can set several options:

    | Field | Description |
    | --- | --- |
    | **Enable upon creation** | Select this option to make the alert rule start running as soon as you finish creating it. |
    | **Automatically resolve alerts** | Select this option to make the alert stateful. When an alert is stateful, the alert is resolved when the condition is no longer met for a specific time range. The time range differs based on the frequency of the alert: **1 minute**: The alert condition isn't met for 10 minutes. **5 to 15 minutes**: The alert condition isn't met for three frequency periods. **15 minutes to 11 hours**: The alert condition isn't met for two frequency periods. **11 to 12 hours**: The alert condition isn't met for one frequency period. Stateful alert rules with a frequency of more than 12 hours are not supported. Note that stateful log search alerts have [these limitations](/en-us/azure/azure-monitor/service-limits#alerts). |
    | **Mute actions** | Select this option to set a period of time to wait before alert actions are triggered again. In the **Mute actions for** field that appears, select the amount of time to wait after an alert is fired before triggering actions again. |
    | **Check workspace linked storage** | Select this option if workspace linked storage for alerts is configured. If no linked storage is configured, the rule isn't created. |

    Note

    When you configure linked storage for the `Alerts` data source type, triggered log search alerts don't include the alert query in the alert payload. In alert details, **Query** displays a comment in this format:

    ```kusto
    // Search query has been redacted as linked storage account is configured on Log Analytics workspace '<workspace-resource-id>'.
    ```

    This behavior is expected because Azure Monitor stores the query in your customer-managed storage account. Use [alert dimensions](alerts-types#monitor-the-same-condition-on-multiple-resources-using-splitting-by-dimensions) to provide context for fired alerts. For more information, see [Considerations before setting customer-managed key for saved log alert queries](../logs/customer-managed-keys#considerations-before-setting-customer-managed-key-for-saved-log-alert-queries).
5. (Optional) In the **Custom properties** section, if this alert rule contains action groups, you can add your own properties to include in the alert notification payload. You can use these properties in the actions that the action group calls, such as by a webhook, Azure function, or logic app action.

    The custom properties are specified as key/value pairs by using static text, a dynamic value extracted from the alert payload, or a combination of both.

    The format for extracting a dynamic value from the alert payload is: `${<path to schema field>}`. For example: `${data.essentials.monitorCondition}`.

    Use the format of the [common alert schema](alerts-common-schema) to specify the field in the payload, whether or not the action groups configured for the alert rule use the common schema.

    Note

    Add custom properties to the JSON payload that's sent to webhook, Logic Apps, Azure Functions, and Automation runbook actions. They aren't included in email, SMS, or push notifications, and they don't appear in the alert details page in the Azure portal.

    ![Screenshot that shows custom properties for creating a new alert rule.](media/alerts-create-new-alert-rule/alerts-rule-custom-props.png)

    The following examples use values in **Custom properties** to utilize data from a payload that uses the common alert schema.

    This example creates an **Additional Details** tag with data regarding the window start time and window end time:

    - Name: `Additional Details`
    - Value: `Evaluation windowStartTime: ${data.alertContext.condition.windowStartTime}. windowEndTime: ${data.alertContext.condition.windowEndTime}`
    - Result: `AdditionalDetails:Evaluation windowStartTime: 2023-04-04T14:39:24.492Z. windowEndTime: 2023-04-04T14:44:24.492Z`

    This example adds data regarding the reason for resolving or firing the alert:

    - Name: `Alert ${data.essentials.monitorCondition} reason`
    - Value: `${data.alertContext.condition.allOf[0].metricName} ${data.alertContext.condition.allOf[0].operator} ${data.alertContext.condition.allOf[0].threshold} ${data.essentials.monitorCondition}. The value is ${data.alertContext.condition.allOf[0].metricValue}`
    - Potential results:
        - `Alert Resolved reason: Percentage CPU GreaterThan5 Resolved. The value is 3.585`
        - `Alert Fired reason": "Percentage CPU GreaterThan5 Fired. The value is 10.585`

## Configure alert rule tags

On the **Tags** tab, you can optionally set any required tags on the alert rule resource.

![Screenshot that shows the Tags tab for creating a new alert rule.](media/alerts-create-new-alert-rule/alerts-rule-tags-tab.png)

## Review and create the alert rule

1. On the **Review + create** tab, the rule is validated. If there's a problem, go back and fix it.
2. When validation passes and you've reviewed the settings, select the **Create** button.

    ![Screenshot that shows the tab for reviewing and creating a new alert rule.](media/alerts-create-new-alert-rule/alerts-rule-review-create.png)
