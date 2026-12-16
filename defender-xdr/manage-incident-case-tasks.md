---
source: https://learn.microsoft.com/defender-xdr/manage-incident-case-tasks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fJ7kzri7GUiF9zkvjhMuKvnWkNY="
last_modified: Sat, 05 Dec 2026 09:23:56 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/manage-incident-case-tasks
sha256: 4a177a137ea2f64356ba86efb9cfdde11a7ccf8dbbd52954827a91273aecece6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage incident case tasks in the Microsoft Defender portal - Microsoft Defender XDR

Use tasks in the Microsoft Defender portal to break incident response work into actionable items, assign ownership, track progress, and document outcomes.

Incident case tasks help security operations teams coordinate investigation, response, remediation, handoff, and review work for incident cases.

Note

Incident cases are the recommended experience for managing incidents in the Microsoft Defender portal. The legacy incident experience remains available.

For an overview of case management, see [Case management in the Microsoft Defender portal](siem-defender-case-management).

## How incident case tasks work

Tasks help analysts organize incident response work into smaller steps. Each task can include details such as status, priority, assigned user, due date, description, and closing notes.

Using tasks is useful for:

- Assigning investigation or response actions to specific analysts
- Tracking work across shifts or teams
- Coordinating handoff between analysts
- Onboarding junior analysts
- Working with managed security service providers
- Documenting investigation outcomes
- Supporting post-incident review and audit requirements

When you close a task, add closing notes to document what was done and what the outcome was.

## Prerequisites

Before you begin, make sure you have one of the following Microsoft Defender unified RBAC permissions:

- To view incident case tasks: **Read-only** or **Security data basics (read)** in the **Security operations** group.
- To create and manage incident case tasks: **All read and manage permissions** or **Response (manage)** in the **Security operations** group.

For more information, see [Microsoft Defender unified role-based access control (RBAC)](/en-us/defender-xdr/manage-rbac).

## View incident case tasks

To view tasks for an incident case:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Select the relevant incident case.
5. Go to **Tasks**.

From **Tasks**, you can view task status, add tasks, edit existing tasks, or delete tasks.

## Create an incident case task

To create a task for an incident case:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Select the relevant incident case.
5. Go to **Tasks**.
6. Select **Add task**.
7. Enter a name for your task.

    ![Screenshot showing the Add task pane for an incident case in the Microsoft Defender portal.](media/manage-incident-case-tasks/create-incident-case-task.png)
8. Select a task status.
9. Select a task priority.
10. Assign the task to a user, if needed.
11. Select a due date and due time, if needed.
12. Add a description for the task.
13. If you're closing the task, add closing notes to document the outcome.
14. Select **Save**.

## Update an incident case task

To update an incident case task:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Select the relevant incident case.
5. Go to **Tasks**.
6. Select the edit icon for the task you want to update.
7. Update the task details.
8. Select **Save**.

## Change task status

To change the status of an incident case task:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Select the relevant incident case.
5. Go to **Tasks**.
6. Select the task status.
7. Select the new status.

The task status is updated in **Tasks**.

## Close an incident case task

To close an incident case task:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Select the relevant incident case.
5. Go to **Tasks**.
6. Select the edit icon for the task you want to close.
7. Change the task status to **Closed**.
8. Add closing notes to document the outcome.
9. Select **Save**.

## Delete an incident case task

Delete a task only when you're sure it isn't needed.

To delete an incident case task:

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Select **Cases**.
3. Select **Incident**.
4. Select the relevant incident case.
5. Go to **Tasks**.
6. Select the delete icon for the task you want to delete.
7. Select **Yes** to confirm.
