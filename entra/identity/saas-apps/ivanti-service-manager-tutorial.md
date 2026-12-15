---
source: https://learn.microsoft.com/entra/identity/saas-apps/ivanti-service-manager-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "MjAm7K2RYjtlaZMTJ7/sXRFEVJk="
last_modified: Mon, 07 Dec 2026 10:40:14 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/ivanti-service-manager-tutorial
sha256: 50124c0c0d95291dea37bdac83c8873081bb4c0cd240b5bd5d9dc2f9ce4f276d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Ivanti Service Manager (ISM) for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Ivanti Service Manager (ISM) with Microsoft Entra ID. When you integrate Ivanti Service Manager (ISM) with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Ivanti Service Manager (ISM).
- Enable your users to be automatically signed-in to Ivanti Service Manager (ISM) with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- Ivanti Service Manager (ISM) single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra single sign-on in a test environment.

- Ivanti Service Manager (ISM) supports **SP and IDP** initiated SSO
- Ivanti Service Manager (ISM) supports **Just In Time** user provisioning

## Add Ivanti Service Manager (ISM) from the gallery

To configure the integration of Ivanti Service Manager (ISM) into Microsoft Entra ID, you need to add Ivanti Service Manager (ISM) from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **Ivanti Service Manager (ISM)** in the search box.
4. Select **Ivanti Service Manager (ISM)** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for Ivanti Service Manager (ISM)

Configure and test Microsoft Entra SSO with Ivanti Service Manager (ISM) using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in Ivanti Service Manager (ISM).

To configure and test Microsoft Entra SSO with Ivanti Service Manager (ISM), perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure Ivanti Service Manager (ISM) SSO**- to configure the single sign-on settings on application side.
    1. **Create Ivanti Service Manager (ISM) test user** - to have a counterpart of B.Simon in Ivanti Service Manager (ISM) that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Ivanti Service Manager (ISM)** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Edit Basic SAML Configuration](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, If you wish to configure the application in **IDP** initiated mode, perform the following steps:

    a. In the **Identifier** text box, type a URL using one of the following patterns:

    ```http
    https://<customer>.saasit.com/
    https://<customer>.saasiteu.com/
    https://<customer>.saasitau.com/
    ```

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<customer>/handlers/sso/SamlAssertionConsumerHandler.ashx`
6. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<customer>.saasit.com/`

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign-on URL. Contact [Ivanti Service Manager (ISM) Client support team](https://www.ivanti.com/support/contact) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. On the **Set up Single Sign-On with SAML** page, in the **SAML Signing Certificate** section, select **Download** to download the **Certificate (Raw)** from the given options as per your requirement and save it on your computer.

    ![The Certificate download link](common/certificateraw.png)
8. On the **Set up Ivanti Service Manager (ISM)** section, copy the appropriate URL(s) as per your requirement.

    ![Copy configuration URLs](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure Ivanti Service Manager (ISM) SSO

To configure single sign-on on **Ivanti Service Manager (ISM)** side, you need to send the downloaded **Certificate (Raw)** and appropriate copied URLs from the application configuration to [Ivanti Service Manager (ISM) support team](https://www.ivanti.com/support/contact). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Ivanti Service Manager (ISM) test user

In this section, a user called Britta Simon is created in Ivanti Service Manager (ISM). Ivanti Service Manager (ISM) supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in Ivanti Service Manager (ISM), a new one is created after authentication.

Note

If you need to create a user manually, contact [Ivanti Service Manager (ISM) support team](https://www.ivanti.com/support/contact).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to Ivanti Service Manager (ISM) Sign on URL where you can initiate the login flow.
- Go to Ivanti Service Manager (ISM) Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the Ivanti Service Manager (ISM) for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the Ivanti Service Manager (ISM) tile in the My Apps, if configured in SP mode you would be redirected to the application sign on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Ivanti Service Manager (ISM) for which you set up the SSO. For more information about the My Apps, see [Introduction to the My Apps](https://support.microsoft.com/account-billing/sign-in-and-start-apps-from-the-my-apps-portal-2f3b1bae-0e5a-4a86-a33e-876fbd2a4510).
