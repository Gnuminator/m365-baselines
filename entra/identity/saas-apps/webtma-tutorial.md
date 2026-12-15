---
source: https://learn.microsoft.com/entra/identity/saas-apps/webtma-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZXBObSWjKMXUJib8XH3F4ceUZ44="
last_modified: Mon, 07 Dec 2026 10:42:21 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/webtma-tutorial
sha256: 532b634b9a4abcfef9e0ee091666e596cb55c9e8a85e44b1a94a5bbeed31c3d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure WebTMA for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate WebTMA with Microsoft Entra ID. WebTMA is a CMMS (Computerized Maintenance Management System) Asset, Space, Parts and work order management system. When you integrate WebTMA with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to WebTMA.
- Enable your users to be automatically signed-in to WebTMA with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for WebTMA in a test environment. WebTMA supports both **SP** and **IDP** initiated single sign-on and also supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with WebTMA, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- WebTMA single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the WebTMA application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add WebTMA from the Microsoft Entra gallery

Add WebTMA from the Microsoft Entra application gallery to configure single sign-on with WebTMA. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **WebTMA** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type the URL: `http://www.webtma.net`

    b. In the **Reply URL** textbox, type a URL using the following pattern: `https://<hostName>/<loginApplicationPath>/SAMLService.aspx?c=<clientName>`
6. If you wish to configure the application in **SP** initiated mode, then perform the following step:

    In the **Sign on URL** textbox, type a URL using the following pattern: `https://<hostName>/<loginApplicationPath>/SAMLLogin.aspx?c=<clientName>`

    Note

    These values aren't real. Update these values with the actual Reply URL and Sign on URL. Contact [Respondent Client support team](mailto:support@tmasystems.com) to get these values. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. WebTMA application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![Screenshot shows the image of attributes configuration.](common/default-attributes.png)
8. In addition to above, WebTMA application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | email | user.mail |
    | FirstName | user.givenname |
    | LastName | user.surname |
9. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
10. On the **Set up WebTMA** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure WebTMA SSO

To configure single sign-on on **WebTMA** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [WebTMA support team](mailto:support@tmasystems.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create WebTMA test user

In this section, a user called B.Simon is created in WebTMA. WebTMA supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in WebTMA, a new one is created after authentication.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to WebTMA Sign-on URL where you can initiate the login flow.
- Go to WebTMA Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the WebTMA for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the WebTMA tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the WebTMA for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
