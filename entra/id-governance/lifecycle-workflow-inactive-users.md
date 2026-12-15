---
source: https://learn.microsoft.com/entra/id-governance/lifecycle-workflow-inactive-users
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "YknD/TdRCiif3k/gmKEK2Eydt5U="
last_modified: Tue, 08 Dec 2026 12:19:16 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-inactive-users
sha256: 1788968523f050daf9ed4d6e5158d4e28cf2d34879c9a1360a52c140ad6a4e1b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage inactive users using Lifecycle Workflows - Microsoft Entra ID Governance

As part of supporting users no matter where they fall in the Joiner-Mover-Leaver (JML) model of their lifecycle within your organization, Lifecycle Workflows support automating the disabling and deleting of users once they are inactive for a set period of time. This [sign-in inactivity](lifecycle-workflow-execution-conditions#sign-in-inactivity-trigger) allows you to set a workflow to run when a user is inactive for a set number of days. This feature allows you to seamlessly maintain a secure environment by automating the removal of inactive users based on criteria you set for your organization.

## Prerequisites

Using this feature requires Microsoft Entra ID Governance or Microsoft Entra Suite licenses. To find the right license for your requirements, see [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals).

## Manage inactive users using the Microsoft Entra admin center

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **workflows**.
3. On the workflow screen, select the specific workflow you want to add the inactive user task to, or create a new workflow based on a template.

    Note

    To use any of the leaver tasks, you must select a leaver workflow template.
4. On the **Basics** tab, after entering a unique display name and description for the workflow, select the **Sign-in inactivity** trigger.
5. Once you select your desired workflow template enter basic details, and then select the **Sign-in inactivity** trigger.
6. Under the **Days of inactivity**, enter the number of days you want the trigger to run for if exceeded, and then select **Next**. ![Screenshot of days of inactivity.](media/lifecycle-workflow-inactive-users/inactivity-trigger.png)

    Note

    Sign-in inactivity is determined by the `lastSuccessfulSignInDateTime` attribute.
7. On the **Scope** page, enter the scope you want for the trigger, and then select **Next**.
8. On the **Review Tasks** page, select the task you want to run for the users who you consider to be inactive and select **Review + Create**.

    Note

    Lifecycle Workflows comes with a built-in task, [Send email about user inactivity](lifecycle-workflow-tasks#send-email-about-user-inactivity), that is directly related to helping manage inactive users.
