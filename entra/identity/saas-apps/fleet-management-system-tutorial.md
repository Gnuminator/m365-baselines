---
source: https://learn.microsoft.com/entra/identity/saas-apps/fleet-management-system-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QAtgK34VLvWKhBu6N7e4enmQIws="
last_modified: Mon, 07 Dec 2026 10:39:40 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/fleet-management-system-tutorial
sha256: b91aa15b8482124f7d674682f506221ef2fa8f8c64dd81389cd54169879d9329
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Fleet Management System for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Fleet Management System with Microsoft Entra ID. Manages and monitors a fleet of surface level vehicles and subterranean tugs and carts that Microsoft utilizes. When you integrate Fleet Management System with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Fleet Management System.
- Enable your users to be automatically signed-in to Fleet Management System with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Fleet Management System in a test environment. Fleet Management System supports **IDP** initiated single sign-on.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Prerequisites

To integrate Microsoft Entra ID with Fleet Management System, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Fleet Management System single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Fleet Management System application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Fleet Management System from the Microsoft Entra gallery

Add Fleet Management System from the Microsoft Entra application gallery to configure single sign-on with Fleet Management System. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Fleet Management System** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type one of the following URLs:

    | Environment | URL |
    | --- | --- |
    | Production | `https://msfms.net/SAMLFms` |
    | Staging | `https://test.msfms.net/SAMLFms` |

    b. In the **Reply URL** textbox, type one of the following URLs:

    | Environment | URL |
    | --- | --- |
    | Production | `https://msfms.net/saml2/acs` |
    | Staging | `https://test.msfms.net/saml2/acs` |
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (Base64)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/certificatebase64.png)
7. On the **Set up Fleet Management System** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure Fleet Management System SSO

To configure single sign-on on **Fleet Management System** side, you need to send the downloaded **Certificate (Base64)** and appropriate copied URLs from the application configuration to [Fleet Management System support team](mailto:msfms-support@navagis.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Fleet Management System test user

In this section, you create a user called Britta Simon at Fleet Management System. Work with [Fleet Management System support team](mailto:msfms-support@navagis.com) to add the users in the Fleet Management System platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the Fleet Management System for which you set up the SSO.
- You can use Microsoft My Apps. When you select the Fleet Management System tile in the My Apps, you should be automatically signed in to the Fleet Management System for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
