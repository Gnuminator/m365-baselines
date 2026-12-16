---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-mcp-vs-code
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "koHcrnNXJQ+z78/Blem24wQTFCE="
last_modified: Fri, 04 Dec 2026 04:03:11 GMT
learn_updated_at: 2026-11-19T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-mcp-vs-code
sha256: 5eebf0741fe0d4ad7be48f18a404c620c27f573a5988bc097629c47cd9647d93
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Perception MCP in Visual Studio Code

This article shows you how to add Microsoft Perception MCP tools in Microsoft Visual Studio Code, authenticate, and verify the connection in chat.

## Prerequisites

Meet the [Perception MCP prerequisites](agentic-security-mcp#prerequisites), including organization onboarding and permissions.

## Add Microsoft Perception tools

To add Microsoft Perception tools in Visual Studio Code, follow these steps:

1. Add an MCP server:

    1. Press **Ctrl** + **Shift** + **P**, then type or choose **MCP: Add Server**.

        ![Screenshot of the Visual Studio Code command palette with MCP: Add Server highlighted.](media/agentic-security-mcp/vscode-add-mcp-server.png)
    2. Choose **HTTP (HTTP or Server-Sent Events)**.

        ![Screenshot of the Visual Studio Code MCP server-type picker with HTTP (HTTP or Server-Sent Events) highlighted.](media/agentic-security-mcp/vscode-http-server-type.png)
    3. Enter the Perception MCP server URL, `https://perception.microsoft.com/mcp`, and then press **Enter**.
    4. Assign a friendly server ID (for example, Microsoft Perception MCP server).
    5. Choose whether to make the server available in all Visual Studio Code workspaces or just the current one.
2. Allow authentication. When prompted, select **Allow** to authenticate using an account with required permissions.

    ![Screenshot of the Visual Studio Code prompt to allow the MCP server to authenticate to Microsoft.](media/agentic-security-mcp/vscode-allow-authentication.png)
3. Open Visual Studio Code’s chat. Select **View** &gt; **Chat**, select the **Toggle Chat** icon ![](media/agentic-security-mcp/vscode-toggle-chat.png) beside the search bar, or press Ctrl + Alt + I.
4. Verify connection. Set the chat to Agent mode then confirm by selecting the **Configure Tools** icon ![](media/agentic-security-mcp/vscode-configure-tools.png) that you see under the MCP server you added.

    ![Screenshot of Visual Studio Code chat with the mode menu open and Agent selected.](media/agentic-security-mcp/vscode-verify-connection.png)
