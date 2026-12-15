---
source: https://learn.microsoft.com/entra/identity/saas-apps/boxcryptor-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oQr8YV612F5rHSeAeeFjzbkZk6Q="
last_modified: Mon, 07 Dec 2026 10:38:47 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/boxcryptor-tutorial
sha256: 10ce2203e8f5259994267754a8be4703637e7994dbec771249b4b34a7acca0a3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Boxcryptor for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Boxcryptor with Microsoft Entra ID. When you integrate Boxcryptor with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Boxcryptor.
- Enable your users to be automatically signed-in to Boxcryptor with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Boxcryptor single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Boxcryptor supports **SP** initiated SSO.
- Boxcryptor supports **Just In Time** user provisioning.
- Boxcryptor supports [Automated user provisioning](boxcryptor-provisioning-tutorial).

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Boxcryptor from the gallery

To configure the integration of Boxcryptor into Microsoft Entra ID, you need to add Boxcryptor from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Boxcryptor** in the search box.
4. Select **Boxcryptor** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for Boxcryptor

Configure and test Microsoft Entra SSO with Boxcryptor using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Boxcryptor.

To configure and test Microsoft Entra SSO with Boxcryptor, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Boxcryptor SSO**- to configure the single sign-on settings on application side.
    1. **Create Boxcryptor test user** - to have a counterpart of B.Simon in Boxcryptor that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Boxcryptor** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Sign on URL** text box, type the URL: `https://www.boxcryptor.com/app`

    b. In the **Identifier (Entity ID)** text box, type the value: `boxcryptor`
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. On the **Set up Boxcryptor** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Boxcryptor SSO

To configure single sign-on on **Boxcryptor** side, you need to send the downloaded **Certificate (Base64)** and appropriate copied URLs from the application configuration to [Boxcryptor support team](mailto:support@boxcryptor.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Boxcryptor test user

In this section, a user called B.Simon is created in Boxcryptor. Boxcryptor supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Boxcryptor, a new one is created after authentication.

Boxcryptor also supports automatic user provisioning, you can find more details [here](boxcryptor-provisioning-tutorial) on how to configure automatic user provisioning.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Boxcryptor Sign-on URL where you can initiate the login flow.
- Go to Boxcryptor Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Boxcryptor tile in the My Apps, this option redirects to Boxcryptor Sign-on URL. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
