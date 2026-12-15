---
source: https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-get-started
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "yPP8lemRx5dUxfpEC6X2ESRwzPw="
last_modified: Sat, 05 Dec 2026 09:20:06 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-get-started
sha256: 0ee3e7fd56c6b0b0f4fcabb2a087f74d074beee1aca2137e9938384dbb970153
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Get started with Microsoft Sentinel MCP server - Microsoft Security

This article shows you how to set up and use Microsoft Sentinel's Model Context Protocol (MCP) collection of security tools to enable natural language queries against your security data. Sentinel's support for MCP enables security teams to bring AI into their security operations by allowing AI models to access security data in a standard way. For more information on how AI is used within Microsoft Sentinel's unified MCP server, see [Application card: Microsoft Sentinel MCP server](sentinel-mcp-application-card).

Sentinel's [collection](sentinel-mcp-tools-overview) of security tools works with multiple clients and automation platforms. You can use these tools to search for relevant tables and retrieve data, analyze entities, triage incidents, hunt for threats, and other tasks.

## Prerequisites

Most of the tools in the Microsoft Sentinel MCP server require you to be onboarded to the [Microsoft Sentinel data lake](sentinel-lake-onboarding) to use them.

Other tools might also need you to be onboarded to at least one of the following products:

- [Microsoft Sentinel in Microsoft Defender portal](/en-us/azure/sentinel/microsoft-sentinel-onboard)
- [Microsoft Defender XDR or Microsoft Defender for Endpoint](/en-us/defender-xdr/isoc-overview)
- [Microsoft Security Copilot](/en-us/copilot/security/microsoft-security-copilot)

For more information about a tool collection's specific product prerequisites, see their respective articles.

You also need the **Security reader** role to list and invoke Sentinel's collection of MCP tools. The [triage tool collection](sentinel-mcp-triage-tool) lets you use any tool your existing permissions grant you.

## Add Microsoft Sentinel's collection of MCP tools

For more information on how to add Microsoft Sentinel's collection of MCP tools, see the articles for the following AI-powered code editors and agent-building platforms:

- [Microsoft Security Copilot](sentinel-mcp-use-tool-security-copilot#add-a-microsoft-sentinel-tool-collection)
- [Microsoft Copilot Studio](sentinel-mcp-use-tool-copilot-studio#add-a-microsoft-sentinel-tool-collection)
- [Microsoft Foundry](sentinel-mcp-use-tool-azure-ai-foundry#add-a-microsoft-sentinel-tool-collection)
- [Visual Studio Code](sentinel-mcp-use-tool-visual-studio-code)

## Test your added tools with sample prompts

After adding Microsoft Sentinel's collection of tools, use the following sample prompts to interact with data in your Microsoft Sentinel data lake.

- Find the top three users that are at risk and explain why they're at risk.
- Find sign-in failures in the last 24 hours and give me a brief summary of key findings.
- Identify devices that showed an outstanding number of outgoing network connections.
- Help me understand if the user &lt;user object ID&gt; is compromised.
- Investigate users with a password spray alert in the last seven days and tell me if any of them are compromised.
- Find all the URL IOCs from &lt;threat analytics report&gt; and analyze them to tell me everything Microsoft knows about them.

To understand how agents invoke these tools to answer these prompts, see [How Microsoft Sentinel MCP tools work alongside your agent](sentinel-mcp-data-exploration-tool#how-microsoft-sentinel-mcp-tools-work-alongside-your-agent).

## Turn off Microsoft Sentinel MCP tool access

To turn off your access to Microsoft Sentinel's collection of MCP tools, contact customer support.
