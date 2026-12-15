---
source: https://learn.microsoft.com/microsoftteams/manage-policies-for-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bhPfKEEsM0dPbbOAyihxaGHOS1g="
last_modified: Fri, 04 Dec 2026 08:59:08 GMT
learn_updated_at: 2025-11-18T09:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-policies-for-agents
sha256: c7fd372844a77f3b1a3be7aaba4c5b6160ce7b8d78c86da7050b7079740c6614
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Teams policies for Microsoft Agent 365 agents - Microsoft Teams

Agents created as part of Agent 365 are governed by the same policy framework used for new end users in Microsoft Teams. However, some settings require special attention due to security reasons. When an agent is created from an Agent Blueprint, it receives the default user policies that are automatically applied to new users in the organization.

You can view and update these agents’ policy assignments in Teams Admin Center, using the same experience and controls available for other users. Read more on [Teams settings and policies reference](settings-policies-reference).

## How policies apply to Microsoft Agent 365 agents

- All existing Teams user policies apply to agents.
- Agents inherit the organization’s default policy assignments when they are created.
- You can reassign or customize policy settings for each agent as needed.

To review or update these agents’ policies:

**Navigation:** Teams admin center &gt; Users &gt; Manage users &gt; Policies

[![Screenshot of a list of policies for selected user or agent.](media/policies.png)](media/policies.png#lightbox)

Important

- The policy areas listed here highlight key settings related to agent behavior, with a focus on external collaboration. This list is not exhaustive.
- Carefully review all applicable user policies to ensure agents are configured appropriately for your organization’s security and collaboration requirements.

## Key policy areas to review for Microsoft Agent 365 agents

While agents follow the same policy model as normal end users, some settings require special attention. These settings can affect how agents interact with external participants, schedule meetings, send messages, and access shared content.

### External collaboration

External collaboration settings span several policy areas. They control how agents can communicate or interact outside your organization. These settings are important for data security and help ensure agents stay within the intended collaboration boundaries.

#### External access and guest access

These settings control whether agents can:

- Start chats with external users.
- Join external tenants’ meetings.
- Invite guests or external participants to shared channels.
- Interact with external organizations through Teams chat or channels.

[![Screenshot that shows the External access policies.](media/external-access-policies.png)](media/external-access-policies.png#lightbox)

##### Related articles for external access and guest access

- [Use guest access and external access to collaborate with people outside your organization](communicate-with-users-from-other-organizations)
- [Collaborate with external participants in a shared channel](/en-us/microsoft-365/solutions/collaborate-teams-direct-connect?view=o365-worldwide&amp;preserve-view=true)

#### Meeting policies

Meeting policies can also impact external collaboration. You can control whether:

- Agents can schedule meetings that allow anonymous participants.
- Anonymous or external users can interact with apps in meetings organized by an agent.
- Agents themselves can join meetings hosted by another organization.

[![Screenshot of settings that keep agents secure and within collaboration limits.](media/join-lobby-small.png)](media/join-lobby-small.png#lightbox)

These settings help ensure agents operate securely within intended collaboration boundaries.

#### Related articles for meeting policies

[Meeting policies](settings-policies-reference#meetings)

#### Messaging

Agents may participate in ongoing conversations or channels to support business workflows, review that the allowed messaging capabilities match the agent’s intended role. Messaging policies determine what chat and channel features an agent can use such as:

- Whether an agent can delete sent messages.
- Whether it can start group chats.
- Whether rich media features (for example, Giphy) are available.

[![Screesnhot that shows the messaging policy settings.](media/messaging-tac.png)](media/messaging-tac.png#lightbox)

#### Related articles for messaging policies

[Messaging policies](settings-policies-reference#messaging-policies)
