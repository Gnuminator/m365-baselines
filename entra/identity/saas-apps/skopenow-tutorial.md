---
source: https://learn.microsoft.com/entra/identity/saas-apps/skopenow-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mXsHmrgeVCIk7cKR18gPAsvv8gc="
last_modified: Mon, 07 Dec 2026 10:41:41 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/skopenow-tutorial
sha256: 08e79e540c910373ab1e4b2249e95e8a1b840e4c72510f5f12f7c92b92f5a847
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Skopenow for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Skopenow with Microsoft Entra ID. When you integrate Skopenow with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Skopenow.
- Enable your users to be automatically signed-in to Skopenow with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Skopenow single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- Skopenow supports **SP and IDP** initiated SSO.
- Skopenow supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add Skopenow from the gallery

To configure the integration of Skopenow into Microsoft Entra ID, you need to add Skopenow from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Skopenow** in the search box.
4. Select **Skopenow** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Skopenow

Configure and test Microsoft Entra SSO with Skopenow using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Skopenow.

To configure and test Microsoft Entra SSO with Skopenow, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Skopenow SSO**- to configure the single sign-on settings on application side.
    1. **Create Skopenow test user** - to have a counterpart of B.Simon in Skopenow that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Skopenow** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic S A M L Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type the URL: `https://app.skopenow.com/saml/module.php/saml/sp/metadata.php/microsoft`

    b. In the **Reply URL** textbox, type the URL: `https://app.skopenow.com/saml/module.php/saml/sp/saml2-acs.php/microsoft`
6. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type the URL: `https://app.skopenow.com/login/sso?account=microsoft`
7. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
8. On the **Set up Skopenow** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate U R L.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Skopenow SSO

To configure single sign-on on **Skopenow** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [Skopenow support team](mailto:support@skopenow.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Skopenow test user

In this section, a user called B.Simon is created in Skopenow. Skopenow supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Skopenow, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to Skopenow Sign on URL where you can initiate the login flow.
- Go to Skopenow Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the Skopenow for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the Skopenow tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Skopenow for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
