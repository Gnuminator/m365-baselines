---
source: https://learn.microsoft.com/entra/agent-id/manage-agents-without-identity
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wADfNkYf16KPuwZOIpSZhSv9vTY="
last_modified: Tue, 08 Dec 2026 18:19:17 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/agent-id/manage-agents-without-identity
sha256: dd8d29656537a8031f7f75b2910e331e7b57019724412a9da15b08111d697319
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage agents with no agent identities

As an admin, you want to have a 360-degree view of your agents for both security and operational efficiency. Some agents will be represented in Microsoft Entra with an agent identity blueprint principal and agent identities, or as a service principal. It isn't uncommon to also have agents that are registered in the agent registry but don't have an associated Microsoft Entra agent identity. These agents are referred to as registry-only agents. They might be in the process of being onboarded or they may have registered in the registry without needing to use Microsoft Entra Agent ID as the agent's identity provider.

## Registry information

For current information about the agent registry and its convergence under Microsoft Agent 365, see [Agent Registry convergence with Microsoft Agent 365](agent-registry-convergence).

## Navigate to your agent without an agent identity

To get to your agent without an agent identity's page, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. In the left-hand navigation pane, select **Entra ID** &gt; **Agents** &gt; **Agent registry (Preview)**.
3. To view the agent card details of a specific agent, select the **View more** link. It reveals the agent's card details that include:

    - **Name**: The name of the agent.
    - **Registry ID**: The unique identifier for the agent in the registry.
    - **Platform**: The platform that created the agent.
    - **Skills**: The capabilities or functionalities of the agent.
    - **Logo**: The logo of the agent.
