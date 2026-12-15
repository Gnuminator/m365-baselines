---
source: https://learn.microsoft.com/entra/identity/saas-apps/senhasegura-saml-authentication-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "E9NBwRDd/o4UWnRlxbOgbBf4aJE="
last_modified: Mon, 07 Dec 2026 10:41:34 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/senhasegura-saml-authentication-tutorial
sha256: 66416d892a49034eabddb6f3b5b005fb607670970e154689db84b755c6860c47
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure senhasegura SAML Authentication for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate senhasegura SAML Authentication with Microsoft Entra ID. When you integrate senhasegura SAML Authentication with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to senhasegura SAML Authentication.
- Enable your users to be automatically signed-in to senhasegura SAML Authentication with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- senhasegura SAML Authentication single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- senhasegura SAML Authentication supports **SP and IDP** initiated SSO.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add senhasegura SAML Authentication from the gallery

To configure the integration of senhasegura SAML Authentication into Microsoft Entra ID, you need to add senhasegura SAML Authentication from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **senhasegura SAML Authentication** in the search box.
4. Select **senhasegura SAML Authentication** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for senhasegura SAML Authentication

Configure and test Microsoft Entra SSO with senhasegura SAML Authentication using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in senhasegura SAML Authentication.

To configure and test Microsoft Entra SSO with senhasegura SAML Authentication, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure senhasegura SAML Authentication SSO**- to configure the single sign-on settings on application side.
    1. **Create senhasegura SAML Authentication test user** - to have a counterpart of B.Simon in senhasegura SAML Authentication that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO in the Microsoft Entra admin center.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **senhasegura SAML Authentication** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** text box, type the value: `senhasegura-saml`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<senhasegura_CUSTOM_URL>/flow/saml/auth/assert`
6. Perform the following step, if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<senhasegura_CUSTOM_URL>/flow/saml/auth/assert`

    Note

    These values aren't real. Update these values with the actual Reply URL and Sign on URL. Contact [senhasegura SAML Authentication support team](mailto:suporte@senhasegura.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section in the Microsoft Entra admin center.
7. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, select copy button to copy **App Federation Metadata Url** and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/copy-metadataurl.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure senhasegura SAML Authentication SSO

To configure single sign-on on **senhasegura SAML Authentication** side, you need to send the **App Federation Metadata Url** to [senhasegura SAML Authentication support team](mailto:suporte@senhasegura.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create senhasegura SAML Authentication test user

In this section, you create a user called B.Simon in senhasegura SAML Authentication. Work with [senhasegura SAML Authentication support team](mailto:suporte@senhasegura.com) to add the users in the senhasegura SAML Authentication platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application** in Microsoft Entra admin center. this option redirects to senhasegura SAML Authentication Sign on URL where you can initiate the login flow.
- Go to senhasegura SAML Authentication Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application** in Microsoft Entra admin center and you should be automatically signed in to the senhasegura SAML Authentication for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the senhasegura SAML Authentication tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the senhasegura SAML Authentication for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
