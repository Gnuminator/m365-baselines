---
source: https://learn.microsoft.com/entra/agent-id/integrate-copilot-studio-agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YhJzYzgYPCaTXn4sruWi3ncZzdE="
last_modified: Tue, 08 Dec 2026 09:49:56 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/agent-id/integrate-copilot-studio-agent
sha256: b4e53b3dfcb77b101a5da26f3532c06deb767e97e4d1f8d45ea775d890c1e10d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Entra Agent ID with Copilot Studio - Microsoft Entra Agent ID

Microsoft Copilot Studio automatically creates a Microsoft Entra Agent ID for each new agent. Copilot Studio manages the blueprint, Agent ID, and platform credentials. You don't register the identity or implement token acquisition.

Automatic Agent ID creation is built in for new agents and can't be turned off. Agents created before the integration rollout can continue to use legacy app registrations until they migrate.

## Create the agent

Create an agent by following [Create and delete agents in Copilot Studio](/en-us/microsoft-copilot-studio/authoring-first-bot). Copilot Studio creates the Agent ID as part of the agent lifecycle.

When the first Agent ID is created, Copilot Studio adds the **Microsoft Copilot Studio agent identity blueprint** to the tenant. Copilot Studio manages this shared blueprint and its credentials.

Don't create a separate blueprint or Agent ID for the Copilot Studio agent.

## Find the Agent ID

1. Open the agent in Copilot Studio.
2. Go to **Settings** &gt; **Advanced**.
3. Expand **Metadata**.
4. Copy the GUID under **Entra Agent ID**.
5. Use the GUID to find the Agent ID in the [Microsoft Entra admin center](https://entra.microsoft.com).

For the current lifecycle, metadata, and deletion behavior, see [Manage Entra Agent IDs in Copilot Studio](/en-us/microsoft-copilot-studio/admin-use-entra-agent-identities).

## Review connector permissions

When you publish the agent, Copilot Studio attaches API permissions for its Power Platform connectors to the Agent ID. Review those permissions in Microsoft Entra ID and keep the agent's connectors and data policies aligned with the intended scenario.

Copilot Studio manages the connector runtime and platform credential. Don't add credentials to the Agent ID.

## Handle an existing agent

An older agent might still use an app-registration identity. You can wait for the platform migration or use the self-service migration process.

For current migration options, see [Migrate Copilot Studio agents to Microsoft Entra Agent ID](/en-us/microsoft-copilot-studio/govern-migrate-api-entra-agent-identity). For planning guidance in this documentation, see [Recreate Copilot Studio agents with Microsoft Entra Agent ID](migrate-copilot-studio-agents-to-agent-id).
