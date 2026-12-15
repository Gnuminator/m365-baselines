---
source: https://learn.microsoft.com/microsoft-copilot-studio/authoring-connections
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "h6nwQXL9nyT2yVySVDOCgBkvsJE="
last_modified: Fri, 04 Dec 2026 03:28:51 GMT
learn_updated_at: 2026-11-10T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-connections
sha256: d689d7df098b0936195a78b685e22770f9edfaca1769dcd493039f2dcdfafb1a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create and manage connections - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

Agents use tools and knowledge to perform actions on behalf of users and collect relevant contextual information. Developers often store these tools and knowledge sources in external systems, such as Microsoft Dataverse, Microsoft SharePoint, or other APIs. To access these resources securely, agents need to authenticate to establish *connections* between themselves and the external system. The agent can use either the agent author authentication or the user authentication, depending on the scenario.

In Microsoft Copilot Studio, you use connections to securely access authenticated services for tools and knowledge. You can create connections to various data sources, such as Microsoft Dataverse, Microsoft SharePoint, or external APIs.

## View and manage agent connections

In Copilot Studio, you can view and configure the connections your agent uses on the **Connection Settings** page.

On the **Connection settings** page, you can configure and manage the connections your agent uses. You can view existing connections, create new ones, and edit or disconnect them as needed.

### View connections on the Connection Settings page

1. Go to your agent page in Copilot Studio by selecting **Agents** and then selecting the agent you want to view.

    The agent overview page opens.
2. Select **Settings** to open the agent **Settings** page.
3. Select **Connection Settings**.

You see a list in a table with all the connections associated with your agent. For each connection, you can view:

- Connection name
- Tools and knowledge sources using the connection
- Connection status

![Connection settings page under agent settings](media/authoring-connections/connection-settings.png)

### Connection status definitions

The connection status indicates the current state of the connection. Several possible statuses exist:

- **Connected**: The connection is active, and the agent can use it to access the associated tool or knowledge.
- **Not Connected**: There's no active connection. The agent can't access the associated tool or knowledge. You need to establish a connection.
- **Deactivated**: The connection is deactivated, possibly by an admin, and the agent isn't currently using it.
- **Expired**: The authentication credentials for the connection are expired and no longer valid. You need to reauthenticate the connection for the agent to access the associated tool or knowledge.
- **Stale**: The connection is no longer valid or usable, usually because it was dropped or timed out. You need to review and update or replace the connection for the agent to access the associated tool or knowledge.

### Filter connections

If you have several connections on your agent, filter the list to find the connection you want to work with. Apply different filters to view connections based on their status, such as **Activated**, **Deactivated**, **Connected**, **Not Connected**, **Expired**, or **Stale**.

### Select or create an individual connection

1. Under **Status** for the connection entry in the list, select the hyperlink beside the status to open the **Create or pick a connection** pane.
2. Select **...** to open the **Connection** configuration.
3. Select an existing connection from the list or select **Create new connection** to create a new one.

    If you select **Create new connection**, a connection setup pane opens. As needed, you might be prompted to sign in to the service or provide more information to complete the connection setup.
4. When you're done, select **Submit** to save your changes.

    You configured the connection and associated it with your agent. Your agent can use the connection to access the tools and knowledge.

### Use a connection shared by another maker

To select and use a connection that another maker owns, you must have **Can use + share** permission for the connection. The connection owner can also select and use it.

With a lower permission level, the connection might not appear in the **Create or pick a connection** pane, or the agent might fail when it tries to use the connection. Ask the connection owner to [share the connection](advanced-connectors#share-connection) with **Can use + share** permission.

### View details and configure connection parameters

Under **Manage** for the connection entry in the list, select **See details** to view more detail about the connection.

![View connection details](media/authoring-connections/connection-details.png)

Information appears in two tabs:

- **Details**: Displays the connection name, description, status, and creation details.
- **Connection parameters**: Displays the connection parameters, such as authentication details, API keys, or other required information and lets you configure the details.

### Share connection parameters for On-Behalf-Of (OBO) authentication

For some connections that support single sign-on (SSO), you can set the connection to use On-Behalf-Of (OBO) authentication. In an OBO flow, the user delegates the agent to use the user's connection parameters with the service on the user's behalf. This authentication method is useful when the agent needs to access resources that require user-specific permissions or when actions need to be performed in the context of a user's identity.

#### Enable parameter sharing for On-Behalf-Of (OBO)

Under **Connection parameters** for the connection entry in the list, you can allow the user to authorize sharing specific connection parameters.

1. Under **Connection parameters**, turn on **Allow permission to share parameters**.

    ![Enable parameter sharing](media/authoring-connections/connection-share-parameters.png)
2. Select checkboxes for the parameters you want to allow the user to share.

    The user is prompted to grant permission for these parameters when the agent uses OBO authentication.

#### User experience for On-Behalf-Of (OBO) authentication

When the agent uses On-Behalf-Of (OBO) authentication, the user is prompted to grant permission for the agent to use their connection parameters. The user can choose to allow or deny this permission. If the user allows it, the agent can access resources and perform actions on behalf of the user. The agent connects to the service transparently using the shared connection parameters.

### Repeated connection prompts when using OAuth 2.0 with Microsoft Graph API tools

Note

You can request user consent separately for different authenticated connections used by the agent. Repeated prompts for the same valid connection should be investigated separately.

When you use **OAuth 2.0** authentication, each user must sign in and grant consent. When you share or host the agent, other users didn't consent yet, so the **Connect** card displays.

To avoid repeated prompts, try one of the following options for authentication:

- [Enable Teams single sign-on (SSO) with the on-behalf-of (OBO) flow](/en-us/microsoftteams/platform/bots/how-to/authentication/bot-sso-overview?tabs=personal): Users sign in once in Teams. No extra consent is required in chat.
- [Use application permissions (service principal)](/en-us/graph/permissions-grant-via-msgraph?tabs=http&amp;pivots=grant-application-permissions): The backend calls Microsoft Graph by using app credentials. No user consent is required.
- [Use generic OAuth SSO for web-hosted agents](configure-sso-3p): Your app handles sign-in and passes the token to the agent.
- [Grant admin consent for delegated scopes](/en-us/microsoftteams/platform/bots/how-to/authentication/bot-sso-overview?tabs=personal): Removes per-user permission prompts. An initial sign-in is still required.

Note

- If your calls require *user-specific data*, use SSO.
- If calls are *tenant-wide*, use application permissions.

## Related information

- [Configure OBO authentication for custom connectors](advanced-custom-connector-on-behalf-of)
