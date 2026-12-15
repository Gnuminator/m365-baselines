---
source: https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-agent-creation-tool
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "XNvTqJLaNYSz479u6u4DBS9Q2GY="
last_modified: Sat, 05 Dec 2026 09:20:05 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-agent-creation-tool
sha256: 99562dee0afe71fa13624bfa143801fa2c4ce492c7063d462153e059450a902e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent Creation Tool Collection in Microsoft Sentinel MCP Server - Microsoft Security

The agent creation tool collection in the Microsoft Sentinel Model Context Protocol (MCP) server lets you create effective Microsoft Security Copilot agents. This article explains how to add the tool collection to your code editor and describes each tool and its parameters. Before you start, make sure you meet the prerequisites.

## Prerequisites

To access the agent creation tool collection, you must have the following prerequisites:

- [Microsoft Security Copilot](/en-us/copilot/security/microsoft-security-copilot)
- Any of the supported AI-powered code editors and agent-building platforms:
    - [Visual Studio Code](sentinel-mcp-use-tool-visual-studio-code)

## Add the agent creation collection

The Microsoft Sentinel unified MCP server exposes Sentinel tool collections, including the agent creation collection, to supported code editors and agent-building platforms. To get started, set up the unified MCP server. Follow the steps in [Get started with Microsoft Sentinel MCP server](sentinel-mcp-get-started#add-microsoft-sentinels-collection-of-mcp-tools) for your code editor or agent-building platform.

When you configure your code editor's MCP settings, use the following endpoint URL for the Security Copilot agent creation tool collection. Enter this URL as the MCP server endpoint to connect your editor to the agent creation tools:

```text
https://sentinel.microsoft.com/mcp/security-copilot-agent-creation
```

After adding the agent creation tool collection, you can use the following sample prompt to create complex, agentic workflows in Security Copilot:

- Create an agent that generates a comprehensive post-incident report from Microsoft Defender, Microsoft Purview, and Microsoft Sentinel incidents; aggregates incident summaries, detailed insights, entities, and alerts; and provides actionable remediation steps.

## Tools in the agent creation collection

The following tools help you search for capabilities, create, compose, evaluate, and deploy Security Copilot agents.

### Search for tools (`search_for_tools`)

This tool finds relevant tools, including skills, agents and MCP tools, in Security Copilot that can be used to fulfill the intent.

| Parameters | Required? | Description |
| --- | --- | --- |
| `userQuery` | Yes | The query or problem statement to find relevant tools for (for example, "Defender incident details"). |

### Start agent creation (`start_agent_creation`)

This tool creates a new Security Copilot session to start building a new agent.

| Parameters | Required? | Description |
| --- | --- | --- |
| `userQuery` | Yes | The problem statement for the agent. |

### Compose agent (`compose_agent`)

This tool iterates on composing the Security Copilot agent definition in YAML (a structured text format used for configuration).

| Parameters | Required? | Description |
| --- | --- | --- |
| `sessionID` | Yes | Security Copilot session identifier created by the `start_agent_creation` tool. This shouldn't be the session identifier created by `search_for_tools`. |
| `userQuery` | Yes | User input for the tool to process. This could be confirmations, clarifications, or additional information. |
| `existingDefinition` | No | Optional existing agent definition YAML for the tool to edit. This could be generated from this tool's previous runs or provided by adding a YAML file to the context. |

### Get evaluation (`get_evaluation`)

This tool is called after running the `search_for_tools`, `start_agent_creation`, and `compose_agent` tools to retrieve the result.

| Parameters | Required? | Description |
| --- | --- | --- |
| `sessionID` | Yes | Session identifier of the evaluation |
| `promptID` | Yes | Prompt identifier of the evaluation |
| `evaluationID` | Yes | The identifier of the evaluation |

### Deploy agent (`deploy_agent`)

This tool uploads the agent to the Security Copilot user or workspace scope.

| Parameters | Required? | Description |
| --- | --- | --- |
| `agentDefinition` | Yes | Agent definition in YAML format. This could be generated from the `compose_agent` tool or provided by adding a YAML file to the context. |
| `scope` | Yes | Scope to upload the agent to. This can be `User` or `Workspace` only. |
| `agentSkillsetName` | Yes | Agent skill set name. This must exactly match the `Name` value under **Descriptor** in the agent definition YAML. |
