---
source: https://learn.microsoft.com/entra/identity/saas-apps/gaggleamp-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uTjJadApjsRKZVVLxG0t5+i9jnE="
last_modified: Sat, 05 Dec 2026 09:56:16 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/gaggleamp-tutorial
sha256: 507f8de3c5bf4e5b5f63c7838d03d0e84a03e39eaa5b69418126183d27fe658a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure GaggleAMP for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate GaggleAMP with Microsoft Entra ID. When you integrate GaggleAMP with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to GaggleAMP.
- Enable your users to be automatically signed-in to GaggleAMP with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- GaggleAMP single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- GaggleAMP supports **SP** and **IDP** initiated SSO.
- GaggleAMP supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add GaggleAMP from the gallery

To configure the integration of GaggleAMP into Microsoft Entra ID, you need to add GaggleAMP from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **GaggleAMP** in the search box.
4. Select **GaggleAMP** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure and test Microsoft Entra SSO for GaggleAMP

Configure and test Microsoft Entra SSO with GaggleAMP using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in GaggleAMP.

To configure and test Microsoft Entra SSO with GaggleAMP, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure GaggleAMP SSO**- to configure the single sign-on settings on application side.
    1. **Create GaggleAMP test user** - to have a counterpart of B.Simon in GaggleAMP that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **GaggleAMP** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, If you wish to configure the application in **IDP** initiated mode, perform the following step:

    In the **Identifier** text box, type the URL: `https://accounts.gaggleamp.com/auth/saml/callback`
6. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Base64)** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/certificatebase64.png)
7. On the **Set up GaggleAMP** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure GaggleAMP SSO

1. In another browser instance, navigate to the SAML SSO page created for you by the Gaggle support team (for example: `https://accounts.gaggleamp.com/saml_configurations/oXH8sQcP79dOzgFPqrMTyw/edit`).
2. On your **SAML SSO** page, perform the following steps:

    ![GaggleAMP Single Sign-On](media/gaggleamp-tutorial/configuration.png)

    a. Select **Other** from the **Identity provider** dropdown menu.

    b. In the **Identity Provider Issuer** textbox, paste the value of **Microsoft Entra Identifier**..

    c. In the **Identity Provider Single Sign-On URL** textbox, paste the value of **Login URL**..

    d. Open your downloaded **Certificate(Base64)** file in notepad, copy the content of it into your clipboard, and then paste it to the **X.509 Certificate** textbox.

    e. Select **Save**.

### Create GaggleAMP test user

In this section, a user called Britta Simon is created in GaggleAMP. GaggleAMP supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in GaggleAMP, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Visit the invitation page of your Gaggle, you can find its unique link on the Manager View, menu **option Members &gt; Invite**.
- Select the **Sign in with SAML** button to initiate the login flow from there.

#### IdP initiated:

- Select **Test this application**, and you should be automatically signed in to GaggleAMP.

You can also use Microsoft My Apps to test the application in any mode. When you select the GaggleAMP tile in the My Apps, if configured in SP mode you would be redirected to the application sign on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the GaggleAMP for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
