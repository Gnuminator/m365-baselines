---
source: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-add-other-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "p4sJtxQKyHMlWbelOtE/uhKnFCI="
last_modified: Fri, 04 Dec 2026 02:38:07 GMT
learn_updated_at: 2026-11-13T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-add-other-agents
sha256: 4f0a1ff8bfdfc76fd186c493a3f5b0e9d61368ff90b7f1f05fd354ea945e2356
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connected agents overview (Microsoft Copilot) - Microsoft Copilot Studio

Connected agents are agents your primary agent can invoke during a conversation. When a user's request falls within a connected agent’s domain, the orchestration runtime can route the request to that agent. This approach lets you build modular solutions where each agent handles a specific domain or task.

Note

The harness used to build this agent uses usage-based billing. Using, building, testing, and evaluating agents might consume Copilot Credits. Learn more in [Overview of usage-based billing](billing-credit-overview).

In the new agent experience, you can connect other agents built in Copilot Studio, agents hosted in [Microsoft Foundry](/en-us/azure/ai-foundry/agents/overview), remote agents available over the [Agent2Agent (A2A) protocol](https://a2a-protocol.org/), and agents built with the [Microsoft 365 Agents SDK](/en-us/microsoft-365/agents-sdk/agents-sdk-overview). You add every connected agent from the same **Add a connected agent** dialog on the **Build** tab.

- To connect another published Copilot Studio agent, see [Add a Copilot Studio agent as a connected agent](add-agent-connected).
- To connect an existing Microsoft Foundry agent, see [Add a Foundry agent as a connected agent](add-agent-foundry).
- To connect a remote agent over the A2A protocol, see [Add an A2A agent as a connected agent](add-agent-to-agent).
- To connect an agent built with the Microsoft 365 Agents SDK, see [Add a Microsoft 365 Agents SDK agent as a connected agent](add-agent-m-365-sdk).

## Why use connected agents?

Connected agents are useful when you have multiple agents, each specialized in a different area, and you want a single front-door agent that routes users to the right specialist. Connected agents provide:

- **Specialization**: Each agent focuses on a specific domain, making it easier to build and maintain.
- **Reusability**: A specialized agent can be connected to multiple primary agents.
- **Separation of concerns**: Different teams can own and manage different agents independently.
- **Scalability**: Add new capabilities by connecting new agents rather than expanding a single agent's instructions.
- **Independent publishing and application lifecycle management (ALM)**: Publish, maintain, and make a connected agent available on its own channels, in addition to using it from other agents.
- **Dedicated settings**: Give a connected agent its own configuration, such as which model it uses, independent of the primary agent's settings.

## How connected agents work

- The primary agent's orchestration runtime evaluates each user message.
- If the request aligns with a connected agent's domain, the primary agent delegates the request.
- The connected agent runs in its own orchestration context, with its own configuration.
- The primary agent sends the relevant conversation history and user message to the connected agent.
- The connected agent processes the request and returns a response to the primary agent.
- The primary agent presents the response to the user.

Note

- When you delegate work to a connected agent, the orchestrating model creates the task description and can rephrase or expand the user's request. Don't design connected-agent workflows that depend on the original prompt being forwarded verbatim.
- Connected-agent handoffs are subject to a messaging payload limit, so an oversized file handoff might not reach the primary agent. Return compact structured data when possible, and create or process the file in the primary agent.

## Limitations

Connected-agent delegation only supports one level. A connected agent can't invoke another connected agent.

## Related information

- [Add a Copilot Studio agent as a connected agent](add-agent-connected)
- [Add a Foundry agent as a connected agent](add-agent-foundry)
- [Add an A2A agent as a connected agent](add-agent-to-agent)
- [Add a Microsoft 365 Agents SDK agent as a connected agent](add-agent-m-365-sdk)
- [Add a connected agent (Customer Conversation)](add-agent-connected-customer-conversation)
- [Manage connected agents in an agent (Microsoft Copilot)](manage-connected-agents)
- [Manage connected agents (Customer Conversation)](manage-connected-agents-customer-conversation)
- [Sub-agents overview (Customer Conversation)](sub-agents-overview-customer-conversation)
- [About agents powered by the Microsoft Copilot harness](overview)
- [About agents powered by the Customer Conversation harness](overview-customer-conversation)
- [Share your agent with others](authoring-share-agent)
