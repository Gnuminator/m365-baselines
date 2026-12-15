---
source: https://learn.microsoft.com/entra/agent-id/manage-agent-identities-end-user
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h+r8ljV2YzLOmrmDHTLWd100ngs="
last_modified: Tue, 08 Dec 2026 10:26:14 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/agent-id/manage-agent-identities-end-user
sha256: f40c4772fb9bda98ea6861e9bd6b5ec83c69dbda3ca1d618816b54c546257abb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage agents in end user experience

The Manage Agents feature in Microsoft Entra lets you view and control, [agent identities you own or sponsor](agent-owners-sponsors-managers). [Agents identities](what-are-agent-identities) are special identities, such as bots or automated processes, that act on behalf of users or teams. With the manage agents feature, you can easily see which agents you’re responsible for, review their details, and take action to enable, disable, or request access for them.

Note

This article is for agent identity owners and sponsors. The **Manage agents** menu only appears for users who own or sponsor at least one agent identity. For tenant-wide management by administrators, see [Manage agent identities in your organization](manage-agent-identities-admin).

## Manage agents as an agent identity owner or sponsor

1. Sign in to the [My Account end user portal](https://myaccount.microsoft.com/) as either an owner or sponsor of at least one agent identity.
2. If you haven’t opted in to the new homepage yet, select **Use new version** in the banner.

    Note

    If you’re already using the new homepage, the banner still appears with the message "You’re using the new version of the account homepage" and a **Use previous version** button.
3. In the left menu, select **Manage agents**.

    Note

    This menu item will only appear if you're an owner or sponsor of at least one agent identity.
4. Choose either the **Agents you sponsor** or **Agents you own** tab to view your agents. ![Screenshot of the managed agents page in the My Account portal.](media/manage-agent/manage-agents-list.png)
5. Select an agent to view details about it. ![Screenshot of the manage agent view.](media/manage-agent/manage-agent-view.png)

## Enable or disable an agent

1. To disable an agent, select it from the list and choose **Disable agent**. This blocks users from being able to access it and prevents it from being issued tokens. This has the same effect as disabling the agent from the admin center.

    Note

    Sponsors can't re-enable agents. Ask an owner or administrator to re-enable an agent that a sponsor disabled.
2. To re-enable an agent, an owner or administrator selects the disabled agent and chooses **Enable agent**. This allows users to access the agent and allows it to be issued tokens.

## Request an access package on behalf of an agent identity

As the owner or sponsor of an agent identity, you can request an access package for that agent identity by doing the following steps:

1. Sign in to the My Access portal at https://myaccess.microsoft.com.
2. On the My Access Portal page, select **Access packages**.
3. On the Access packages page, locate the access package you want to request for an agent identity to have, and select **Request**.
4. On the Request pane under **Request details**, select **Requesting for Sponsored agent** or **Requesting for Owned agent**.
5. Select the agent identity and then select **Continue**.
