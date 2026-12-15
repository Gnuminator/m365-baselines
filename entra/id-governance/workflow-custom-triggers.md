---
source: https://learn.microsoft.com/entra/id-governance/workflow-custom-triggers
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ahNgYRzHDOBwroIeNNvZKuqG4oE="
last_modified: Tue, 08 Dec 2026 12:19:21 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/workflow-custom-triggers
sha256: d1da718c1b6dfcf415f4e942ef1a595e4179f2ce75a5a8969bde4b07876f84a7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use custom attribute triggers in lifecycle workflows - Microsoft Entra ID Governance

Lifecycle Workflows allows you to trigger workflows to run automatically for users that meet the execution conditions of the workflow. There are many default attributes that you can use to trigger workflows, but sometimes you might require triggering a workflow based on a specific attribute not offered by default. Using custom attribute triggers, you can trigger a workflow to run for users based on when they move within your organization based on:

- [Custom security attributes (CSA)](manage-workflow-custom-security-attribute)
- Directory extension attributes
- On-premises extension attributes (1-15)
- EmployeeOrgData attributes

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Use custom attribute triggers in a new workflow using the Microsoft Entra admin center

To use custom attribute triggers in a new workflow, do the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator) and [Attribute Assignment Administrator](../identity/role-based-access-control/permissions-reference#attribute-assignment-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Create a workflow**.
3. On the Workflows page, select a workflow template that you want to use a custom security attribute as part of the scope for.
4. Enter the basic information such as display name, description, and administration scope.
5. Under **Trigger type** select **Attribute changes**.
6. For Attribute, select the attribute trigger you want to trigger the workflow to run.
7. Finish configuring the workflow and save it.

    Note

    Attribute changes are only detected for scheduled workflows.

## Add a custom attribute to an existing workflow trigger using the Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator) and [Attribute Assignment Administrator](../identity/role-based-access-control/permissions-reference#attribute-assignment-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **workflows**.
3. Select the workflow that you want to add a custom attribute to the trigger of.
4. On the workflow overview page, select **Execution conditions**.
5. Under **Trigger details**, update the trigger with the custom attribute you want to use to trigger the workflow.
6. Select **Save**.

## Custom attribute trigger considerations

Currently the workflow and the workflow schedule must be enabled for attributes changes to be picked up and workflows executions to be scheduled. Once Lifecycle Workflows starts checking for attribute changes, the time it takes for changes to be picked up might be delayed for these custom attributes. While changes should be picked up within minutes, there are upstream processes that will add further delays after the user attribute changes, for example:

- Custom attributes might take up to 4 hours for their changes to be updated by the underlying service, however, once the custom attributes changes are propagated, Lifecycle Workflows should pick up the change within seconds.
- Once changes are picked up by Lifecycle workflows, workflow execution will occur in the next target run, according to the schedule for users that meet the workflow scope.

## Attribute vs custom attribute processing timing

The following image shows the potential differences in processing times for using regular attributes and custom attributes in the workflow trigger.

![Screenshot of a comparison between regular and custom attribute processing timing in a workflow run.](media/workflow-custom-triggers/custom-attribute-timing.png)

In example A, the workflow is scheduled to run when the department attribute changes, it's 12:00 pm and the next target runs are at 1pm and 2pm:

- At 12:10pm, the user department changes
- At 12:15 pm, the user is detected to be in scope of the workflow
- In the 1pm run, the user gets processed by the workflow

In example B, the workflow is scheduled to run when the TestCustomSecurityAttribute1 attribute changes, it's 12:00 pm and the next target runs are at 1pm and 2pm:

- At 12:10pm the TestCustomSecurityAttribute1 attribute changes for a user
- At 3:55 pm the change is passed to Lifecycle Workflows
- At 4:00 pm the user is detected to be in scope of the workflow (too late for the 4pm run)
- In the 5pm run, the user gets processed by the workflow

For frequently asked question about using custom attribute triggers within lifecycle workflows, see: [Lifecycle workflows FAQs](workflows-faqs).
