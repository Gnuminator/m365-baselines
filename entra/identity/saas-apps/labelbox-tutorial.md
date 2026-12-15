---
source: https://learn.microsoft.com/entra/identity/saas-apps/labelbox-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9spPuTNipXUHRZ5OBjQUr5bzPvQ="
last_modified: Sat, 05 Dec 2026 09:56:53 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/labelbox-tutorial
sha256: 18af09fe82ae3bd10cf94ed493bc5496780d3c840ef23ed1323b6ab45ce9d151
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Labelbox for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Labelbox with Microsoft Entra ID. When you integrate Labelbox with Microsoft Entra ID, you can:

Use Microsoft Entra ID to control who can access Labelbox. Enable your users to be automatically signed in to Labelbox with their Microsoft Entra accounts. Manage your accounts in one central location: the Azure portal.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Labelbox single sign-on (SSO) enabled subscription.

## Add Labelbox from the gallery

To configure the integration of Labelbox into Microsoft Entra ID, you need to add Labelbox from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, enter **Labelbox** in the search box.
4. Select **Labelbox** in the results panel and then add the app. Wait a few seconds while the app is added to your tenant.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO in the Microsoft Entra admin center.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Labelbox** &gt; **Single sign-on**.
3. Perform the following steps in the below section:

    a. Select **Go to application**.

    ![Screenshot showing the identity configuration.](common/go-to-application.png)

    b. Copy **Application (client) ID** and use it later in the Labelbox side configuration.

    ![Screenshot of application client values.](common/application-id.png)

    c. Under **Endpoints** tab, copy **OpenID Connect metadata document** link and use it later in the Labelbox side configuration.

    ![Screenshot of showing the endpoints on tab.](common/endpoints.png)
4. Navigate to **Authentication** tab on the left menu and perform the following steps:

    a. Enable the **ID tokens (used for implicit and hybrid flows)** checkbox.

    ![Screenshot showing the Access tokens.](media/labelbox-tutorial/access-token.png)

    b. select **Save**.

    Note

    The **Redirect URIs** value will auto populate, you don't need to perform any manual configuration here.
5. Navigate to **Certificates & secrets** on the left menu and perform the following steps:

    1. Go to **Client secrets** tab and select **+New client secret**.
    2. Enter a valid **Description** in the textbox and select **Expires** days from the drop-down as per your requirement and select **Add**.

        ![Screenshot showing the client secrets value.](common/client-secret.png)
    3. Once you add a client secret, **Value** is generated. Copy the value and use it later in the Labelbox side configuration.

        ![Screenshot showing how to add a client secret.](common/client.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Labelbox SSO

To complete the OAuth/OIDC federation setup on **Labelbox** side, you need to send the copied values like Client ID, Client Secret and OIDC Metadata file from Entra to [Labelbox support team](mailto:support@labelbox.com). They set this setting to have the OIDC connection set properly on both sides.
