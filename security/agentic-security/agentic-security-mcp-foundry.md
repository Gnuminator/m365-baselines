---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-mcp-foundry
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cYgfJ7mpqnnKQUFczaQBcnU+kzk="
last_modified: Fri, 04 Dec 2026 04:03:12 GMT
learn_updated_at: 2026-11-19T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-mcp-foundry
sha256: c31fb952d9baf8857765831d235035987a771ff990e732c060b420974200fd31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Perception MCP in Microsoft Foundry

This article shows you how to add the Microsoft Perception MCP to an agent in Microsoft Foundry. Review the prerequisites before you begin.

## Prerequisites

Meet the [Perception MCP prerequisites](agentic-security-mcp#prerequisites), including organization onboarding, permissions, and the Security reader role.

### Before you begin: access and permissions

Arrange the access below before setup. Different people can perform these tasks; one account does not need every role.

| Role | Purpose |
| --- | --- |
| Application Developer (Microsoft Entra ID) | Register the OAuth app when tenant policy restricts app registration. Not needed if your account can already register apps. |
| Application Administrator or Cloud Application Administrator (Microsoft Entra ID) | Manage the OAuth app's API permissions, client secret and redirect URI; approve delegated consent when required and permitted. For app configuration alone, ownership of this specific app can be sufficient instead. |
| Foundry Project Manager | Create and manage the MCP authentication connection on the target project. |
| Foundry User | Configure and test the agent and its MCP tool on the target project. |
| Foundry Agent Consumer | Invoke the finished agent without development access; assign at the specific agent scope where supported, or the project scope. |

Use an existing Foundry project and model deployment. If these must be created, involve an administrator with resource-creation and role-assignment permissions. Use the narrowest practical scopes; do not grant broad Owner access solely to configure this MCP connection.

### How authorization works

OAuth Identity Passthrough uses delegated access for the signed-in user; it does not elevate that user. The app needs the delegated API grant and consent, the user needs Perception and relevant workload access plus permission to invoke the Foundry agent, and each Perception agent identity needs its own downstream permissions. These authorization layers are separate.

## Add a Microsoft Perception tool

To add the Microsoft Perception MCP to your agent, follow these steps:

1. Go to Microsoft Foundry's agent builder, and select **Build** &gt; **Agent**.

    [![Screenshot of Microsoft Foundry with Create agent highlighted in the Start building menu.](media/agentic-security-mcp/foundry-create-agent.png)](media/agentic-security-mcp/foundry-create-agent.png#lightbox)
2. Enter a name for your agent.

    ![Screenshot of the Microsoft Foundry Create an agent dialog with the Agent name field populated.](media/agentic-security-mcp/foundry-agent-name.png)
3. On the **Tools** panel, select **Add a new tool**.

    [![Screenshot of the Microsoft Foundry agent playground with Add tools highlighted in the Tools panel's Add menu.](media/agentic-security-mcp/foundry-add-tools.png)](media/agentic-security-mcp/foundry-add-tools.png#lightbox)
4. In the **Select a tool** window, search for `Perception` and select the Microsoft Perception MCP.

![Screenshot of the Microsoft Foundry tool catalog showing Microsoft Perception in the search results.](media/agentic-security-mcp/foundry-select-perception-tool.png)

1. Select **Connect**.

After you connect the MCP, start prompting your agent to use the Perception tools.
