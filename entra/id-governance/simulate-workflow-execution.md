---
source: https://learn.microsoft.com/entra/id-governance/simulate-workflow-execution
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "gH4FZ7W2HdZT7Sgg20m1leDmVAs="
last_modified: Sat, 05 Dec 2026 09:51:27 GMT
learn_updated_at: 2026-07-15T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/simulate-workflow-execution
sha256: d7ef14dbbf2120b4b88bc651368c148a1bc982187bebd3b85b056a156fa35f8b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Simulate workflow execution using the What-if tool - Microsoft Entra ID Governance

The What-if tool in Lifecycle Workflows lets you evaluate workflow execution before it runs for your users. Using the What-if tool, you can:

- View which users are currently in the execution scope of a workflow.
- Preview which workflow tasks might fail based on the current configuration.
- Simulate workflow execution for up to 10 users and review results without impacting actual users.

The primary goal of the What-if tool is to help you identify and resolve misconfigurations and prevent accidental workflow executions before processing begins.

Note

Workflows with change-based trigger types, such as attribute changes and group membership changes, aren't currently supported.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Access the What-if tool

To access the What-if tool for a workflow:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. Select the workflow you want to evaluate.

    Note

    Workflows that use attribute changes or group membership changes as trigger types aren't currently supported by the What-if tool.
4. On the workflow overview page, select **What if** from the command bar. ![Screenshot of the What if tool on a workflow overview page.](media/simulate-workflow-execution/what-if-tool.png)

### Review users in scope

Within the What-if tool, select the **Users in Scope** tab to see the list of users that would be included in the current execution scope for the selected workflow. This list reflects the users who meet the workflow's execution conditions at the time the tool is run.

### Review potential task failures

Within the What-if tool, you can also review the tasks listed on the What-if page to see which workflow tasks might fail based on the current configuration. ![Screenshot of potential task failures within the what if tool.](media/simulate-workflow-execution/potential-task-failures.png)

## Run a workflow execution simulation

To simulate workflow execution and preview results for specific users:

1. On the What-if page, select the **Users in Scope** tab.
2. Select up to 10 users from the list.

    Note

    The **Simulate Workflow Execution** button is disabled if more than 10 users are selected.
3. Select **Simulate Workflow Execution** from the command bar.
4. The simulation starts automatically. Results appear on the **Execution Simulation Results** tab once they're available. ![Screenshot of the execution simulation results.](media/simulate-workflow-execution/execution-simulation-results.png)

    Note

    Depending on the workflow tasks, results might take a few seconds up to a couple of minutes to appear. If no results appear after a brief period, select **Refresh** to check for updated results. The **Execution Simulation Results** tab appears only after you run a simulation for the first time. Results are cleared when you run another simulation.
