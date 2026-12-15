---
source: https://learn.microsoft.com/entra/identity/saas-apps/parallels-desktop-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ILuJ2BwhQ2x5FJmoIxR+YfX/01M="
last_modified: Mon, 07 Dec 2026 10:41:01 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/parallels-desktop-tutorial
sha256: 975865039bffc0e0c3691079451839f6eae63983cb0e13ddf7ad15496db4f346
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Parallels Desktop for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Parallels Desktop with Microsoft Entra ID. SSO/SAML authentication for employees to use Parallels Desktop. Enable your employees to sign in and activate Parallels Desktop with a corporate account. When you integrate Parallels Desktop with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Parallels Desktop.
- Enable your users to be automatically signed-in to Parallels Desktop with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Parallels Desktop in a test environment. Parallels Desktop supports only **SP** initiated single sign-on.

## Prerequisites

To integrate Microsoft Entra ID with Parallels Desktop, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Parallels Desktop single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Parallels Desktop application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Parallels Desktop from the Microsoft Entra gallery

Add Parallels Desktop from the Microsoft Entra application gallery to configure single sign-on with Parallels Desktop. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Parallels Desktop** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following steps:

    a. In the **Identifier** textbox, type a URL using the following pattern: `https://account.parallels.com/<ID>`

    b. In the **Reply URL** textbox, type a URL using the following pattern: `https://account.parallels.com/webapp/sso/acs/<ID>`

    Note

    These values aren't real. Update these values with the actual Identifier and Reply URL. Please note the Identifier and Reply URL values are customer specific and should be able to specify it manually by copying it from Parallels My Account to the identity provider Azure. Contact [Parallels Desktop support team](https://www.parallels.com/support/) for any help. You can also refer to the patterns shown in the **Basic SAML Configuration** section.

    c. In the **Sign on URL** textbox, type the URL:- `https://my.parallels.com/login?sso=1`
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Certificate (PEM)** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot of the Certificate download link.](common/certificate-base64-download.png)
7. On the **Set up Parallels Desktop** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure Parallels Desktop SSO

To configure single sign-on on **Parallels Desktop** side, follow the latest version of Parallels's Azure SSO setup guide on [this page](https://kb.parallels.com/en/129240). If you encounter any difficulties throughout the setup process, contact [Parallels Desktop support team](https://www.parallels.com/support/).

### Create Parallels Desktop test user

Add existing user accounts to the Admin or User groups on the Microsoft Entra ID side, following Parallels's Azure SSO setup guide that can be found on [this page](https://kb.parallels.com/en/129240). When a user account gets deactivated following their departure from the organization, that's immediately reflected in the user count of the Parallels's product license.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to Parallels Desktop Sign-on URL where you can initiate the login flow.
- Go to Parallels Desktop Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the Parallels Desktop tile in the My Apps, this option redirects to Parallels Desktop Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
