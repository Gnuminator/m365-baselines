---
source: https://learn.microsoft.com/microsoft-agent-365/add-mcp-tools-developer-experiences
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QDmKFbgHUlIYwcXtNHt2bX0Gqik="
last_modified: Fri, 04 Dec 2026 02:59:06 GMT
learn_updated_at: 2026-10-23T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/add-mcp-tools-developer-experiences
sha256: 084211cb999dc8ed4b05df9d2be4817a772417289fcc6f606aa4a97c9561cc0d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use developer experiences to manage MCP servers

Microsoft Agent 365 provides developer infrastructure for discovering, configuring, testing, and governing Model Context Protocol (MCP) servers. Use these experiences to add Microsoft-hosted MCP servers to a custom agent, build a scenario-focused server, register an existing remote server for governance, or connect a server to a developer client.

For an introduction to the available MCP server options, see [Understand MCP server options in Agent 365](tooling-servers-overview).

## Choose a developer experience

| Goal | Developer experience |
| --- | --- |
| Add Microsoft-hosted MCP servers to an agent that you own and run | Use the Agent 365 SDK and CLI to discover servers, generate a tooling manifest, configure permissions, and integrate tools with the agent's orchestrator. |
| Evaluate an MCP server before onboarding or publishing it | Use the Agent 365 CLI to inspect the server's tool schemas and generate a quality report. |
| Build a scenario-focused MCP server from connectors, Microsoft Graph APIs, Dataverse custom APIs, or REST APIs | Use the Microsoft MCP management MCP server. |
| Register an existing remote MCP server for centralized governance | Use the Agent 365 CLI to submit the server, and then have an administrator review it in the Microsoft 365 admin center. |
| Connect an MCP server directly to a developer client or agent platform | Use the client's built-in MCP support and the setup guidance for that client. |

## Add MCP servers to a custom agent

The Agent 365 Tooling module and CLI provide the configuration and runtime integration for custom agents. The standard workflow is:

1. Discover and select Microsoft-hosted MCP servers with the Agent 365 CLI.
2. Generate the `ToolingManifest.json` file that describes the selected servers.
3. Apply the required permissions to the agent blueprint.
4. Load the manifest and register the tools with the agent's orchestrator by using the Agent 365 SDK.
5. Test tool invocations and review tracing data before deployment.

Authentication can use an agent identity or On-Behalf-Of (OBO) delegated user permissions, depending on the agent and server. For implementation guidance, see:

- [Add and manage tools](developer/tooling).
- [Agent 365 identity permissions and runtime flow](developer/identity#permissions-and-runtime-flow).
- [Agent 365 Samples](https://github.com/microsoft/Agent365-Samples).

## Evaluate an MCP server

Use the Agent 365 CLI to evaluate a local or remote MCP server before you onboard or publish it. The `a365 develop-mcp evaluate` command discovers the server's tools, runs deterministic and AI-scored checks against their schemas, and generates an HTML report with prioritized improvements.

For command options and examples, see [`develop-mcp evaluate`](developer/reference/cli/develop-mcp#develop-mcp-evaluate). For the broader review workflow, see [Evaluate MCP servers](admin/manage-byo-mcp-server#evaluate-mcp-servers).

## Build a scenario-focused MCP server

The Microsoft MCP management MCP server is an API-first build surface for creating and managing custom MCP servers. Its tools support operations such as creating a server, adding connector-backed or API-backed tools, updating tool definitions, publishing the server, and deleting it.

Use this experience when you want to compose a focused set of tools from:

- Power Platform connectors.
- Microsoft Graph APIs.
- Dataverse custom APIs.
- REST APIs.

For the server endpoint, permissions, and complete tool reference, see [Microsoft MCP management MCP server reference](/en-us/microsoft-copilot-studio/mcp-management).

## Register a bring-your-own MCP server

Register an existing remote MCP server with the Agent 365 CLI when the server must be available through the Agent 365 control plane. Registration creates a request that an administrator reviews in the Microsoft 365 admin center. After approval and Microsoft Entra consent, supported clients can use the server through the Agent 365 Tooling Gateway, and security teams can monitor invocations in Microsoft Defender.

If agent identities for a blueprint are missing the BYO MCP server's `Tools.ListInvoke.All` permission, a Global Administrator can identify and grant access with `a365 develop-mcp grant-agents-access`. For command options and permission behavior, see [`develop-mcp grant-agents-access`](developer/reference/cli/develop-mcp#develop-mcp-grant-agents-access).

For registration commands, authentication options, approval steps, and currently supported clients, see [Bring your own (BYO) MCP server in Microsoft 365 admin center](admin/manage-byo-mcp-server).

## Connect MCP servers to developer clients

Many agent platforms and coding clients include native MCP support. Follow the documentation for the server and client instead of duplicating its authentication and configuration in your application:

- [Connect agents to MCP servers in Microsoft Foundry](/en-us/azure/foundry/agents/how-to/tools/model-context-protocol).
- [Connect an existing MCP server to a Copilot Studio agent](/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent).
- [Connect GitHub Copilot CLI to Work IQ MCP](/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/quickstart/github-copilot-cli).
- [Add and manage MCP servers in Visual Studio Code](https://code.visualstudio.com/docs/agent-customization/mcp-servers).

The server's authentication model, permissions, licensing, and supported tools still apply when you use a client with built-in MCP support. To publish a server for broader customer use, see [Microsoft MCP server certification (preview)](/en-us/microsoft-copilot-studio/mcp-certification).
