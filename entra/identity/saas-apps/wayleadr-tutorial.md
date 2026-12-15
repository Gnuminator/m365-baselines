---
source: https://learn.microsoft.com/entra/identity/saas-apps/wayleadr-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QECs9FH8U4m//kcgi/6DI4GHzZ8="
last_modified: Mon, 07 Dec 2026 10:42:20 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/wayleadr-tutorial
sha256: 83b05314a4458642e21694ca9922f41738af138f07c25b8ca6f261866f21575e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Wayleadr for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Wayleadr with Microsoft Entra ID. Wayleadr is the world’s first software for managing parking, EV charger rotation and access control. Make arriving at your building easy. When you integrate Wayleadr with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Wayleadr.
- Enable your users to be automatically signed-in to Wayleadr with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Wayleadr in a test environment. Wayleadr supports both **SP** and **IDP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with Wayleadr, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Wayleadr single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Wayleadr application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Wayleadr from the Microsoft Entra gallery

Add Wayleadr from the Microsoft Entra application gallery to configure single sign-on with Wayleadr. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Wayleadr** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type the URL: `https://app.wayleadr.com`

    b. In the **Reply URL** textbox, type a URL using the following pattern: `https://app.wayleadr.com/users/auth/saml_<CustomerName>/callback`
6. If you wish to configure the application in **SP** initiated mode, then perform the following step:

    In the **Sign on URL** textbox, type one of the following URLs:

    | **Sign on URL** |
    | --- |
    | `https://app.wayleadr.com/users/sign_in` |
    | `https://app.wayleadr.com/` |
    | `https://app.wayleadr.com/users/sign_in_sso` |

    Note

    This value isn't real. Update this value with the actual Reply URL. Contact [Wayleadr Client support team](mailto:support@wayleadr.com) to get the value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
7. In the **SAML Signing Certificate** section, select **Edit** button to open **SAML Signing Certificate** dialog.

    ![Screenshot shows the Certificate download link.](common/edit-certificate.png)
8. In the **SAML Signing Certificate** section, copy the **Thumbprint Value** and save it on your computer.

    ![Screenshot shows how to Copy Thumbprint value.](common/copy-thumbprint.png)

## Configure Wayleadr SSO

To configure single sign-on on **Wayleadr** side, you need to send the **Thumbprint Value** and appropriate copied URLs from the application configuration to [Wayleadr support team](mailto:support@wayleadr.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Wayleadr test user

In this section, you create a user called Britta Simon at Wayleadr. Work with [Wayleadr support team](mailto:support@wayleadr.com) to add the users in the Wayleadr platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

#### SP initiated:

- Select **Test this application**, this option redirects to Wayleadr Sign-on URL where you can initiate the login flow.
- Go to Wayleadr Sign-on URL directly and initiate the login flow from there.

#### IDP initiated:

- Select **Test this application**, and you should be automatically signed in to the Wayleadr for which you set up the SSO.

You can also use Microsoft My Apps to test the application in any mode. When you select the Wayleadr tile in the My Apps, if configured in SP mode you would be redirected to the application sign-on page for initiating the login flow and if configured in IDP mode, you should be automatically signed in to the Wayleadr for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
