---
source: https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-create-custom-tool
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "az6Prz7BH3DFtNK19N5IndzXFak="
last_modified: Sat, 05 Dec 2026 09:20:05 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-create-custom-tool
sha256: 9d18e4325547e9e87e264e60ca162df8a4cbc864f188a7c654f87eaef0457816
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and use custom Microsoft Sentinel MCP tools - Microsoft Security

Important

This information relates to a prerelease product that may be substantially modified before it's released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

Security agents built with Microsoft Sentinel's collection of Model Context Protocol (MCP) tools can effectively reason over data in Microsoft Sentinel. You can create custom Sentinel MCP tools to have granular control over the data accessible to your security agents and create deterministic agentic workflows.

This article shows how you can enable agents to retrieve and reason over knowledge from your library of saved Kusto Query Language (KQL) queries in [advanced hunting](/en-us/defender-xdr/advanced-hunting-microsoft-defender?toc=%2Fazure%2Fsentinel%2FTOC.json&amp;bc=%2Fazure%2Fsentinel%2Fbreadcrumb%2Ftoc.json) and Sentinel data lake by creating custom MCP tools.

## Prerequisites

To create custom Microsoft Sentinel MCP tools, you need the following prerequisites:

- Microsoft Sentinel data lake and Microsoft Defender licenses
- **Security Operator**, **Security Admin**, or **Global Admin** role to create, update, or delete custom tools
- **Security reader** or **Global reader** role to list and invoke custom tools

## Create custom tools with KQL queries

Use advanced hunting queries in Microsoft Defender portal and KQL queries in Microsoft Sentinel data lake to find and discover security data that you can use in agentic workflows. This approach lets you control the type and amount of information your agents can reason over. When you verify that a query retrieves the data you want your agent to reason with, save it as a custom MCP tool.

To save a KQL query as an MCP tool, follow these steps:

1. In the **Advanced hunting** page in Microsoft Defender, find and discover from your manually authored KQL queries or from your library of saved queries the security data you want to use in your agentic flows, then open it in the query window.
2. Select **Save as tool** from any of the following Defender portal experiences:

    - Context menu of a query

        [![Screenshot of the Save as tool option in the context menu of a KQL query.](media/sentinel-mcp/custom-tool-save-context-menu.png)](media/sentinel-mcp/custom-tool-save-context-menu.png#lightbox)
    - KQL query box menu of a query

        [![Screenshot of the Save as tool option in a KQL query box.](media/sentinel-mcp/custom-tool-save-kql-box.png)](media/sentinel-mcp/custom-tool-save-kql-box.png#lightbox)
3. In the **Save tool** flyout panel that appears, enter the following details:

    - **Name:** A discoverable name for your tool that helps AI models correctly identify and select the tool for specific tasks.
    - **Description:** The description of the tool. For more information, see Best practices for creating tool descriptions.
    - **Collection:** Choose whether you want to add the tool an existing tool collection or create a new one by selecting **Create new collection**.
    - **Default workspace:** The default workspace you want your agent to use as a hint whenever a prompt doesn't specify any workspaces.
    - **Parameters (optional):** The customizable inputs the tool supports. You can convert some of the values in your KQL query into parameters following the `{ParamaterName}` format, then add their **Parameter name** and **Description** so that the agent has a good understanding on how to populate them based on available conversation context.

    [![Screenshot of the MCP custom tool flyout panel in advanced hunting.](media/sentinel-mcp/custom-tool-save-panel.png)](media/sentinel-mcp/custom-tool-save-panel.png#lightbox)

    [![Screenshot of a KQL query with certain values converted into parameters.](media/sentinel-mcp/custom-tool-parameters.png)](media/sentinel-mcp/custom-tool-parameters.png#lightbox)
4. Select **Save**.

### View saved custom MCP tools

To view the custom MCP tools you saved from advanced hunting queries, go to the **Tools** tab in the **Advanced hunting** page.

### Best practices for creating tool descriptions

When saving your custom tool, its name and, more importantly, its description are crucial for identifying and selecting it for specific tasks. The following best practices and considerations can help when describing your tool:

- **Keep it short and action-oriented.** Use one to two sentences that start with a clear verb and resource (for example, "Retrieves audit log data for a specific user"). Avoid jargon or overly technical phrasing.
- **Focus on purpose, not parameters.** Describe what the tool does and its primary use case. Leave parameter details to the schema, not the description.
- **Include workflow hints only if critical.** If a tool requires a prerequisite step (for example, "Call `risky_users_tool` first"), mention it briefly to prevent misuse.
- **Optimize for discoverability and clarity.** Use consistent naming, avoid ambiguous terms, and ensure descriptions help AI models and users quickly select the right tool.

## Use custom tools in custom agents and coding platforms

For more information on how to use your custom tool collection in your security agents, see the articles for the following AI-powered code editors and agent-building platforms:

- [Microsoft Security Copilot](sentinel-mcp-use-tool-security-copilot#add-a-custom-tool-collection)
- [Microsoft Copilot Studio](sentinel-mcp-use-tool-copilot-studio#add-a-custom-tool-collection)
- [Microsoft Foundry](sentinel-mcp-use-tool-azure-ai-foundry#add-a-custom-tool-collection)
- [Visual Studio Code](sentinel-mcp-use-tool-visual-studio-code)
