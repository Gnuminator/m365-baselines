---
source: https://learn.microsoft.com/entra/id-governance/check-workflow-execution-scope
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "v77++11/Nkg6mZuy5HUkJMk8SJ4="
last_modified: Sat, 05 Dec 2026 09:51:02 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/check-workflow-execution-scope
sha256: cc7c549e07c6f2ae5dc4f6ea6901adb45da8734a9963918d0f83f06d7af22732
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Check execution user scope of a workflow - Microsoft Entra ID - Microsoft Entra ID Governance

Workflow scheduling will automatically process the workflow for users meeting the workflow's execution conditions. This article walks you through the steps to check the users who fall into the execution scope of a workflow. For more information about execution conditions, see: [workflow basics](understanding-lifecycle-workflows#workflow-basics).

## Check execution user scope of a workflow using the Microsoft Entra admin center

To check the users who fall under the execution scope of a workflow, you'd follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. From the list of workflows, select the workflow you want to check the execution scope of.
4. On the workflow overview page, select **Execution conditions**.
5. On the Execution conditions page, select the **Execution User Scope** tab.
6. On this page, you're presented with a list of users who currently meet the scope for execution for the workflow regardless of whether they have already been processed by the workflow. [![Screenshot of users under scope of workflow execution.](media/check-workflow-execution-scope/execution-user-scope-list.png)](media/check-workflow-execution-scope/execution-user-scope-list.png#lightbox)

Note

The workflow engine currently has a retroactive window that allows workflows to run for users who previously met the conditions for the workflow. For more information on this window, see: [Lifecycle workflow catch-up window](lifecycle-workflow-execution-conditions#lifecycle-workflow-catch-up-window).

## Check execution user scope of a workflow using Microsoft Graph

To check execution user scope of a workflow using API via Microsoft Graph, see: [List executionScope](/en-us/graph/api/workflow-list-executionscope).
