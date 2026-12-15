---
source: https://learn.microsoft.com/entra/agent-id/integrate-microsoft-foundry-agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "k7l3tLZgwxMkZoA4GG9W/lWEvhU="
last_modified: Tue, 08 Dec 2026 10:53:05 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/agent-id/integrate-microsoft-foundry-agent
sha256: 0ac7f64486eda7977665dd9d89b19104fa27dafaf803218d686a47a907de0352
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Entra Agent ID with Microsoft Foundry - Microsoft Entra Agent ID

Microsoft Foundry has built-in support for Microsoft Entra Agent ID. Foundry creates and manages the agent identity blueprint, Agent ID, and platform credential. You don't add a client secret or implement the Agent ID token exchange.

Use the current Foundry agent object model to opt in to this integration. Agents that use the legacy model continue to use a shared project identity or an Agent Application identity.

## Prerequisites

- A [Microsoft Foundry project](/en-us/azure/foundry/how-to/create-projects).
- Permission to create agents in the project.
- Permission to grant the Agent ID access to each downstream resource.

## Create an agent with Agent ID

Create a new agent by using the current Foundry agent model. A new agent receives:

- A unique agent identity blueprint.
- A unique Agent ID for its default instance.
- A stable agent endpoint.
- A platform-managed federated credential that Foundry uses for token exchange.

Follow [Configure and share your Microsoft Foundry agent](/en-us/azure/foundry/agents/how-to/configure-agent) to create and configure the agent.

If the project contains a legacy agent, create a new agent from the same definition. Foundry doesn't add a unique Agent ID to a legacy agent in place. For the opt-in and migration steps, see [Migrate from Agent Applications to the new Microsoft Foundry agent model](/en-us/azure/foundry/agents/how-to/migrate-agent-applications#migration-paths).

## Verify the agent identity

Retrieve or inspect the agent and confirm that `instance_identity` isn't null. A non-null value identifies an agent created with the current model.

Foundry manages the blueprint credential and runtime token exchange. Don't create another credential for the Foundry-managed blueprint.

For details about the objects that Foundry creates, see [Agent identity concepts in Microsoft Foundry](/en-us/azure/foundry/agents/concepts/agent-identity#how-foundry-provisions-identities).

## Grant access to a resource

New Agent IDs start without resource permissions. Grant access to the Agent ID used by the tool call:

- For an Azure resource, assign the least-privileged Azure role at the narrowest practical scope.
- For a custom API, assign the required application permission or app role.
- For delegated access, configure a supported user-delegation connection and obtain consent.

Use the Agent ID's object ID, not its client ID, when an Azure role assignment requires a principal ID.

For supported tools and authorization models, see [Permissions and access boundaries in Microsoft Foundry](/en-us/azure/foundry/agents/concepts/agent-identity#permissions-and-access-boundaries).
