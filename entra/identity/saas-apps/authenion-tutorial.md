---
source: https://learn.microsoft.com/entra/identity/saas-apps/authenion-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e5IP//hwbZ0O+PneBlV673onbpQ="
last_modified: Sat, 05 Dec 2026 09:55:08 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/authenion-tutorial
sha256: 8bbb633ec737b64f75c506d9db9c3d0363b10faa9f8d75d1525eb8ffe1950df4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Authenion for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Authenion with Microsoft Entra ID. When you integrate Authenion with Microsoft Entra ID, you can:

- Use Microsoft Entra ID to control who can access Authenion.
- Enable your users to be automatically signed in to Authenion with their Microsoft Entra accounts.
- Manage your accounts in one central location: the Azure portal.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Authenion single sign-on (SSO) enabled subscription.

## Add Authenion from the gallery

To configure the integration of Authenion into Microsoft Entra ID, you need to add Authenion from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, enter **Authenion** in the search box.
4. Select **Authenion** in the results panel and then add the app. Wait a few seconds while the app is added to your tenant.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO in the Microsoft Entra admin center.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Authenion** &gt; **Single sign-on**.
3. Perform the following steps in the below section:

    1. Select **Go to application**.

        [![Screenshot of showing the identity configuration.](common/go-to-application.png)](common/go-to-application.png#lightbox)
    2. Copy **Application (client) ID** and use it later in the Authenion side configuration.

        [![Screenshot of application client values.](common/application-id.png)](common/application-id.png#lightbox)
    3. Under **Endpoints** tab, copy **OpenID Connect metadata document** link and use it later in the Authenion side configuration.

        [![Screenshot of showing the endpoints on tab.](common/endpoints.png)](common/endpoints.png#lightbox)
4. Navigate to **Authentication** tab on the left menu and perform the following steps:

    1. In the **Redirect URIs** textbox, type a URL using the following pattern: `https://<HOST_NAME>/ssolibrary/oidc/callback`

        [![Screenshot of showing the redirect values.](common/redirect.png)](common/redirect.png#lightbox)
    2. Select **Configure** button.
5. Navigate to **Certificates & secrets** on the left menu and perform the following steps:

    1. Go to **Client secrets** tab and select **+New client secret**.
    2. Enter a valid **Description** in the textbox and select **Expires** days from the drop-down as per your requirement and select **Add**.

        [![Screenshot of showing the client secrets value.](common/client-secret.png)](common/client-secret.png#lightbox)
    3. Once you add a client secret, **Value** is generated. Copy the value and use it later in the Authenion side configuration.

        [![Screenshot of showing how to add a client secret.](common/client.png)](common/client.png#lightbox)

### Create a Microsoft Entra test user

In this section, you create a test user called B.Simon.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [User Administrator](../role-based-access-control/permissions-reference#user-administrator).
2. Browse to **Entra ID** &gt; **Users**.
3. Select **New user** &gt; **Create new user**, at the top of the screen.
4. In the **User** properties, follow these steps:
    1. In the **Display name** field, enter `B.Simon`.
    2. In the **User principal name** field, enter the username@companydomain.extension. For example, `B.Simon@contoso.com`.
    3. Select the **Show password** check box, and then write down the value that's displayed in the **Password** box.
    4. Select **Review + create**.
5. Select **Create**.

### Assign the Microsoft Entra test user

In this section, you enable B.Simon to use single sign-on by granting access to Authenion.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Authenion**.
3. In the app's overview page, select **Users and groups**.
4. Select **Add user/group**, then select **Users and groups** in the **Added Assignment** dialog.
    1. In the **Users and groups** dialog, select **B.Simon** from the Users list, then select the **Select** button at the bottom of the screen.
    2. If you're expecting a role to be assigned to the users, you can select it from the **Select a role** dropdown. If no role has been set up for this app, you see "Default Access" role selected.
    3. In the **Added Assignment** dialog, select the **Assign** button.

## Configure Authenion SSO

To complete the OAuth/OIDC federation setup on **Authenion** side, you need to send the copied values like Tenant ID, Application ID, and Client Secret from Microsoft Entra to [Authenion support team](mailto:eiksupport@likemindsconsulting.com). They set this setting to have the OIDC connection set properly on both sides.
