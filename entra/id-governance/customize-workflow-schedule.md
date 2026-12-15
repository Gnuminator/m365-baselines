---
source: https://learn.microsoft.com/entra/id-governance/customize-workflow-schedule
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5du26KEhD3S1UxbSLQmnTochiEQ="
last_modified: Sat, 05 Dec 2026 09:51:04 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/customize-workflow-schedule
sha256: 826891581260158fd9996c759e3f311fa38cdca6d9d104f87786d4a307a804ae
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customize a workflow schedule - Microsoft Entra ID Governance

When you create workflows by using lifecycle workflows, you can fully customize them to match the schedule that fits your organization's needs. By default, workflows are scheduled to run every 3 hours. But you can set the interval to be as frequent as 1 hour or as infrequent as 24 hours.

## Customize the schedule of workflows by using the Microsoft Entra admin center

Workflows that you create within lifecycle workflows follow the same schedule that you define on the **Workflow settings** pane. To adjust the schedule, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows**.
3. On the **Lifecycle workflows** overview page, select **Workflow settings**.
4. On the **Workflow settings** pane, set the schedule of workflows as an interval of 1 to 24.

    ![Screenshot of the settings for a workflow schedule.](media/customize-workflow-schedule/workflow-schedule-settings.png)
5. Select **Save**.

## Customize the schedule of workflows by using Microsoft Graph

To schedule workflow settings by using the Microsoft Graph API, see [`lifecycleManagementSettings` resource type](/en-us/graph/api/resources/identitygovernance-lifecyclemanagementsettings).
