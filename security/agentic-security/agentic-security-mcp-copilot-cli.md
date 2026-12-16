---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-mcp-copilot-cli
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "HuhnpPcnkRjy9Zey/g98uyW9qAo="
last_modified: Fri, 04 Dec 2026 04:03:11 GMT
learn_updated_at: 2026-11-19T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-mcp-copilot-cli
sha256: d9e57f402363b0a4e9e622d5173116faaa93960aac904a55929e7167ef8b87ee
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Perception MCP in GitHub Copilot CLI

This article shows you how to add Microsoft Perception MCP tools in GitHub Copilot CLI and verify the connection. Review the prerequisites before you begin.

## Prerequisites

Meet the [Perception MCP prerequisites](agentic-security-mcp#prerequisites), including organization onboarding, permissions, and the Security reader role.

## Add Microsoft Perception tools

The GitHub Copilot CLI supports MCP servers through the /mcp command family. To add Microsoft Perception tools in GitHub Copilot CLI, follow these steps:

1. Open your terminal.
2. Start the GitHub Copilot CLI in interactive mode:

    ```bash
    copilot
    ```
3. In the interactive session, run the following command to open the MCP server configuration form:

    ```bash
    /mcp add
    ```
4. Fill in the configuration fields with the following values:

    | Field | Value |
    | --- | --- |
    | Server Name | perception-mcp |
    | Server Type | HTTP |
    | URL | https://perception.microsoft.com/mcp |
    | HTTPS Headers | Leave empty |
    | Tools | `*` |
5. Press Ctrl+S (or Cmd+S on macOS) to save the server configuration.
6. Verify the MCP connection

    ```text
    /mcp
    ```

When you're finished, press Esc to close the server configuration.
