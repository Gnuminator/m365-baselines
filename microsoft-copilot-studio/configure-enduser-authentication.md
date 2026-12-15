---
source: https://learn.microsoft.com/microsoft-copilot-studio/configure-enduser-authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "R7agVto6Hp4PygJGPEH9Z8k3LLQ="
last_modified: Fri, 04 Dec 2026 02:35:03 GMT
learn_updated_at: 2026-10-15T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-enduser-authentication
sha256: aee7d5158f7bb73505be7befb0e7c56415fcc5d71d23539689fbd8f2ccac8780
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure user authentication for tools - Microsoft Copilot Studio

When you create a [tool](add-tools-custom-agent) for an agent, you can require user authentication or provide a set of credentials for the agent to use on behalf of the user.

- Select **Agent author authentication** if access to the service associated with the tool is implicit, or for low-risk use cases. For example, use this authentication setting to find the phone number for the support team for a given postal code. Another use case could be using a weather API to get the current forecast.
- Select **User authentication** if you must restrict data access to specific groups or individuals in the user community. For example, use this authentication setting if the agent is meant to retrieve data that only the user has access to, or to perform work on their behalf.

## Connect to a service during a conversation

When an agent calls a tool that uses **User authentication**, Copilot Studio checks whether the user has a valid connection to the service. If a valid connection is available, the agent uses it. Otherwise, the agent displays a connection card for the service required by the tool.

To create the connection, the user selects **Connect** and completes any required sign-in or consent steps in a separate window. The connection request is for the service required by the current tool call.

After the connection succeeds, the window closes and the agent retries the tool automatically. If Copilot Studio can't confirm the connection or continue the tool call, the card displays **Connection failed** and **Try again**. The user can select **Try again** to refresh the connection status and retry the tool.

If you host a custom chat canvas for an agent powered by the standard harness, implement the connection popup and continuation handling. Learn more in [Support connection setup in a custom canvas](customize-default-canvas#support-connection-setup-in-a-custom-canvas).

## Data access and permission management

Copilot Studio doesn't store any credentials. Agents prompt users to reconnect when an access token expires or is revoked by the service. Users can also access the connection management page to refresh or revoke permissions.

## Supported channels

The following table lists the [channels](publication-fundamentals-publish-channels) that support user authentication for tools.

| Channel | Supported |
| --- | --- |
| [Azure Bot Service channels](publication-connect-bot-to-azure-bot-service-channels) | Not supported |
| [Custom Website](publication-connect-bot-to-web-channels#add-your-agent-to-your-website) | Supported |
| [Demo Website](publication-connect-bot-to-web-channels) | Not supported |
| [Facebook](publication-add-bot-to-facebook) | Not supported |
| [Microsoft Teams](publication-add-bot-to-microsoft-teams)^1^ | Supported |
| [Mobile App](publication-connect-bot-to-custom-application) | Not supported |
| [Omnichannel for Customer Service](configuration-hand-off-omnichannel)^2^ | Supported |
| [SharePoint](publication-add-bot-to-sharepoint)^1^ | Supported |

^1^ If you also use the Teams channel, follow the instructions in [Configure single sign-on with Microsoft Entra ID for agents in Teams](configure-sso-teams). Otherwise, authentication always fails for users in Teams.

^2^ Only the live chat channel is supported. Learn more in [Configure handoff to Dynamics 365 Customer Service](configuration-hand-off-omnichannel).
