---
source: https://learn.microsoft.com/copilot/security/developer/tools-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nA5PP7rIUt+hNWjSZ5Reosa1wIs="
last_modified: Sat, 05 Dec 2026 12:47:42 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/tools-overview
sha256: da0cb03b8eb8427d456619b56cbf077a8597c1ec03c606e081a0f78e89fdd165
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tools Overview

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

Agents have the capability to take actions and automate workflows. They take actions by using tools. A tool is a function given to the LLM to meet an objective. The right tools help agents to accomplish tasks for their specific use case. Agents handle the entire tool execution process in the background.

Tools enable LLMs to interact with external systems, such as querying databases, calling APIs, or performing computations. Each tool is uniquely identified by a name and includes metadata describing its schema.

This article explains the types of tools developers can create or integrate using the agent builder.

## Action tools

Developers can author their own tools using the **Create tool** feature or integrate with the existing tools from the extensive tool catalog.

Security Copilot provides different action tools for integration:

- **API**: Make a REST request to an external API using the OpenAPI specification to return a response.
- **GPT**: Write a Generative-AI prompt to use LLM capabilities to reason over natural language or data.
- **KQL**: Query a Kusto database with custom, parameterized Kusto Query Language (KQL) queries to return data.
- **Model Context Protocol (MCP)**: Allows an MCP server to expose tools that is invoked by an MCP client.

You can use the GPT and KQL tools to build agents in the standalone experience. To add Microsoft Sentinel's collection of MCP tools, see [Steps to create a custom agent](create-agent-dev#add-an-existing-tool-to-your-agent).

To build custom plugins using API and MCP:

- API, see [API](../plugin-api)
- MCP, see [MCP](../plugin-mcp)
