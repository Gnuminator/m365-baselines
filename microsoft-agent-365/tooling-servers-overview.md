---
source: https://learn.microsoft.com/microsoft-agent-365/tooling-servers-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3s26uFXn4fxJSnTSA4nNPIiOhwk="
last_modified: Fri, 04 Dec 2026 02:29:49 GMT
learn_updated_at: 2026-11-19T01:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/tooling-servers-overview
sha256: 699ff8b54b1f573c3c1831d5c63142d58fd628637482045c995aee9d549f7047
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand MCP server options in Agent 365

Microsoft Agent 365 supports MCP servers from different sources. You can surface and govern servers registered with Agent 365 through a common administrative experience. This article helps you understand the main MCP server options that might be available to agents in your organization and where to find the authoritative guidance for managing or connecting them.

The **Tools** registry in the Microsoft 365 admin center is the source of truth for the MCP servers currently available in your tenant. What appears in the registry and in agent-building experiences can vary by tenant, region, rollout status, licensing, administrator approval, and organizational policy.

## Compare MCP server options

| Option | What it provides | Important considerations |
| --- | --- | --- |
| **Work IQ MCP** | A single MCP endpoint with 10 [generic tools](/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/tool-reference). These tools discover supported resource paths and schemas at runtime and work across Microsoft 365 data and agents. | Work IQ is the broader intelligence layer. Work IQ MCP is the MCP server that exposes selected Work IQ capabilities to agents. |
| **Microsoft-hosted MCP servers** | Focused tools for specific business domains or workloads. These servers might appear in the Tools registry and supported agent-building experiences. | Some workload-specific MCP servers (Copilot, Calendar, Mail, SharePoint, OneDrive, Teams, User, and Word) are part of a legacy experience retained for testing and backward compatibility and are separate from Work IQ in Copilot Studio and Work IQ MCP. Don't select them in place of Work IQ when configuring the new Work IQ experience. |
| **Custom and third-party MCP servers** | Tools from an organization or external provider that agents can connect to directly or use after the server is registered with Agent 365. | Registration through the bring-your-own (BYO) process enables centralized review and governance. Availability depends on administrator approval, consent, supported clients, and tenant policy. |

## Compare Work IQ MCP and Work IQ in Copilot Studio

[Work IQ MCP](/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview) is part of the [Work IQ API](/en-us/microsoft-365/copilot/extensibility/work-iq/api-overview). A direct connection to the Work IQ MCP endpoint doesn't use a harness.

[Work IQ in Copilot Studio (Microsoft Copilot)](/en-us/microsoft-copilot-studio/add-work-iq) is available in Microsoft Copilot Studio and is added by default to every new agent that uses the [Microsoft Copilot harness](/en-us/microsoft-copilot-studio/harnesses-overview#microsoft-copilot-harness). When you set up your agent, you have the option to determine which workloads to include in Work IQ. All available workloads, or sources, are selected by default, except for Business Apps, which connects you to Dynamics 365 and Power Apps data. The data you have access to is determined by your permissions and organizational policies configured by admins.

## View and govern MCP servers

Administrators use **Agents** &gt; **Tools** in the Microsoft 365 admin center to view and govern the tools available to their organization. The registry can include Microsoft-hosted and approved custom MCP servers. For supported MCP servers, administrators can also view and control individual tools that the server exposes.

To get started, follow the guidance in these articles:

- [Overview of the Tools page in Microsoft 365 admin center](admin/agent-tools-overview) explains the registry, requests, and supported tool types.
- [Manage plugins, skills, and MCP servers in Microsoft 365 admin center](admin/manage-plugins-skills-mcp-servers) explains availability, approval, blocking, and tool-level controls.
- [Manage Tools Gateway in Microsoft 365 admin center](admin/manage-tools-gateway) explains how registered gateways make MCP servers available through Agent 365.
- [Bring your own (BYO) MCP server in Microsoft 365 admin center](admin/manage-byo-mcp-server) explains evaluation, registration, approval, consent, and monitoring.

## Microsoft-hosted MCP server references

The following reference articles describe Microsoft-hosted workload-specific and infrastructure MCP servers. This list isn't comprehensive. Inclusion in this list doesn't mean that a server is available in every tenant or agent-building experience.

Note

Only use application-specific Microsoft 365 MCP tools (Copilot, Calendar, Mail, SharePoint, OneDrive, Teams, User, and Word) for backward compatibility purposes. Don't use in production environments or new projects. For new projects that require access to Microsoft 365 resources, use Work IQ MCP or Work IQ in Copilot Studio.

- [Copilot (preview)](/en-us/microsoft-copilot-studio/mcp-copilot-tools): Find and retrieve information from Microsoft 365 content when a more specific workload tool isn't available.
- [Calendar (preview)](/en-us/microsoft-copilot-studio/mcp-calendar-tools): Create, retrieve, update, and cancel events, manage invitations, and check availability.
- [Mail (preview)](/en-us/microsoft-copilot-studio/mcp-mail-tools): Create, send, reply to, update, and delete email messages.
- [SharePoint (preview)](/en-us/microsoft-copilot-studio/mcp-sharepoint-tools): Work with sites, lists, document libraries, files, folders, and sharing.
- [OneDrive (preview)](/en-us/microsoft-copilot-studio/mcp-onedrive-tools): Work with files and folders in the signed-in user's OneDrive.
- [Teams (preview)](/en-us/microsoft-copilot-studio/mcp-teams-tools): Work with chats, chat messages, teams, channels, and members.
- [User (preview)](/en-us/microsoft-copilot-studio/mcp-user-tools): Retrieve profiles, managers, and direct reports, and search for users.
- [Word (preview)](/en-us/microsoft-copilot-studio/mcp-word-tools): Create and read Word documents, and work with comments.
- [Windows 365 for Agents](/en-us/microsoft-copilot-studio/mcp-windows-365-agents): Control a cloud PC through desktop interaction, browser automation, command execution, and UI inspection.
- [Fabric IQ Ontology (preview)](/en-us/microsoft-copilot-studio/mcp-fabric-iq-ontology): Discover ontology entities and run natural-language queries over a Fabric ontology. You can learn more in [Consume ontology (preview) as an MCP server](/en-us/fabric/iq/ontology/how-to-use-ontology-mcp-server).
- [Microsoft Dataverse (preview)](/en-us/microsoft-copilot-studio/mcp-dataverse): Discover tables, inspect schemas, query data, and create or update records.
- [Microsoft MCP management MCP server](/en-us/microsoft-copilot-studio/mcp-management): Create, update, publish, and delete custom MCP servers and their tools.

## Choose your next step

Use this list to get started.

| Goal | Start here |
| --- | --- |
| View or govern tools available in your tenant | [Overview of the Tools page in Microsoft 365 admin center](admin/agent-tools-overview) |
| Review, block, or manage an MCP server or its tools | [Manage plugins, skills, and MCP servers in Microsoft 365 admin center](admin/manage-plugins-skills-mcp-servers) |
| Register and govern an organization's remote MCP server | [Bring your own (BYO) MCP server in Microsoft 365 admin center](admin/manage-byo-mcp-server) |
| Add a remote MCP server to a Copilot Studio agent | [Connect your agent to an existing MCP server](/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent) |
| Connect a remote MCP server to a Foundry agent | [Connect agents to MCP servers](/en-us/azure/foundry/agents/how-to/tools/model-context-protocol) |
| Add MCP servers to a custom agent or use developer tooling | [Use developer experiences to manage MCP servers](add-mcp-tools-developer-experiences) |
| Add Work IQ to your agent in Copilot Studio | [Add Work IQ to your agent](/en-us/microsoft-copilot-studio/agents-experience/add-work-iq#add-work-iq-preview-to-your-agent) |
| Connect Foundry to Work IQ | [Connect a Microsoft Foundry project to Work IQ](/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/quickstart/foundry) |
| Connect GitHub Copilot CLI to Work IQ | [Connect GitHub Copilot CLI to Work IQ](/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/quickstart/github-copilot-cli) |
| Browse certified MCP servers reference documentation | [List of all MCP servers](/en-us/connectors/connector-reference/connector-reference-mcpserver-connectors) |
| Submit an MCP server for Microsoft certification | [Microsoft MCP server certification (preview)](/en-us/microsoft-copilot-studio/mcp-certification) |
