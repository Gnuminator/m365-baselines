---
source: https://learn.microsoft.com/entra/identity/saas-apps/easy-metrics-connector-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ugu+/oHj7B2ns/84BuJAiuDz5/I="
last_modified: Mon, 07 Dec 2026 10:39:26 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/easy-metrics-connector-tutorial
sha256: 8323be2195614fc207269b8753dc7bf77e67a2cef60a9c357f6f68942c8f6acb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Easy Metrics Connector for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Easy Metrics Connector with Microsoft Entra ID. This application is a bridge between Microsoft Entra ID and Auth0, federating Authentication to Microsoft Entra ID for our customers. When you integrate Easy Metrics Connector with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Easy Metrics Connector.
- Enable your users to be automatically signed-in to Easy Metrics Connector with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You configure and test Microsoft Entra single sign-on for Easy Metrics Connector in a test environment. Easy Metrics Connector supports only **SP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with Easy Metrics Connector, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Easy Metrics Connector single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Easy Metrics Connector application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Easy Metrics Connector from the Microsoft Entra gallery

Add Easy Metrics Connector from the Microsoft Entra application gallery to configure single sign-on with Easy Metrics Connector. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Easy Metrics Connector** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type the value provided by [Easy Metrics Connector support team](mailto:support@easymetrics.com).

    b. In the **Reply URL** textbox, type the value provided by [Easy Metrics Connector support team](mailto:support@easymetrics.com).

    c. In the **Sign on URL** textbox, type the value provided by [Easy Metrics Connector support team](mailto:support@easymetrics.com).
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (PEM)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificate-base64-download.png)

## Configure Easy Metrics Connector SSO

To configure single sign-on on **Easy Metrics Connector** side, you need to send the **Certificate (PEM)** to [Easy Metrics Connector support team](mailto:support@easymetrics.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Easy Metrics Connector test user

In this section, you create a user called Britta Simon in Easy Metrics Connector. Work with [Easy Metrics Connector support team](mailto:support@easymetrics.com) to add the users in the Easy Metrics Connector platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Easy Metrics Connector Sign-on URL where you can initiate the login flow.
- Go to Easy Metrics Connector Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Easy Metrics Connector tile in the My Apps, this option redirects to Easy Metrics Connector Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
