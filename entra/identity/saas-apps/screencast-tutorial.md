---
source: https://learn.microsoft.com/entra/identity/saas-apps/screencast-tutorial
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RZic/kFgNTG0lcZfx4l3bSk3S3w="
last_modified: Sat, 05 Dec 2026 09:57:59 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/saas-apps/screencast-tutorial
sha256: b27185524b8cce16620b690a5325fabbd59a57b3c7e31a9fcca86e358c8ede7f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure ScreenPal for Single sign-on with Microsoft Entra ID - Microsoft Entra ID

In this article, you learn how to integrate ScreenPal with Microsoft Entra ID. When you integrate ScreenPal with Microsoft Entra ID, you can:

- Control in Microsoft Entra ID who has access to ScreenPal.
- Enable your users to be automatically signed-in to ScreenPal with their Microsoft Entra accounts.
- Manage your accounts in one central location.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- A Microsoft Entra user account with an active subscription. If you don't already have one, you can [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles:
    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
    - [Application Owner](/en-us/entra/fundamentals/users-default-permissions#owned-enterprise-applications).

- ScreenPal single sign-on (SSO) enabled subscription.

## Scenario description

In this article, you configure and test Microsoft Entra SSO in a test environment.

- ScreenPal supports only **SP** initiated SSO.
- ScreenPal supports **Just In Time** user provisioning.

Note

Identifier of this application is a fixed string value so only one instance can be configured in one tenant.

## Add ScreenPal from the gallery

To configure the integration of ScreenPal into Microsoft Entra ID, you need to add ScreenPal from the gallery to your list of managed SaaS apps.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **New application**.
3. In the **Add from the gallery** section, type **ScreenPal** in the search box.
4. Select **ScreenPal** from results panel and then add the app. Wait a few seconds while the app is added to your tenant.

Alternatively, you can also use the [Enterprise App Configuration Wizard](https://portal.office.com/AdminPortal/home?Q=Docs#/azureadappintegration). In this wizard, you can add an application to your tenant, add users/groups to the app, assign roles, and walk through the SSO configuration as well. [Learn more about Microsoft 365 wizards.](/en-us/microsoft-365/admin/misc/azure-ad-setup-guides)

## Configure and test Microsoft Entra SSO for ScreenPal

Configure and test Microsoft Entra SSO with ScreenPal using a test user called **B.Simon**. For SSO to work, you need to establish a link relationship between a Microsoft Entra user and the related user in ScreenPal.

To configure and test Microsoft Entra SSO with ScreenPal, perform the following steps:

1. **Configure Microsoft Entra SSO**- to enable your users to use this feature.
    1. **Create a Microsoft Entra test user** - to test Microsoft Entra single sign-on with B.Simon.
    2. **Assign the Microsoft Entra test user** - to enable B.Simon to use Microsoft Entra single sign-on.
2. **Configure ScreenPal SSO**- to configure the single sign-on settings on application side.
    1. **Create ScreenPal test user** - to have a counterpart of B.Simon in ScreenPal that's linked to the Microsoft Entra representation of user.
3. **Test SSO** - to verify whether the configuration works.

## Configure Microsoft Entra SSO

Follow these steps to enable Microsoft Entra SSO.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **ScreenPal** &gt; **Single sign-on**.
3. On the **Select a single sign-on method** page, select **SAML**.
4. On the **Set up single sign-on with SAML** page, select the pencil icon for **Basic SAML Configuration** to edit the settings.

    ![Screenshot shows to edit Basic SAML Configuration.](common/edit-urls.png)
5. On the **Basic SAML Configuration** section, perform the following step:

    In the **Sign-on URL** text box, type a URL using the following pattern: `https://screencast-o-matic.com/<InstanceName>`

    Note

    The value isn't real. Update the value with the actual Sign-On URL. Contact [ScreenPal support team](mailto:support@screencast-o-matic.com) to get the value. You can also refer to the patterns shown in the **Basic SAML Configuration** section.
6. On the **Set up single sign-on with SAML** page, in the **SAML Signing Certificate** section, find **Federation Metadata XML** and select **Download** to download the certificate and save it on your computer.

    ![Screenshot shows the Certificate download link.](common/metadataxml.png)
7. On the **Set up ScreenPal** section, copy the appropriate URL(s) based on your requirement.

    ![Screenshot shows to copy configuration URLs.](common/copy-configuration-urls.png)

### Create and assign Microsoft Entra test user

Follow the guidelines in the [create and assign a user account](../enterprise-apps/add-application-portal-assign-users) quickstart to create a test user account called B.Simon.

## Configure ScreenPal SSO

1. In a different web browser window, sign in to your ScreenPal company site as an administrator
2. Select **Authentication** on left navigation and perform the following steps:

    [![Screenshot that shows the &quot;Access Page&quot; section.](media/screencast-tutorial/settings.png)](media/screencast-tutorial/settings.png#lightbox)

    1. Turn on the **SAML Authentication** toggle.
    2. In **Upload IDP Metadata File**, Select Choose File and upload the metadata which you have downloaded previously.
    3. Download the **Metadata XML file** from the **ScreenPal SAML Info**.
    4. Select **Save**.
3. Under **SAML User Access** move the toggle to the **On** position, which forces your users to login via SAML. Once enabled, you see additional settings for setting up communication between ScreenPal and the ADFS identity provider.
4. Download the metadata XML file under **ScreenPal SAML Info** and Under Upload IDP Metadata XML File, Select Choose File to upload the metadata which you have downloaded previously.

### Create ScreenPal test user

In this section, a user called Britta Simon is created in ScreenPal. ScreenPal supports just-in-time user provisioning, which is enabled by default. There's no action item for you in this section. If a user doesn't already exist in ScreenPal, a new one is created after authentication. If you need to create a user manually, contact [ScreenPal Client support team](mailto:support@screencast-o-matic.com).

## Test SSO

In this section, you test your Microsoft Entra single sign-on configuration with following options.

- Select **Test this application**, this option redirects to ScreenPal Sign-on URL where you can initiate the login flow.
- Go to ScreenPal Sign-on URL directly and initiate the login flow from there.
- You can use Microsoft My Apps. When you select the ScreenPal tile in the My Apps, this option redirects to ScreenPal Sign-on URL. For more information, see [Microsoft Entra My Apps](/en-us/azure/active-directory/manage-apps/end-user-experiences#azure-ad-my-apps).
