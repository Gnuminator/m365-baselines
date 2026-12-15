---
source: https://learn.microsoft.com/entra/id-governance/manage-workflow-on-premises
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oiTEPy8dgNuCPerJaWh8IOrmaMw="
last_modified: Sat, 05 Dec 2026 09:51:17 GMT
learn_updated_at: 2026-04-09T05:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/manage-workflow-on-premises
sha256: 257cfc0ed053b2f3e95a66cd0a1a97c9b040bb43e90e4072ac21df098417f003
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage users synchronized from Active Directory Domain Services with workflows - Microsoft Entra ID Governance

Workflows created by Lifecycle workflows can be used to manage the lifecycle of users synchronized from Active Directory Domain Services (AD DS). Synced AD DS support allows you to use workflow tasks to enable, disable, and delete synchronized users. In this article, you're walked through the steps of enabling a user account task to be run for users synchronized from AD DS.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

While most Lifecycle workflow tasks can manage users synchronized from Active Directory Domain Services without any extra configuration, certain tasks such as enabling, disabling, and deleting tasks require some extra configuration. For more information on setting these prerequisites, see: [User account tasks](lifecycle-workflow-on-premises#user-account-tasks).

## Configure a user account task to manage users synchronized from Active Directory Domain Services using the Microsoft Entra admin center

Account related tasks within workflows can be quickly edited to apply to users synchronized from Active Directory Domain Services. To edit a task in such a way using the Microsoft Entra admin center, do the following steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **Workflows**.
3. Select the workflow you want to edit the task within.
4. On the workflow screen, select **Tasks**.
5. On the Tasks screen, either select an existing task you want to run for users synchronized from Active Directory Domain Services, or create a new one by selecting **Add task**.
6. On the individual task screen, enable the checkbox that corresponds to running for a synchronized Active Directory Domain Services user. The following image shows it being enabled for a delete user account task. ![Screenshot of setting on-premises flag to delete account.](media/manage-workflow-on-premises/delete-user-account-task-flag.png)
7. Select **Save**.

## Edit a user account task to be compatible with users synchronized from Active Directory Domain Services using Microsoft Graph

To manage user tasks to be compatible with users synchronized from Active Directory Domain Services via API using Microsoft Graph, see: [Configure the arguments for built-in Lifecycle Workflow tasks](/en-us/graph/identitygovernance-lifecycleworkflows-task-arguments).
