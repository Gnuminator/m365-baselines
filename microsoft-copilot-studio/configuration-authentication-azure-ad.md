---
source: https://learn.microsoft.com/microsoft-copilot-studio/configuration-authentication-azure-ad
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qmO9NaSVAA6tUAJlQ4IexG1QXFI="
last_modified: Fri, 04 Dec 2026 03:01:55 GMT
learn_updated_at: 2026-10-07T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-authentication-azure-ad
sha256: bfd97bf8374e2b564a45114b6797c2d14fd864e854507350f575358c212615fb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure user authentication with Microsoft Entra ID - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

When you add authentication to your agent, users can sign in and give your agent access to a restricted resource or information.

This article explains how to configure Microsoft Entra ID as your service provider. For information about other service providers and user authentication, see [Configure user authentication in Copilot Studio](configuration-end-user-authentication).

If you have tenant administration rights, you can configure API permissions. Otherwise, ask a tenant administrator to grant these permissions.

## Prerequisites

[Learn how to add user authentication to a topic](advanced-end-user-authentication)

You complete the first several steps in the Azure portal, and complete the final two steps in Copilot Studio.

### Create an app registration

1. Sign in to the [Azure portal](https://portal.azure.com) by using an admin account in the same tenant as your agent.
2. Go to **App registrations**.
3. Select **New registration** and enter a name for the registration. **Don't** alter existing app registrations.

    It can be helpful later to use the name of your agent. For example, if your agent is called "Contoso sales help," you might name the app registration "ContosoSalesReg."
4. Under **Supported account types**, select **Accounts in this organizational directory only (Contoso only - Single tenant)**.
5. Leave the **Redirect URI** section blank for now. Enter that information in the next steps.
6. Select **Register**.
7. After the registration finishes, go to **Overview**.
8. Copy the **Application (client) ID** and paste it in a temporary file. You need it in later steps.

### Add the redirect URL

1. Under **Manage**, select **Authentication**.
2. Under **Platform configurations**, select **Add a platform**, and then select **Web**.
3. Under **Redirect URIs**, enter `https://token.botframework.com/.auth/web/redirect` or `https://europe.token.botframework.com/.auth/web/redirect` for Europe. You can also copy the URI from the **Redirect URL** textbox under Copilot Studio **Security** setting page under **Authenticate manually**.

    This action takes you back to the **Platform configurations** page.

    For a list of required services Copilot Studio connects to, including `token.botframework.com`, see [Required services](requirements-quotas#required-services).
4. Select both **Access tokens (used for implicit flows)** and **ID tokens (used for implicit and hybrid flows)**.
5. Select **Configure**.

### Configure manual authentication

Next, configure manual authentication. You can choose from multiple options for your provider. However, use Microsoft Entra ID V2 with federated credentials. You can also use client secrets if you're unable to use federated credentials.

# [Configure federated credentials (recommended)](#tab/fic-auth)
#### Configure manual authentication using federated credentials

Copilot Studio automatically creates federated identity credentials (FIC) by default in Azure App Registration to enable secure, secret-less authentication using short-lived OpenID Connect tokens. This authentication method removes stored secrets, reduces credential risk, and aligns with Microsoft’s Zero Trust security standards.

1. In Copilot Studio, go to **Settings** for your agent, and select **Security**.
2. Select **Authentication**.
3. Select **Authenticate manually**.
4. Leave **Require users to sign in** on.
5. Enter the following values for the properties:

    - **Service provider**: Select **Microsoft Entra ID V2 with federated credentials**.
    - **Client ID**: Enter the application (client) ID that you copied earlier from the Azure portal.
6. Select **Save** to see the federated credential issuer and value.
7. Copy the **Federated credential issuer** and **Federated credential value** and paste it in a temporary file. You need it in later steps.
8. Go to the Azure portal and the app registration you previously created. Under **Manage**, select **Certificates & secrets** and then **Federated credentials**.
9. Select **Add credential**.
10. Under **Federated credential scenario**, select **Other issuer**.
11. Enter the following values for the properties:

    - **Issuer**: Enter the federated credential issuer value that you copied earlier from Copilot Studio.
    - **Value**: Enter the federated credential value data that you copied earlier from Copilot Studio.
    - **Name**: Provide a name.
12. Select **Add** to finish the configuration.

# [Configure client secrets](#tab/man-auth)
#### Generate a client secret

1. Under **Manage**, select **Certificates & secrets**.
2. In the **Client secrets** section, select **New client secret**.
3. (Optional) Enter a description. A default description is provided if you leave it blank.
4. Select the expiry period. Select the shortest period that's relevant for the life of your agent.
5. Select **Add** to create the secret.
6. Store the secret's **Value** in a secure temporary file. You need it when you configure your agent's authentication later.

Tip

Don't leave the page before you copy the value of the client secret. If you do, the value is obfuscated and you must generate a new client secret.

#### Configure manual authentication using client secrets

1. In Copilot Studio, go to **Settings** for your agent, and select **Security**.
2. Select **Authentication**.
3. Select **Authenticate manually**.
4. Leave **Require users to sign in** on.
5. Enter the following values for the properties:

    - **Service provider**: Select **Microsoft Entra ID V2 with client secrets**.
    - **Client ID**: Enter the application (client) ID that you copied earlier from the Azure portal.
    - **Client secret**: Enter the client secret you generated earlier from the Azure portal.
    - **Scopes**: Enter `profile openid`.
6. Select **Save** to finish the configuration.

---

### Configure API permissions

1. Go to **API permissions**.
2. Select **Grant admin consent for &lt;your tenant name&gt;**, and then select **Yes**. If the button isn't available, you might need to ask a tenant administrator to enter it for you.

    ![Screenshot of the API permissions window with a tenant permission highlighted.](media/configure-web-sso/api-permission.png)

    Important

    To avoid users having to consent to each application, someone assigned at least the Application Administrator or Cloud Application Administrator role can [grant tenant-wide consent](/en-us/azure/active-directory/manage-apps/grant-admin-consent) to your application registrations.
3. Select **Add a permission**, and then select **Microsoft Graph**.

    ![Screenshot of the Request API permissions window with Microsoft Graph highlighted.](media/configure-web-sso/request-api-permission.png)
4. Select **Delegated permissions**.

    ![Screenshot of Delegated permissions highlighted.](media/configure-web-sso/delegated-permission.png)
5. Expand **OpenId permissions** and turn on **openid** and **profile**.

    ![Screenshot of OpenId permissions, openid, and profile highlighted.](media/configure-web-sso/select-permission.png)
6. Select **Add permissions**.

### Define a custom scope for your agent

[Scopes](/en-us/azure/active-directory/develop/developer-glossary#scopes) determine user and admin roles and access rights. Create a custom scope for the canvas app registration.

1. Go to **Expose an API** and select **Add a scope**.

    ![Screenshot of Expose an API and the Add a scope button highlighted.](media/configure-web-sso/expose-api.png)
2. Set the following properties. You can leave the other properties blank.

    | Property | Value |
    | --- | --- |
    | Scope name | Enter a name that makes sense in your environment, such as `Test.Read` |
    | Who can consent? | Select **Admins and users** |
    | Admin consent display name | Enter a name that makes sense in your environment, such as `Test.Read` |
    | Admin consent description | Enter `Allows the app to sign the user in.` |
    | State | Select **Enabled** |
3. Select **Add scope**.

### Configure authentication in Copilot Studio

1. In Copilot Studio, under **Settings**, select **Security** &gt; **Authentication**.
2. Select **Authenticate manually**.
3. Leave **Require users to sign in** on.
4. Select a **Service provider** and provide the required values. See [Configure manual authentication in Copilot Studio](configuration-end-user-authentication#authenticate-manually).
5. Select **Save**.

Tip

Use the token exchange URL to exchange the On-Behalf-Of (OBO) token for the requested access token. For more information, see [Configure single sign-on with Microsoft Entra ID](configure-sso).

Note

The scopes should include `profile openid` and the following scopes, depending on your use case:

- `Sites.Read.All Files.Read.All` for SharePoint
- `ExternalItem.Read.All` for Graph Connection
- `https://[OrgURL]/user_impersonation` for Dataverse structured data

For example, Dataverse Structure Data should have the following scopes: `profile openid Sites.Read.All Files.Read.All https://myorg123.com/user_impersonation`

### Test your agent

1. Publish your agent.
2. In the **Test your agent** panel, send a message to your agent.
3. When the agent responds, select **Login**.

    A new browser tab opens, prompting you to sign in.
4. Sign in, and then copy the displayed validation code.
5. To complete the sign-in process, paste the code in the agent chat.

    ![Screenshot of a successful user authentication in an agent conversation, with the validation code highlighted.](media/configure-web-sso/paste-code.png)
