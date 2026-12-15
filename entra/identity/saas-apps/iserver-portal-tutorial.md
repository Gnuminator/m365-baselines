---
source: https://learn.microsoft.com/entra/identity/saas-apps/iserver-portal-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sG40hjDJcdCQyCSr+BU9G2iQr1A="
last_modified: Mon, 07 Dec 2026 10:40:13 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/iserver-portal-tutorial
sha256: 0ab9f9eff0414cca022eb02c91b6c8c84d492c4fed53ce09b0a610a84e0b46bf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure iServer Portal for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate iServer Portal with Microsoft Entra ID. When you integrate iServer Portal with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to iServer Portal.
- Enable your users to be automatically signed-in to iServer Portal with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

To get started, you need the following items:

- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- iServer Portal single sign-on (SSO) enabled subscription.
- Along with Cloud Application Administrator, Application Administrator can also add or manage applications in Microsoft Entra ID. For more information, see [Azure built-in roles](../role-based-access-control/permissions-reference).

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- iServer Portal supports **SP and IDP** initiated SSO.

## Add iServer Portal from the gallery

To configure the integration of iServer Portal into Microsoft Entra ID, you need to add iServer Portal from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **iServer Portal** in the search box.
4. Select **iServer Portal** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for iServer Portal

Configure and test Microsoft Entra SSO with iServer Portal using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in iServer Portal.

To configure and test Microsoft Entra SSO with iServer Portal, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure iServer Portal SSO**- to configure the single sign-on settings on application side.
    1. **Create iServer Portal test user** - to have a counterpart of B.Simon in iServer Portal that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **iServer Portal** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic S A M L Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** text box, type a value using the following pattern: `iserver-portal-<myiserverportal>`

    b. In the **Reply URL** text box, type a URL using the following pattern: `https://<myiserverportal.com>/SAML/login`
6. Select **Set additional URLs** and perform the following step if you wish to configure the application in **SP** initiated mode:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://<myiserverportal.com>/SAML/login`

    Note

    These values aren't real. Update these values with the actual Identifier, Reply URL and Sign-on URL. Contact [iServer Portal Client support team](mailto:support@orbussoftware.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. In the **SAML Signing Certificate** section, select **Edit** button to open **SAML Signing Certificate** dialog.

    ![Screenshot shows to Edit SAML Signing Certificate.](common/edit-certificate.png)
8. In the **SAML Signing Certificate** section, copy the **Thumbprint Value** and save it on your computer.

    ![Screenshot shows to Copy Thumbprint value.](common/copy-thumbprint.png)
9. On the **Set up iServer Portal** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate U R L.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure iServer Portal SSO

To configure single sign-on on **iServer Portal** side, you need to send the **Thumbprint Value** and appropriate copied URLs from the application configuration to [iServer Portal support team](mailto:support@orbussoftware.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create iServer Portal test user

In this section, you create a user called B.Simon in iServer Portal. Work with [iServer Portal support team](mailto:support@orbussoftware.com) to add the users in the iServer Portal platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to iServer Portal Sign-On URL where you can initiate the login flow.
- Go to iServer Portal Sign-On URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the iServer Portal for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the iServer Portal tile in the My Apps, if configured in SP mode you would be redirected to the application Sign-On page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the iServer Portal for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
