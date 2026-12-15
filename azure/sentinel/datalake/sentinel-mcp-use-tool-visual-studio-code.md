---
source: https://learn.microsoft.com/azure/sentinel/datalake/sentinel-mcp-use-tool-visual-studio-code
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "geqODldYUUb4jdo7xBSTtQQTOU0="
last_modified: Sat, 05 Dec 2026 09:20:07 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-mcp-use-tool-visual-studio-code
sha256: 23ef82389c27f7b19dd2923f7a6669dab3cc331c6a6e04872bcff33fcea6c51a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use a Microsoft Sentinel MCP tool in Visual Studio Code - Microsoft Security

This article shows you how to add Microsoft Sentinel's Model Context Protocol (MCP) [collection of security tools](sentinel-mcp-tools-overview#available-collections) or your own custom tools to your AI agents in Visual Studio Code.

For information about how to get started with MCP tools, see the following articles:

- [Get started with Microsoft Sentinel MCP server](sentinel-mcp-get-started)
- [Create and use custom Microsoft Sentinel MCP tools](sentinel-mcp-create-custom-tool)

## Add a Microsoft Sentinel or custom tool collection

To add a Microsoft Sentinel tool collection or your own custom tools in Visual Studio Code, follow these steps:

1. **Add MCP server:**

    1. Press **Ctrl** + **Shift** + **P** then type or choose `MCP: Add Server`.

        [![Screenshot of Visual Studio Code with Add server highlighted.](media/sentinel-mcp/mcp-get-started-add-server.png)](media/sentinel-mcp/mcp-get-started-add-server.png#lightbox)
    2. Choose **HTTP (HTTP or Server-Sent Events)**.

        [![Screenshot of Visual Studio Code with HTTP or Server-Sent Events highlighted.](media/sentinel-mcp/mcp-get-started-http.png)](media/sentinel-mcp/mcp-get-started-http.png#lightbox)
    3. Enter the URL of the MCP server of the tool collection you want to access, which can be from one of the [available Microsoft Sentinel tool collections](sentinel-mcp-tools-overview#available-collections) or your own custom collection, then press **Enter**.
    4. Assign a friendly **Server ID** (for example, `Microsoft Sentinel MCP server`)
    5. Choose whether to make the server available in all Visual Studio Code workspaces or just the current one.
2. **Allow authentication.** When prompted, select **Allow** to authenticate using an account with at least a Security reader role.

    [![Screenshot of a Visual Studio Code dialog box prompting the user to authenticate.](media/sentinel-mcp/mcp-get-started-authenticate.png)](media/sentinel-mcp/mcp-get-started-authenticate.png#lightbox)
3. **Open Visual Studio Code's chat.** Select **View** &gt; **Chat**, select the **Toggle Chat** icon ![](media/sentinel-mcp/mcp-chat-icon.png) beside the search bar, or press **Ctrl** + **Alt** + **I**.
4. **Verify connection.** Set the chat to Agent mode then confirm by selecting the **Configure Tools** icon ![](media/sentinel-mcp/mcp-tools-icon.png) that you see added under the MCP server you added.

    [![Screenshot of a Visual Studio Code Agent menu with the Agent mode and tool icon highlighted.](media/sentinel-mcp/mcp-get-started-04.png)](media/sentinel-mcp/mcp-get-started-04.png#lightbox)
