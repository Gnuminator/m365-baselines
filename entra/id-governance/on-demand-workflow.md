---
source: https://learn.microsoft.com/entra/id-governance/on-demand-workflow
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "+PPPrUdnGBz8h0//KzH/Trwfin0="
last_modified: Sat, 05 Dec 2026 09:51:18 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/on-demand-workflow
sha256: 378de961d80f38d353b2773432f77e24bd027ab91b6b3ed35c7b21e080b07a40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run a workflow on-demand - Microsoft Entra ID Governance

Scheduled workflows by default run every 3 hours, but can also run on-demand so that they can be applied to specific users whenever you see fit. A workflow can be run on demand for any user, and doesn't take into account whether or not a user meets the workflow's execution conditions. Running a workflow on-demand allows you to test workflows before their scheduled run. This testing, on a set of users up to 10 at a time, allows you to see how a workflow will run before it processes a larger set of users. Testing your workflows before their scheduled runs helps you proactively solve potential lifecycle issues more quickly.

## Run a workflow on-demand in the Microsoft Entra admin center

Use the following steps to run a workflow on-demand:

Note

To be run on demand, the workflow must be enabled.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **workflows**.
3. On the workflow screen, select the specific workflow you want to run.

    ![Screenshot of a list of Lifecycle Workflows workflows to run on-demand.](media/on-demand-workflow/on-demand-list.png)
4. Select **Run on demand**.
5. On the **select users** tab, select **add users**.
6. On the add users screen, select the users you want to run the on-demand workflow for.

    ![Screenshot of add users for on-demand workflow.](media/on-demand-workflow/on-demand-add-users.png)
7. Select **Add**.
8. Confirm your choices and select **Run workflow**.

    ![Screenshot of a workflow being run on-demand.](media/on-demand-workflow/on-demand-run.png)

## Run a workflow on-demand using Microsoft Graph

To run a workflow on-demand using API via Microsoft Graph, see: [workflow: activate (run a workflow on-demand)](/en-us/graph/api/identitygovernance-workflow-activate).
