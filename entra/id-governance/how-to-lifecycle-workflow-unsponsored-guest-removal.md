---
source: https://learn.microsoft.com/entra/id-governance/how-to-lifecycle-workflow-unsponsored-guest-removal
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "uQjbqk/eDem7Vy8LUn4IWjJMllk="
last_modified: Tue, 08 Dec 2026 12:19:14 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/how-to-lifecycle-workflow-unsponsored-guest-removal
sha256: 5761523102fd45809ce25199759b56efd70cfb6d93edd79b79b5e0671b0af87d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage unsponsored guests using Lifecycle Workflows (Preview) - Microsoft Entra ID Governance

Unsponsored guests—guest users without a valid sponsor assigned—represent a security and compliance risk in your organization. Lifecycle Workflows help you automate the management and removal of unsponsored guests. Microsoft Entra ID Governance includes a built-in **Unsponsored guest cleanup (Preview)** workflow template that automates the detection and management of unsponsored guests.

This article walks you through managing unsponsored guests using the **Unsponsored guest cleanup (Preview)** workflow template.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

Important

This functionality is subject to the guest billing model. For details, see [Microsoft Entra ID Governance licensing for guest users](microsoft-entra-id-governance-licensing-for-guest-users).

## Manage unsponsored guests using the Microsoft Entra admin center

To create a workflow for managing unsponsored guests:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. On the workflow screen, select **Create new workflow**.
4. On the template selection screen, find and select the **Unsponsored guest cleanup (Preview)** workflow template.

    Note

    This template is specifically designed for leaver workflows.
5. Enter basic details for your workflow:

    - **Display name**: A descriptive name for your workflow
    - **Description**: Information about the workflow's purpose
6. Configure the workflow execution conditions. The trigger type is set to **Guest sponsor status (Preview)** by the template and can't be changed.

    ![Screenshot that shows the trigger details section with Guest sponsor status trigger type and number of sponsors set to equal to zero.](media/lifecycle-workflow-unsponsored-guest-removal/trigger-details.png)

    Note

    The **Number of sponsors** condition is set to **Equal to 0** and is not currently configurable. This workflow targets users with no sponsors assigned.
7. Configure the workflow tasks based on your organization's requirements.
8. Select **Review + Create** to finalize and enable the workflow.

## Add email notifications for unsponsored guest removal (optional)

The **Unsponsored guest cleanup (Preview)** template includes the **Delete User Account** task by default. You can optionally add the **Send email about unsponsored guest removal (Preview)** task to notify specified recipients when unsponsored guests are being removed from your organization.

Note

For detailed information about adding and configuring the email task, including recipient options, email customization, and dynamic attributes, see [Lifecycle Workflow tasks and definitions - Send email about unsponsored guest removal (Preview)](lifecycle-workflow-tasks#send-email-about-unsponsored-guest-removal-preview).
