---
source: https://learn.microsoft.com/microsoft-copilot-studio/configuration-end-user-authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LkOqBhJ6F2pApJy0K/edmBWnWHY="
last_modified: Fri, 04 Dec 2026 02:35:16 GMT
learn_updated_at: 2026-10-22T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication
sha256: 6f3f31e3473e3fa70c8557af7ce21af0d485518d4ba7a70a6f05a89222c8b577
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure user authentication in Copilot Studio - Microsoft Copilot Studio

User authentication lets users sign in so your agent can access restricted resources or information on their behalf. Users can sign in by using [Microsoft Entra ID](configuration-authentication-azure-ad) or an [OAuth 2.0 identity provider](/en-us/entra/identity-platform/v2-oauth2-auth-code-flow), such as Google or Facebook.

Note

For Microsoft Teams deployments that use manual authentication, review the deployment requirements in [Configure SSO (single sign-on) with Microsoft Entra ID for agents in Teams](configure-sso-teams).

You can [add user authentication to topics](advanced-end-user-authentication) when you edit a topic.

Important

Changes to the authentication configuration take effect only after you publish your agent. Plan ahead before you make authentication changes to your agent.

## Choose an authentication option

Note

Before choosing an authentication option, review the following Power BI integration limitation. Copilot Studio agents that use Microsoft authentication (Entra ID) can't be embedded in Power BI reports using iframe-based visuals.

Copilot Studio supports several authentication options. Select and configure the option that meets your needs.

1. Go to **Settings** for your agent, and select **Security**.
2. Select **Authentication**.
3. Select an authentication option and configure it as needed. The following authentication options are available:

    - No authentication
    - Authenticate with Microsoft
    - Authenticate manually
4. Select **Save**.

### No authentication

No authentication means your agent doesn't require your users to sign in when interacting with the agent. An unauthenticated configuration means your agent can only access public information and resources. Classic chatbots are configured by default to *not* require authentication.

This option isn't available when a [data policy](admin-data-loss-prevention) is configured in the Power Platform admin center to require authentication.

Caution

Selecting the **No authentication** option allows anyone who has the link to chat and interact with your bot or agent.

We recommend you apply authentication, especially if you are using your bot or agent within your organization or for specific users, along with [other security and governance controls](security-and-governance).

### Authenticate with Microsoft

Important

For publishing through the built-in **Teams + Microsoft 365** channel, use **Authenticate with Microsoft**. If your authentication configuration blocks the channel, review [agent status](authoring-agent-status#blocked-status). For manual-authentication deployments in Teams, follow the separate [Teams SSO and app manifest requirements](configure-sso-teams).

Additionally, the **Authenticate with Microsoft** option isn't available for agents that integrate with [Dynamics 365 Customer Service](configuration-hand-off-omnichannel).

This configuration automatically sets up Microsoft Entra ID authentication for Teams, SharePoint, Power Apps, and Microsoft Copilot without manual configuration. In Teams, users aren't prompted to sign in unless your agent requires an expanded scope.

If you need authentication on other channels, choose **Authenticate manually**.

If you select **Authenticate with Microsoft**, the following variables are available in the topic authoring canvas in both the web app and the Teams plan:

- `User.Id`
- `User.DisplayName`

In the web app, `User.IsLoggedIn` and additional profile variables are also available. In the Teams plan, `User.IsLoggedIn` isn't available with this option. Learn more in [Authentication variables](advanced-end-user-authentication#authentication-variables).

`User.AccessToken` isn't available with this option. If you need an authentication token, use **Authenticate manually**.

If you change from **Authenticate manually** to **Authenticate with Microsoft**, references to `User.AccessToken` become **Unknown** variables. In the Teams plan, references to `User.IsLoggedIn` also become **Unknown** variables. Correct any topic errors before you publish your agent.

### Authenticate manually

Copilot Studio supports the following authentication service providers under the **Authenticate manually** option:

- Microsoft Entra ID V2 with federated credentials
- Microsoft Entra ID V2 with certificates
- Microsoft Entra ID V2 with client secrets
- Microsoft Entra ID
- Generic OAuth 2: Any identity provider that complies with the [OAuth 2.0 standard](/en-us/entra/identity-platform/v2-oauth2-auth-code-flow)

If you select **Authenticate manually**, the following variables are available in the topic authoring canvas:

- `User.Id`
- `User.DisplayName`
- `User.AccessToken`
- `User.IsLoggedIn`

Learn more about these variables in [Add user authentication to topics](advanced-end-user-authentication#authentication-variables).

Note

- Authentication changes take effect only after you publish the agent.
- Control this setting with the corresponding admin control in Power Platform. When you turn on the control, it prevents the **Authenticate manually** option from being turned on or off within Copilot Studio. The control is always turned on, and the **Authenticate manually** option can't be modified in Copilot Studio.

## Required user sign-in and agent sharing

The **Require users to sign in** setting determines whether a user needs to sign in before talking with the agent. Turn on this setting for agents that need to access sensitive or restricted information.

This option isn't available for the **No authentication** and **Authenticate with Microsoft** options.

Note

You can't turn off this option when the data policy in the Power Platform admin center is set to require authentication. Learn more in [Configure data policies for agents](admin-data-loss-prevention).

If you turn off this option, your agent doesn't ask users to sign in until it encounters a topic that requires them to.

When you turn on this option, it creates a system topic called **Require users to sign in**. This topic is only relevant for the **Authenticate manually** setting. For automatic sign-in in supported Teams chats, use **Authenticate with Microsoft**.

The **Require users to sign in** topic automatically triggers for any user who talks to the agent without being authenticated. If the user fails to sign in, the topic redirects to the **Escalate** system topic.

The topic is read-only and can't be customized. To see it, select **Go to the authoring canvas**.

### Control who can chat with the agent in the organization

The combination of your agent's authentication type and **Require users to sign in** setting determines whether you can [share the agent](admin-share-bots) to control who in your organization can chat with it. The authentication setting doesn't affect sharing an agent for collaboration.

- **No authentication**: Any user who has a link to the agent (or can find it, for example, on your website) can chat with it. You can't control which users in your organization can chat with the agent.
- **Authenticate with Microsoft**: The agent uses Microsoft Entra ID authentication in Teams, SharePoint, Power Apps, and Microsoft Copilot. Users are already signed in, so you don't configure **Require users to sign in** separately. You can use agent sharing to control who in your organization can chat with the agent.
- **Authenticate manually**:

    - If the service provider is **Microsoft Entra ID**, you can turn on **Require users to sign in** to control who in your organization can chat with the agent using agent sharing.
    - If the service provider is **Generic OAuth 2**, you can turn **Require users to sign in** on or off. When turned on, a user who signs in can chat with the agent. You can't control which specific users in your organization can chat with the agent using agent sharing.

When the agent's authentication setting doesn't allow you to control who can chat with it, and you select **Share** on the agent's overview page, a message informs you that anyone can chat with your agent.

## Manual authentication fields

The following table describes fields you might encounter when configuring manual authentication. The specific fields you see depend on your selection for service provider.

| Field name | Description |
| --- | --- |
| Authorization URL template | The URL template for authorization, as defined by your identity provider. For example, `https://login.microsoftonline.com/common/oauth2/v2.0/authorize` |
| Authorization URL query string template | The query template for authorization, as provided by your identity provider. Keys in the query string template vary, depending on the identity provider (`?client_id={ClientId}&response_type=code&redirect_uri={RedirectUrl}&scope={Scopes}&state={State}`). |
| Client ID | Your client ID, obtained from the identity provider. |
| Client secret | Your client secret, obtained when you created the identity provider app registration. |
| Client Certificate KeyVault URL | The URL of the KeyVault where your client certificate is stored. Required for Microsoft Entra ID with certificates authentication. |
| Grant type | The OAuth 2.0 grant type you want to use. |
| Is x5c Claim required | Specify whether the x5c claim is required in the token request. Required for Microsoft Entra ID with certificates authentication. |
| Login URL | The URL where users are directed to sign in. |
| Refresh body template | The template for the refresh body (`refresh_token={RefreshToken}&redirect_uri={RedirectUrl}&grant_type=refresh_token&client_id={ClientId}&client_secret={ClientSecret}`). |
| Refresh URL query string template | The refresh URL query string separator for the token URL, usually a question mark (`?`). |
| Refresh URL template | The URL template for refresh; for example, `https://login.microsoftonline.com/common/oauth2/v2.0/token`. |
| Resource URL | The resource URL for which the token is requested. |
| Scope list delimiter | The separator character for the scope list. Empty spaces aren't supported in this field.^1^ |
| Scopes | The list of [scopes](/en-us/entra/identity-platform/developer-glossary#scopes) that you want users to have after they sign in. Use the **Scope list delimiter** to separate multiple scopes.^1^ Only set necessary scopes and follow the [least privilege access control principle](/en-us/windows-server/identity/ad-ds/plan/security-best-practices/implementing-least-privilege-administrative-models). |
| Service provider | The service provider you want to use for authentication. Learn more in [OAuth generic providers](/en-us/azure/bot-service/bot-builder-concept-identity-providers?view=azure-bot-service-4.0&amp;tabs=adv1%2Cga2&amp;preserve-view=true). |
| Tenant ID | Your Microsoft Entra ID tenant ID. Learn more in [How to find your Microsoft Entra tenant ID](/en-us/entra/fundamentals/how-to-find-tenant). |
| Token body template | The template for the token body. (`code={Code}&grant_type=authorization_code&redirect_uri={RedirectUrl}&client_id={ClientId}&client_secret={ClientSecret}`) |
| Token exchange URL (required for single sign-on (SSO)) | Required when you [configure single sign-on](configure-sso); optional otherwise. |
| Token URL template | The URL template for tokens, as provided by your identity provider; for example, `https://login.microsoftonline.com/common/oauth2/v2.0/token`. |
| Token URL query string template | The query string separator for the token URL, usually a question mark (`?`). |

^1^ You can use spaces in the **Scopes** field if the identity provider requires it. In that case, enter a comma (`,`) in **Scope list delimiter**, and enter spaces in the **Scopes** field.

## Turn off authentication

1. With your agent open, select **Settings** on the top menu bar.
2. Select **Security**, and then select **Authentication**.
3. Select **No authentication**.

    If a topic uses authentication variables, they become **Unknown** variables. Go to the **Topics** page to see which topics have errors and fix them before publishing.
4. Select **Save**, and then publish the agent.

Important

If your agent has tools configured to [require user credentials](configure-enduser-authentication), don't turn off authentication at the agent level. This action prevents these tools from working.
