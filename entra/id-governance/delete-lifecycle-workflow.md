---
source: https://learn.microsoft.com/entra/id-governance/delete-lifecycle-workflow
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "n2OTM/6m5ImVdTVk3AyNEitSamE="
last_modified: Sat, 05 Dec 2026 09:51:04 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/delete-lifecycle-workflow
sha256: f104d1269a7fdb996bc06f6e45a04880a63d2aaf04823c03eb48bcb2b3f94c61
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Delete a lifecycle workflow - Microsoft Entra ID Governance

You can remove workflows that you no longer need. Deleting these workflows helps keep your lifecycle strategy up to date.

When a workflow is deleted, it enters a soft-delete state. During this period, you can still view it in the list of deleted workflows and restore it if needed. A workflow is permanently removed 30 days after it enters a soft-delete state. If you don't want to wait 30 days for a workflow to be permanently deleted, you can manually delete it.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Delete a workflow by using the Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. On the **Workflows** page, select the workflow that you want to delete. Then select **Delete**.

    ![Screenshot of a list of workflows with one selected, along with the Delete button.](media/delete-lifecycle-workflow/delete-button.png)
4. Confirm that you want to delete the workflow by selecting the **Delete** button.

    ![Screenshot of confirming the deletion of a workflow.](media/delete-lifecycle-workflow/delete-workflow.png)

## View deleted workflows in the Microsoft Entra admin center

After you delete workflows, you can view them on the **Deleted workflows** page.

1. On the left pane, select **Deleted workflows**.
2. On the **Deleted workflows** page, check the list of deleted workflows. Each workflow has a description, the date of deletion, and a permanent delete date. By default, the permanent delete date for a workflow is 30 days after it was originally deleted.

    ![Screenshot of a list of deleted workflows.](media/delete-lifecycle-workflow/deleted-list.png)
3. To restore a deleted workflow, select it and then select **Restore workflow**.

    To permanently delete a workflow immediately, select it and then select **Delete permanently**.

## Delete a workflow by using Microsoft Graph

To delete a workflow by using an API via Microsoft Graph, see [Delete a lifecycle workflow](/en-us/graph/api/identitygovernance-workflow-delete?view=graph-rest-beta&amp;preserve-view=true).

## View deleted workflows by using Microsoft Graph

To view a list of deleted workflows by using an API via Microsoft Graph, see [List deleted workflows](/en-us/graph/api/identitygovernance-lifecycleworkflowscontainer-list-deleteditems).

## Permanently delete a workflow by using Microsoft Graph

To permanently delete a workflow by using an API via Microsoft Graph, see [Permanently delete a deleted workflow](/en-us/graph/api/identitygovernance-deleteditemcontainer-delete).

## Restore a deleted workflow by using Microsoft Graph

To restore a deleted workflow by using an API via Microsoft Graph, see [Restore a deleted workflow](/en-us/graph/api/identitygovernance-workflow-restore).

Note

You can't restore permanently deleted workflows.
