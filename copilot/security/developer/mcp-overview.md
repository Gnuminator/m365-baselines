---
source: https://learn.microsoft.com/copilot/security/developer/mcp-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mLNKoXxtwnuaz9bSZEWZQSdljJw="
last_modified: Sat, 05 Dec 2026 02:48:22 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/mcp-overview
sha256: f94d0dd323de5be52d8ef3aac7bf20771c88a4bc66b67f85d1ad91cfcb7e5fc7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security Copilot Model Context Protocol

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Important

Creating an agent using natural language (NL2Agent) is in Private Preview, but globally available.

Model Context Protocol (MCP) is an open protocol that enables seamless integration between LLM applications and external data sources and tools. MCP tools are used to provide AI applications with data and capabilities to accomplish tasks.

The collection of Security Copilot agent creation MCP tools that are part of the [Microsoft Sentinel MCP server](/en-us/azure/sentinel/datalake/sentinel-mcp-overview) interface enables you to create agents using natural language to describe its intent. These agents can be built directly within the developer environments that host an MCP client such as GitHub Copilot in Visual Studio Code. The tools provide the knowledge, data, and actions needed to build Security Copilot agents.

Developers can quickly begin building agents by prompting the MCP tools with a simple natural language request, such as "Build me an agent that can triage and respond to compromised accounts." The MCP tools generate an agent YAML file and support iterative development through conversational input with the AI assistant, and finally deploy the agent to Security Copilot.

The following sections help users understand how to use MCP tool collections to create Security Copilot agents.

## Tools

The MCP tools support the following capabilities:

- Understand your intent to discover relevant tools (skills) within Security Copilot.
- Autogenerate an agent YAML file, which can be further customized.
- Deploy the agent to Security Copilot at user scope or workspace scope.

You can test the agent in Security Copilot standalone. To test agents built via the MCP tools, follow the steps outlined in [Test agent](mcp-quickstart).

For the detailed MCP tool collection, see [Tool list](mcp-tools-list).
