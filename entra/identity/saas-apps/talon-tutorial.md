---
source: https://learn.microsoft.com/entra/identity/saas-apps/talon-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "6KYFVgCeQ34dJRUEYqPc3ay16bE="
last_modified: Mon, 07 Dec 2026 10:41:55 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/talon-tutorial
sha256: 7cef9f20f14e0e6abaea482e5ac9ba21bc2b1352de2b3066b3d7365d57bc8559
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Talon for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate Talon with Microsoft Entra ID. Talon, a Chromium-based browser, isolates endpoint web traffic, providing a responsive, native user experience. Talon integrates with Microsoft Entra ID to streamline onboarding and policy enforcement. When you integrate Talon with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to Talon.
- Enable your users to be automatically signed-in to Talon with their Microsoft Entra accounts.
- Manage your accounts in one central location.

You'll configure and test Microsoft Entra single sign-on for Talon in a test environment. Talon supports **IDP** initiated single sign-on.

## Prerequisites

To integrate Microsoft Entra ID with Talon, you need:

- A Microsoft Entra user account. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator), [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator), or [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).
- A Microsoft Entra subscription. If you don't have a subscription, you can get a [free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- Talon single sign-on (SSO) enabled subscription.

## Add application and assign a test user

Before you begin the process of configuring single sign-on, you need to add the Talon application from the Microsoft Entra gallery. You need a test user account to assign to the application and test the single sign-on configuration.

### Add Talon from the Microsoft Entra gallery

Add Talon from the Microsoft Entra application gallery to configure single sign-on with Talon. For more information on how to add application from the gallery, see the [Quickstart: Add application from the gallery](../enterprise-apps/add-application-portal).

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) article to create a test user account called B.Simon.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, and assign roles. The wizard also provides a link to the single sign-on configuration pane. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides).

## Configure Microsoft Entra SSO

Complete the following steps to enable Microsoft Entra single sign-on.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Talon** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows how to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, the user doesn't have to perform any step as the app is already pre-integrated with Azure.
6. Talon application expects the SAML assertions in a specific format, which requires you to add custom attribute mappings to your SAML token attributes configuration. The following screenshot shows the list of default attributes.

    ![Screenshot shows the image of attributes configuration.](common/default-attributes.png)
7. In addition to above, Talon application expects few more attributes to be passed back in SAML response, which are shown below. These attributes are also pre populated but you can review them as per your requirements.

    | Name | Source Attribute |
    | --- | --- |
    | groups | user.groups |
8. On the **Set-up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
9. On the **Set up Talon** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration appropriate URL.](common/copy-configuration-urls.png)

## Configure Talon SSO

To configure single sign-on on **Talon** side, you need to send the downloaded **Federation Metadata XML** and appropriate copied URLs from the application configuration to [Talon support team](mailto:support@talon-sec.com). They set this setting to have the SAML SSO connection set properly on both sides.

### Create Talon test user

In this section, you create a user called Britta Simon at Talon. Work with [Talon support team](mailto:support@talon-sec.com) to add the users in the Talon platform. Users must be created and activated before you use single sign-on.

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, and you should be automatically signed in to the Talon for which you set up the SSO.
- You can use Microsoft My Apps. When you select the Talon tile in the My Apps, you should be automatically signed in to the Talon for which you set up the SSO. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
