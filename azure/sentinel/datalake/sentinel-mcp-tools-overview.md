---
source: https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-tools-overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "E5DE762EABN6N0Uzhll2DMdK2nM="
last_modified: Sat, 05 Dec 2026 09:20:06 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-tools-overview
sha256: 8d4aa0664a8756f5788f4a463971763fd65429dee59c4300416fc7b40d4edb91
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# What is Microsoft Sentinel MCP server's tool collection? - Microsoft Security

Microsoft Sentinel’s Model Context Protocol (MCP) Server collections are logical groupings of related security-focused MCP tools that you can use in any [compatible client](sentinel-mcp-get-started#add-microsoft-sentinels-collection-of-mcp-tools) to:

- Search for relevant tables
- Retrieve data
- Analyze entities
- Create Security Copilot agents
- Triage incidents
- Hunt for threats

Our collections are scenario-focused and have security-optimized descriptions that help AI models pick the right tools and deliver those outcomes. For example, you can use the following sample prompts to get the appropriate tool:

- Find the top three users that are at risk and explain why they're at risk.
- Find sign-in failures in the last 24 hours and give me a brief summary of key findings.
- Identify devices that showed an outstanding number of outgoing network connections.
- Help me understand if the user &lt;user object ID&gt; is compromised.
- Investigate users with a password spray alert in the last seven days and tell me if any of them are compromised.
- Find all the URL IOCs from &lt;threat analytics report&gt; and analyze them to tell me everything Microsoft knows about them.

## Available collections

The following table lists the available collections you can use:

| Collection | Description | Server URL |
| --- | --- | --- |
| [Data exploration](sentinel-mcp-data-exploration-tool) | Explore security data in Microsoft Sentinel data lake by searching for relevant tables, querying the lake, and analyzing entities | `https://sentinel.microsoft.com/mcp/data-exploration` |
| [Security Copilot agent creation](sentinel-mcp-agent-creation-tool) | Create Microsoft Security Copilot agents for complex workflows | `https://sentinel.microsoft.com/mcp/security-copilot-agent-creation` |
| [Triage](sentinel-mcp-triage-tool) | Triage incidents rapidly and hunt over your own data easily | `https://sentinel.microsoft.com/mcp/triage` |

## Create your own custom MCP tool

You can enable agents to retrieve and reason over knowledge from your library of saved Kusto Query Language (KQL) queries in [advanced hunting](/en-us/defender-xdr/advanced-hunting-microsoft-defender?toc=%2Fazure%2Fsentinel%2FTOC.json&amp;bc=%2Fazure%2Fsentinel%2Fbreadcrumb%2Ftoc.json) by using custom MCP tools. Creating your own Sentinel MCP tools lets you have granular control over the data accessible to your security agents and create deterministic agentic workflows.

For more information, see [Create and use custom Microsoft Sentinel MCP tools](sentinel-mcp-create-custom-tool).
