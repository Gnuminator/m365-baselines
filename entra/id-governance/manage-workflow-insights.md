---
source: https://learn.microsoft.com/entra/id-governance/manage-workflow-insights
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "a/ClbJ1ZSZ1pPHyn9skWLSCJ6Bw="
last_modified: Tue, 08 Dec 2026 12:19:17 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/manage-workflow-insights
sha256: 71269791a7205f7440c0b6cfba03dc4070c0404c979ad1776af6e8a194241e67
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Check Workflow Insights - Microsoft Entra ID Governance

With Workflow Insights, you're able to get a quick view of workflow execution within your environment. With Workflow Insights, you can view information such as:

- Numerical summaries of all successful workflows, users processed, and successful tasks that ran in your environment.
- The top workflows of the past time-span that you define from either 7, 14, or 30 days.
- The top tasks of the past time-span that you define from either 7, 14, or 30 days.
- Number of workflows by categories of the past time-span that you define from either 7, 14, or 30 days.

For more information, see: [Workflow Insights](lifecycle-workflow-insights).

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Check Workflow Insights using the Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Overview**.
3. On the overview page, select **Workflow Insights**.
4. On the Workflow Insights page, you're able to view workflow information across your environment.
5. When you find the information you want to look further into, you can select the **filter** option and choose which time frame you want to view information from.
6. Along with being able to filter on a time period, for top workflows and tasks, you're also able to filter based on activity.

    ![Screenshot of picking time duration in workflow insights.](media/manage-workflow-insights/timespan-choice.png)
7. With the activity filter, you can choose to see the top processed workflows or tasks by choosing **Total Processed**, only those which were **Successful**, or only the ones that **Failed**.
8. Under **Workflow Runs by Category** you can filter workflows by category. You can filter to see the percentage of workflows **Total Processed**, **Successful** workflows by category, or **Failed** workflows by category.

    ![Screenshot of workflows by category insights.](media/manage-workflow-insights/workflow-filter-category.png)
