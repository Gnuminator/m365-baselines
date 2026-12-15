---
source: https://learn.microsoft.com/entra/id-governance/how-to-lifecycle-workflow-update-user-attributes
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9Lmq3xR7rK86ZGYlGlzz87w0Ydk="
last_modified: Tue, 08 Dec 2026 12:19:14 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/how-to-lifecycle-workflow-update-user-attributes
sha256: c2f8117329e3a4cb00d0e7e8130fb892fabd3a3869a5b6d1193a4e3296480846
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Update user attributes with Lifecycle Workflows - Microsoft Entra ID Governance

Lifecycle Workflows allow you to automate the updating of user attributes as part of joiner, mover, and leaver scenarios. The **Update user attributes** task enables you to set or clear attribute values for users in your organization when lifecycle events occur, such as a department change or an employee leaving.

This article walks you through configuring a workflow with the Update user attributes task using the Microsoft Entra admin center and Microsoft Graph.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Supported attributes

The Update user attributes task supports the following attribute types:

- Built-in user attributes for cloud-managed users (for example, `department`, `jobTitle`, `employeeLeaveDateTime`)
- On-premises extension attributes for cloud-managed users (for example, `extensionAttribute1` through `extensionAttribute15`)
- Directory extension attributes for cloud-managed users and users synced from on-premises AD

Note

Custom security attributes are not supported with this task.

Note

For datetime attributes, you can specify either a specific date or use `system.now`. When set to `system.now`, the attribute will be set to the date when the task is processed.

## Limitations

Before configuring this task, be aware of the following limitations:

- **Up to 10 attributes** can be updated per task instance.
- For **users synced from on-premises AD**, this task supports **directory extension attributes only**.

## Configure the Update user attributes task using the Microsoft Entra admin center

To add the Update user attributes task to a workflow using the Microsoft Entra admin center, complete the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. Select an existing workflow or create a new workflow where you want to add the task.
4. On the workflow screen, select **Tasks**.
5. Select **Add task**, and then select **Update user attributes** from the list of available tasks.

    ![Screenshot showing the Select tasks panel with Update user attributes (Preview) selected.](media/how-to-lifecycle-workflow-update-user-attributes/select-update-user-attributes-task.png)
6. Configure the attribute updates:

    - Select the attributes you want to update or clear.
    - Provide the new values for each attribute, or leave the value empty to clear an attribute.

    ![Screenshot showing the attribute configuration panel for the Update user attributes task.](media/how-to-lifecycle-workflow-update-user-attributes/configure-attribute-user-task.png)
7. Select **Save** to add the task to the workflow.

Note

You can configure up to 10 attribute updates within a single task instance.
