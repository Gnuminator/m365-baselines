---
source: https://learn.microsoft.com/entra/id-governance/agent-sponsor-tasks
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EuINHM2UbXSZRF63NgncCZVvoXQ="
last_modified: Tue, 08 Dec 2026 08:41:40 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/agent-sponsor-tasks
sha256: ac821e7a1cb6128608587fd70851d15b20f68b293c25c99af30060b3da545a40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent identity sponsor tasks in Lifecycle Workflows - Microsoft Entra ID Governance

Governing agent identities sponsors is a critical aspect of maintaining lifecycle governance and access control in your organization. Agent identity sponsors are responsible for overseeing the lifecycle and access decisions of agent identities. Keeping sponsor information up to date helps with effective governance and compliance. For an overview of agent identity governance including access packages and sponsor responsibilities, see [Governing Agent Identities](agent-id-governance-overview).

Lifecycle Workflows currently contain the following tasks that involve the governing of sponsors of agent identities:

- [Send email to manager about sponsorship changes](lifecycle-workflow-tasks#send-email-to-manager-about-sponsorship-changes)
- [Send email to cosponsors about sponsor changes](lifecycle-workflow-tasks#send-email-to-co-sponsors-about-sponsor-changes)
- [Transfer agent identity sponsorships to manager](lifecycle-workflow-tasks#transfer-agent-identity-sponsorships-to-manager)

These tasks ensure continuity of sponsorship when an agent's sponsor changes roles or leaves the organization. All three tasks are classified as **mover and leaver** tasks and are available only under mover or leaver workflow templates.

This article explains how to configure Lifecycle Workflows to streamline agent identity sponsor governance.

## License Requirements

Using [Microsoft Entra ID Governance](licensing-fundamentals) for agent identities requires one of the following license plans:

- **Microsoft 365 E7**, which includes Agent 365 and Microsoft Entra Suite, to provide governance of user and agent identities.
- **Microsoft Agent 365** license paired with at least Microsoft Entra P1 or Microsoft 365 E3.

For more information, see [Microsoft Agent 365 and Microsoft 365 E7 plans and pricing](https://www.microsoft.com/microsoft-agent-365#plans-and-pricing). For a list of generally available agent-specific identity governance capabilities, refer to the [Microsoft Entra ID Governance licensing table](licensing-fundamentals).

## Create a sponsor workflow using the Microsoft Entra Admin Center

To create a workflow that notifies the manager or cosponsors of an existing agent identity sponsor's move, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Lifecycle Workflows Administrator](../identity/role-based-access-control/permissions-reference#lifecycle-workflows-administrator).
2. Browse to **ID Governance** &gt; **Lifecycle workflows** &gt; **workflows**.
3. On the workflow screen, select the specific mover or leaver workflow template you want to add the sponsorship email tasks to, or create a new workflow based on a template.

    Note

    The **Send email to manager about sponsorship changes**, **Send email to co-sponsors about sponsor changes**, and **Transfer agent identity sponsorships to manager** are mover and leaver tasks, and are only available as selectable tasks under workflow templates of the same category.
4. On the **Basics** tab, after entering a unique display name and description for the workflow, select your trigger and select **Next**.
5. On the **Configure scope** screen, select the scope of the workflow and select **Next**.
6. On the **Tasks** page, select which sponsor related tasks you want to include and select **Next**. ![Screenshot of the sponsor workflow tasks.](media/manage-agent-sponsors/sponsor-workflow-tasks.png)
7. Review the created workflow, and then select **Create**.
