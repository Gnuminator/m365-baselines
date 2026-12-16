---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-mcp-connectors
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PeSmGVkv0WUTNAwe8M8cnliOfeU="
last_modified: Fri, 04 Dec 2026 03:13:07 GMT
learn_updated_at: 2026-11-19T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-mcp-connectors
sha256: 55723fc23aa156d3c869e0b434f3b5d34ce872ce5829c5fd8d017d83ccdb0a96
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Perception MCP: ChatGPT or Claude

This article shows you how to enable and use a custom Microsoft Perception Model Context Protocol (MCP) connector in ChatGPT by OpenAI or Claude by Anthropic. Security operations center (SOC) analysts can use the connector to run security tasks from either platform. Before you begin, make sure you meet the prerequisites, including organization onboarding, permissions, and a supported subscription.

## Prerequisites

- Meet the [Perception MCP prerequisites](agentic-security-mcp#prerequisites), including organization onboarding and permissions.
- A ChatGPT or Claude plan that supports custom remote MCP connections and the tools you want to use.
- Permission to add a custom connector to your account or workspace. For an organization-managed account, have an authorized administrator add the connector if you don't have permission.
- A Microsoft Entra application, which represents ChatGPT or Claude as a client. To register an application, see Add a Microsoft Entra application.
- Permission to register and manage the Microsoft Entra application and, if required, grant administrator consent to its API permissions.

Important

Use roles with the fewest permissions to help improve security for your organization. Global Administrator is a highly privileged role. Limit its use to emergency scenarios when you can't use an existing role.

## Add a Microsoft Entra application

To register ChatGPT or Claude as a client, follow these steps. You'll add the platform's redirect URI when you configure the connector.

1. Open your tenant's [Microsoft Entra admin center](https://entra.microsoft.com), go to **Entra ID &gt; App registrations**, and then select **New registration**.
2. On **Register an application**, enter a friendly, user-facing **Name** for the app.
3. Under **Supported account types**, select the account types for your organization, and then select **Register**.
4. Go to **Manage &gt; API permissions**, and then select **Add a permission**.
5. On the **APIs my organization uses** tab, search for and select **Security Copilot API**.
6. Choose **Delegated permissions**, expand **Perception**, and select **Perception.Manage.All**, **Perception.Operate.All**, and **Perception.Read.All**.
7. Select **Add permissions** to save the selected permissions.
8. If the permissions or your tenant's consent policy require administrator consent, have an authorized administrator select **Grant admin consent**. Confirm that consent is granted under **Status**.
9. Go to **Manage &gt; Certificates & secrets &gt; Client secrets**, and then select **New client secret**.
10. Add a **Description** for your client secret, set an expiration date, and select **Add**.

    Important

    The client secret **Value** is shown only once and disappears after you leave the page. Keep this browser tab open on **Certificates & secrets** so you can copy the **Value** (not the **Secret ID**) directly into the connector form in the next section.

## Create and use a custom Microsoft Perception MCP connector

To create and use a custom Microsoft Perception MCP connector, follow the instructions for your platform.

# [ChatGPT](#tab/chatgpt)
Use the following steps to create and use the Microsoft Perception MCP connector in ChatGPT. ChatGPT adds the custom MCP server as a plugin.

Note

Complete the connector setup in the ChatGPT web version.

#### Create the connector

To add the Microsoft Perception MCP server in ChatGPT:

1. In a separate browser tab, open ChatGPT, open **Plugins**, and choose the option to add a custom MCP server.
2. Enter a name for the connector, such as Microsoft Perception MCP, and the server URL `https://perception.microsoft.com/mcp`.
3. Under OAuth authentication, copy the client secret **Value** from your open Microsoft Entra **Certificates & secrets** tab and paste it into ChatGPT. Then, in your Microsoft Entra tab, go to **Overview**, copy the **Application (client) ID**, and paste it into ChatGPT.
4. Before creating the plugin, copy the callback (redirect) URI displayed for the connection in ChatGPT.
5. In the Microsoft Entra admin center, open the registered app's **Authentication** settings. Add the URI you copied from ChatGPT as a **Web** redirect URI and save the configuration.
6. Return to ChatGPT, review the requested permissions and warnings, and then create the plugin.
7. Review the available tools and install the plugin.

#### Attach and use the connector

To use the connector in a conversation:

1. Start a new chat in ChatGPT and select the Microsoft Perception MCP plugin, or the name you entered when you created it.
2. Enter the security task you want to run.
3. When prompted, sign in with your Microsoft Entra credentials and complete the OAuth consent flow.
4. Review any tool approval requests before allowing the operation.

ChatGPT can then call the enabled Microsoft Perception tools on your behalf, subject to your plan, workspace, and tool permissions.

# [Claude](#tab/claude)
Use the following steps to create and use the Microsoft Perception MCP connector in Claude.

On Team and Enterprise plans, an authorized organization owner or member adds the connector for the organization. Members then connect individually with their Microsoft Entra credentials.

#### Create the connector

To add the Microsoft Perception MCP server in Claude:

1. In a separate browser tab, open Claude and go to **Customize &gt; Connectors** for an individual account, or **Organization settings &gt; Connectors** to add the connector for your organization.
2. Choose the option to add a custom remote MCP connector.
3. Enter a name for the connector, such as Microsoft Perception MCP, and the server URL `https://perception.microsoft.com/mcp`.
4. Configure OAuth authentication to use your own registered client. Copy the client secret **Value** from your open Microsoft Entra **Certificates & secrets** tab and paste it into Claude. Then, in your Microsoft Entra tab, go to **Overview**, copy the **Application (client) ID**, and paste it into Claude.
5. Before saving the connector in Claude, open the registered app's **Authentication** settings in the Microsoft Entra admin center. Add `https://claude.ai/api/mcp/auth_callback` as a **Web** redirect URI and save the configuration.
6. Return to Claude, review the requested permissions and warnings, and then save the connector.
7. Connect to the connector. When prompted, sign in with your Microsoft Entra credentials and complete the OAuth consent flow.

On Team and Enterprise plans, members open Claude, go to **Customize &gt; Connectors**, and connect with their own accounts.

#### Attach and use the connector

To choose which tools Claude can use and enable the connector for a conversation:

1. In Claude, open the Microsoft Perception MCP connector's settings and disable any tools you don't want Claude to use.
2. Start a new chat in Claude and enable the connector for that conversation.
3. Enter the security task you want to run.
4. Review any tool approval requests before allowing the operation.

Claude can then call the Microsoft Perception tools you allowed for that conversation on your behalf.

---
