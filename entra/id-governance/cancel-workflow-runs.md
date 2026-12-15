---
source: https://learn.microsoft.com/entra/id-governance/cancel-workflow-runs
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "wQm6eps1sLvILqe4cK6/dsipqPk="
last_modified: Tue, 08 Dec 2026 12:19:07 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/cancel-workflow-runs
sha256: 4ffe1ef597631690105ae768434cba4a9d77e43718b5fd15241e5b4329d72f91
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Cancel workflow runs using Lifecycle Workflows - Microsoft Entra ID Governance

Lifecycle Workflows allows administrators to cancel in-progress or queued workflow runs to prevent or mitigate the widespread impact of automation errors and misconfigurations.

When you cancel a workflow run, keep the following behavior in mind:

- **In-progress runs**: Canceling an in-progress workflow run cancels any tasks that haven't been processed yet. Tasks that already completed aren't affected.
- **Queued runs**: Queued workflows are runs where execution hasn't started yet. Canceling a queued run cancels the upcoming execution of all tasks for that run.
- **No rollback**: Previously completed changes aren't reversed. Only execution of upcoming changes is halted.
- **Single run selection**: Currently, you can only select a single run to cancel at a time.
- **Run-level cancellation only**: You can't cancel specific tasks or specific users within a run. Cancellation applies to the entire run.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Cancel a workflow run in the Microsoft Entra admin center

To cancel a workflow run:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. Select the workflow that contains the run you want to cancel.
4. On the workflow page, select **Workflow History**.

    ![Screenshot of the workflow overview page with the Workflow history link highlighted in the left navigation.](media/cancel-workflow-runs/workflow-history-cancel.png)
5. Select the **Runs** tab.
6. Select a run that has a status of **In progress** or **Queued**.

    Note

    The **Cancel** button is only enabled after you select a run that has a status of **In progress** or **Queued**. The **Cancel** button isn't available on the **Users** or **Tasks** tabs because only runs can be canceled.
7. Select **Cancel**.
